import { unique } from './packet_edits.js'
import { candidate, digest, manuscript, serialize, verified } from './manuscript.js'

const node = (tag, text, cls) => {
  const el = document.createElement(tag)
  if (text) el.textContent = text
  if (cls) el.className = cls
  return el
}
const button = (label, handler) => {
  const el = node('button',label)
  el.type = 'button'
  el.onclick = handler
  return el
}
const read = key => { try { return JSON.parse(localStorage.getItem(key)) } catch { return null } }
const remember = (key,v) => { try { localStorage.setItem(key,JSON.stringify(v)); return true } catch { return false } }
const fileKey = f => [f.path,f.name].join('/')
const versionKey = f => [f.report,f.name,f.sha256].join('/')
const slides = f => /\.pptx$/i.test(f.name)

export function chooseSource(spec, last) {
  const sources = spec.sources.filter(f => f.kind === 'source')
  return sources.find(f => fileKey(f) === last) || sources.find(f=>f.primary) || sources[0]
}

// Never apply a returned file to a newer input based on a filename alone.
export function locateChange(spec, file, suggestion, lines) {
  const current = spec.reports.find(r=>r.team)
  const pinned = current?.id === 'DELIVERY-' + spec.execution && !!spec.execution
  if (!current || suggestion.report !== current.id || !current.files.some(f=>versionKey(f) === versionKey(suggestion)) ||
      file.kind !== 'source' || !spec.sources.some(f=>fileKey(f) === fileKey(file)) ||
      (suggestion.base ? suggestion.base !== file.sha256 : !pinned || suggestion.name !== file.name)) {
    throw Error('建议未绑定这份原稿。请对照交回版手动核对。')
  }
  if (!suggestion.replacement.trim() || suggestion.original === suggestion.replacement) throw Error('没有可应用的替换文字。')
  return unique(lines,suggestion.original)
}

async function json(url, data) {
  const res = await fetch(url, data ? {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)} : {})
  const body = await res.json()
  if (!res.ok) throw Error(typeof body.error === 'string' ? body.error : '读取失败，请重试。')
  return body
}

function copy(spec,file,action,fields={}) {
  return json('/api/company/plan/tasks/'+encodeURIComponent(spec.task)+'/'+action+'-copy',{
    file_source:file.source,name:file.name,sha256:file.sha256,authority:spec.authority,...fields
  })
}

const archive = async file => verified((await json(file.path)).data,file.sha256)
const editors = new Map()
let actor
export function mountStudio(root, motion) {
  if (root.dataset.actor !== actor) { editors.clear(); actor = root.dataset.actor }
  const host = root.querySelector('[data-studio]')
  if (!host) return
  const info = host.dataset.studio
  const spec = JSON.parse(info)
  const key = 'moonproj.work.' + JSON.stringify([actor,spec.project,spec.task,spec.sources.map(fileKey)])
  let editor = editors.get(key)
  const side = root.querySelector('.studio-aside')
  if (!editor) {
    editor = createStudio(spec,key,motion)
    editors.set(key,editor)
    for (const [id,entry] of editors) {
      if (editors.size <= 4) break
      if (id !== key && !entry.dirty()) editors.delete(id)
    }
  }
  if (host.firstChild !== editor.view) {
    host.replaceChildren(editor.view)
    editor.restore()
  }
  if (side && side.firstChild !== editor.aside) side.replaceChildren(editor.aside)
  if (editor.info !== info) { editor.info = info; editor.update(spec) }
}

function createStudio(spec,key,motion) {
  const view=node('div',null,'manuscript')
  const aside=node('section',null,'editor-suggestions')
  const bar=node('div',null,'manuscript-bar')
  const content=node('div',null,'manuscript-body')
  const outline=node('nav',null,'manuscript-outline')
  const paper=node('article',null,'paper')
  const note=node('div',null,'manuscript-note')
  const versions=node('select')
  versions.setAttribute('aria-label','查看版本')
  outline.setAttribute('aria-label','文档与章节')
  note.setAttribute('role','status')
  const dir=button('目录',()=>{
    outline.hidden=!outline.hidden
    dir.setAttribute('aria-expanded',String(!outline.hidden))
  })
  outline.hidden=matchMedia('(max-width: 1250px)').matches
  dir.setAttribute('aria-expanded',String(!outline.hidden))
  const save=button('保存',()=>persist())
  const refresh=button('重新读取',()=>open(file,mode))
  const submit=button('准备验收',handoff)
  const download=button('下载此稿',downloadDraft)
  const quote=button('选段问团队',quoteSelection)
  bar.append(dir,versions,save,quote,submit,download,refresh)
  content.append(outline,paper)
  view.append(bar,note,content)
  let file,mode,doc,bytes,previous,dirty=false,busy=false,token=0,paragraphs=[],spot=0
  let work=chooseSource(spec,read(key))
  const editable=()=>spec.editable && mode==='work' && doc && doc.type!=='slides'
  const lines=()=>paragraphs.map(p=>p.textContent)
  const lastPosition=()=>key+'.position.'+fileKey(file)
  const historyKey=s=>key+'.review.'+fileKey(mode==='work'?file:work)+'/'+versionKey(s)
  const emit=(target,text)=>{
    const field=view.closest('.working-studio')?.querySelector(target)
    if (!field) return false
    field.value=text
    field.dispatchEvent(new Event('input',{bubbles:true}))
    return true
  }
  const notify=msg=>{note.textContent=msg}
  function controls(){
    save.hidden=!editable()
    save.disabled=busy || !dirty
    submit.hidden=!editable() || !spec.candidate
    submit.disabled=busy || dirty || previous===file?.sha256
    submit.title=submit.disabled ? '先保存修改，再准备候选版' : '形成候选版，仍需另行验收'
    quote.hidden=!doc || !spec.editable
    download.disabled=!bytes || busy
    refresh.disabled=busy
    versions.disabled=busy
    for (const p of paragraphs) {
      const state=editable() && p.dataset.editable==='true' && !busy ? 'plaintext-only' : 'false'
      if (p.contentEditable !== state) p.contentEditable=state
    }
  }
  function versionOptions() {
    const options = [['work','我的工作稿',mode==='work'?file:work]]
    for (const f of spec.sources) options.push(['source','原始材料',f])
    for (const r of spec.reports) for (const f of r.files) {
      options.push(['report',r.id===spec.accepted?'已采纳版':r.team?'团队交回版':'候选版',f])
    }
    versions.replaceChildren(...options.map(([m,label,f],i)=>{
      const option=node('option',label+' · '+f.name)
      option.value=String(i)
      option.selected=m===mode && fileKey(f)===fileKey(file)
      return option
    }))
    versions.onchange=()=>{
      const [m,,f]=options[versions.selectedIndex]
      open(f,m)
    }
  }

  function mark() {
    if (!dirty) {
      dirty=true
      notify('尚未保存 · ⌘S / Ctrl+S')
      save.disabled=false
      submit.disabled=true
    }
  }
  paper.addEventListener('input',mark)
  paper.addEventListener('beforeinput',e=>{
    if (['insertParagraph','insertLineBreak'].includes(e.inputType)) {
      e.preventDefault()
      notify('此处可修改段落文字；增删段落请在 MoonDesk 编辑。')
    }
  })
  paper.addEventListener('paste',e=>{
    if (/[\r\n]/.test(e.clipboardData?.getData('text/plain') || '')) {
      e.preventDefault()
      notify('请一次粘贴一个段落，或在 MoonDesk 编辑。')
    }
  })
  view.onkeydown=e=>{
    if ((e.metaKey||e.ctrlKey) && e.key==='s') {
      e.preventDefault()
      if (dirty && !busy) void persist()
    }
  }
  function jump(index) {
    const p=paragraphs[index]
    if (!p) return
    if (view.clientWidth<700 && !outline.hidden) dir.click()
    paper.scrollTop=p.offsetTop-12
  }
  function restore(){requestAnimationFrame(()=>{if (doc && paper.clientHeight) paper.scrollTop=spot})}
  paper.onscroll=()=>{
    if (!doc || !paper.clientHeight) return
    spot=paper.scrollTop
    if (mode==='work') remember(lastPosition(),spot)
  }
  function navigate() {
    outline.replaceChildren(node('strong','材料'))
    for (const f of spec.sources) {
      const b=button(f.name,()=>open(f,f.kind==='source'&&!slides(f)?'work':'source'))
      b.setAttribute('aria-current',String(fileKey(f)===fileKey(file)))
      b.title=f.name
      outline.append(b)
    }
    let label=false
    doc?.rows.forEach(({text,depth},i)=>{
      if (!depth || !text.trim()) return
      if (!label) outline.append(node('strong',doc.type==='slides'?'幻灯片':'章节'))
      label=true
      const b=button(text.split('\n')[0],()=>jump(i))
      b.style.paddingInlineStart=Math.min(depth,4)*8+'px'
      outline.append(b)
    })
  }

  async function open(next,kind) {
    if (busy) return
    if (dirty && !confirm('有尚未保存的修改。放弃这些修改并重新读取？')) {versionOptions(); return}
    const serial=++token
    file=next
    mode=kind
    dirty=false
    bytes=doc=null
    paragraphs=[]
    spot=0
    paper.replaceChildren()
    versionOptions()
    navigate()
    controls()
    notify('正在读取 '+file.name+'…')
    try {
      let saved
      if (kind==='work') saved=await copy(spec,next,'view')
      const data=saved?.data ? await verified(saved.data,saved.sha256) : await archive(next)
      if (serial!==token) return
      bytes=data
      previous=saved?.sha256 || next.sha256
      const parsed=await manuscript(next.name,data)
      if (serial!==token) return
      doc=parsed
      paragraphs=doc.rows.map(({text,depth,editable},i)=>{
        const p=node('p',text)
        if (depth) p.dataset.depth=depth
        if (doc.type==='slides') p.dataset.page=String(i+1)
        p.dataset.editable=String(editable)
        if (!editable && doc.type==='word') p.title='复杂格式 · 请在 MoonDesk 编辑'
        if (editable && kind==='work') p.setAttribute('aria-label','正文第 '+(i+1)+' 段')
        return p
      })
      paper.replaceChildren(...paragraphs)
      spot=kind==='work'?read(lastPosition()) || 0:0
      restore()
      notify(!editable() ? '只读 · '+file.name : previous===file.sha256 ? '' : '已保存至 MoonDesk')
      navigate()
    } catch(e) {
      if (serial!==token) return
      notify(e.message || '无法读取，请重试。')
      if (kind==='work' && !bytes) {
        note.append(button('查看原件',()=>open(next,'source')))
      }
    } finally {
      if (serial===token) { controls(); suggestions() }
    }
  }
  async function build() {
    const result=dirty?await serialize(doc,bytes,lines()):bytes
    if (!result.length || result.length>10*1024*1024) throw Error('文件为空或超过 10 MiB。')
    return candidate(file,result,await digest(result))
  }
  async function persist() {
    if (busy || !editable() || !dirty) return false
    busy=true
    controls()
    notify('正在保存…')
    try {
      const f=await build()
      const result=await copy(spec,file,'save',{previous,digest:f.sha256,data:f.data})
      if (result.sha256!==f.sha256) throw Error('保存尚未确认，请保留本地副本。')
      bytes=await verified(f.data,f.sha256)
      previous=f.sha256
      work=file
      remember(key,fileKey(work))
      dirty=false
      versionOptions()
      notify('已保存至 MoonDesk')
      return true
    } catch(e){notify(e.message);return false}
    finally {busy=false;controls();suggestions()}
  }
  async function downloadDraft() {
    if (busy || !bytes) return
    try {
      const f=await build()
      const link=node('a')
      link.href=URL.createObjectURL(new Blob([await verified(f.data,f.sha256)]))
      link.download=f.name
      link.click()
      setTimeout(()=>URL.revokeObjectURL(link.href),30000)
    } catch(e){notify(e.message)}
  }
  async function handoff() {
    if (busy || dirty || !spec.candidate || !editable()) return
    busy=true
    controls()
    notify('正在核对已保存版本…')
    try {
      const result=await copy(spec,file,'read')
      if (!result.files?.length || previous!==result.sha256) throw Error('已保存版本发生变化，请先重新读取。')
      for (const f of result.files) await verified(f.data,f.sha256)
      if (!spec.candidate || !emit('.studio-candidate',JSON.stringify(result.files))) throw Error('请返回当前工作重试。')
      notify('已准备候选版，请核对交付内容。')
      requestAnimationFrame(()=>view.closest('.job-app-window')?.querySelector('#packet-summary')?.scrollIntoView({block:'center'}))
    } catch(e){notify(e.message)}
    finally {busy=false; controls()}
  }
  function quoteSelection(){
    const sel=getSelection()
    if (!paper.contains(sel.anchorNode) || !paper.contains(sel.focusNode) || !sel.toString().trim()) {
      notify('请先在正文中选择要讨论的文字。')
      return
    }
    const first=paragraphs.findIndex(p=>p.contains(sel.anchorNode))
    const last=paragraphs.findIndex(p=>p.contains(sel.focusNode))
    const source=file.name+' · '+(dirty?'未保存草稿':previous.slice(0,10))+' · 第 '+(Math.min(first,last)+1)+(doc.type==='slides'?' 页':' 段')
    emit('.studio-bridge','\n'+source+'：「'+sel.toString()+'」\n')
  }
  quote.onmousedown=e=>e.preventDefault()
  function showPassage(s) {
    if (mode!=='work' || !doc) throw Error('请先返回工作稿。')
    const location=locateChange(spec,file,s,lines())
    const p=paragraphs[location.index]
    for (const row of paper.querySelectorAll('[data-located]')) row.removeAttribute('data-located')
    p.dataset.located='true'
    jump(location.index)
    return {p,...location}
  }
  async function decide(s,apply) {
    if (busy || dirty || !editable()) {notify('请先保存并返回工作稿。');return}
    const history=historyKey(s)
    if (apply) {
      const {p,at}=showPassage(s)
      if (p.dataset.editable!=='true') throw Error('此段包含复杂格式，请在 MoonDesk 处理。')
      const original=p.textContent
      p.textContent=original.slice(0,at)+s.replacement+original.slice(at+s.original.length)
      mark()
      if (!await persist()) {
        p.textContent=original
        dirty=false
        controls()
        return
      }
      if (motion()) p.animate([{backgroundColor:'var(--accent-soft)'},{backgroundColor:'transparent'}],{duration:650})
    }
    const recorded=remember(history,{applied:apply,digest:previous,time:Date.now()})
    notify(recorded ? (apply?'已写入工作稿，尚未验收。':'已保留原文。'):'无法保存处理记录，请核对工作稿。')
    suggestions()
  }

  function suggestions(){
    const report=spec.reports.find(r=>r.team)
    const items=report?.files.filter(f=>f.original && f.replacement && f.original!==f.replacement) || []
    aside.replaceChildren()
    if (!items.length || spec.accepted) return
    aside.append(node('h2','团队建议'))
    for (const s of items) {
      const row=node('section')
      const result=read(historyKey(s))
      const error=node('p',null,'review-error')
      const action=(label,fn)=>button(label,async()=>{
        try { error.textContent=''; await fn() } catch(e){error.textContent=e.message}
      })
      row.append(node('strong',s.change||s.name),node('del',s.original),node('ins',s.replacement))
      if (s.gap) row.append(node('p',s.gap))
      const context=node('details')
      context.append(node('summary','查看依据'),node('p',s.passage||'未提供依据。'),
        button('对照团队交回版',()=>open(s,'report')))
      row.append(context)
      if (mode!=='work') row.append(button('返回工作稿',()=>open(work,'work')))
      else if (result) row.append(node('small',(result.applied?'已采纳':'保留原文')+' · '+new Date(result.time).toLocaleString()))
      else if (editable()) row.append(action('定位原文',()=>showPassage(s)),
        action('采纳到工作稿',()=>decide(s,true)),action('保留原文',()=>decide(s,false)))
      row.append(error)
      aside.append(row)
    }
  }
  void open(work,'work')
  function resume() {
    if (doc && !busy && !dirty) void open(work,'work')
    else restore()
  }
  return {view,aside,restore:resume,dirty:()=>dirty||busy,update(next){
    const changed=spec.editable!==next.editable
    if (spec.accepted !== next.accepted && next.accepted) notify('已验收指定版本。工作稿只读。')
    else if (!spec.candidate && next.candidate && !dirty) notify('')
    spec=next
    versionOptions()
    suggestions()
    if (changed && dirty) notify('工作状态已变，修改尚未提交，请下载保留。')
    controls()
  }}
}
