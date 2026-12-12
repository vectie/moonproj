// A text lens on a real MoonDesk working copy. No HTML from the document is
// executed or reinserted. Leave complex fields, drawings and tracked runs alone.
import { b64, replaceRuns, wordBody } from './packet_edits.js'

export async function digest(bytes) {
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), n => n.toString(16).padStart(2,'0')).join('')
}

export async function verified(data, expected) {
  const bytes = Uint8Array.from(atob(data), c => c.charCodeAt(0))
  if (await digest(bytes) !== expected) throw Error('内容与版本不匹配，请重新读取。')
  return bytes
}

function parse(xml) {
  const doc = new DOMParser().parseFromString(xml, 'application/xml')
  if (doc.querySelector('parsererror')) throw Error('无法解析文件，请在 MoonDesk 打开。')
  return doc
}

function wordRows(doc) {
  const w = doc.documentElement.namespaceURI
  if (!w || doc.documentElement.localName !== 'document') throw Error('无法识别 Word 正文。')
  return Array.from(doc.getElementsByTagNameNS(w, 'p'), p => {
    const tags = tag => p.getElementsByTagNameNS(w, tag)
    const nodes = Array.from(tags('t'))
    const text = nodes.map(n => n.textContent).join('')
    const style = tags('pStyle')[0]?.getAttributeNS(w, 'val') || ''
    const depth = /^(?:heading|标题)\s*([1-6])$/i.exec(style)?.[1]
    const editable = !!nodes.length && !['br','tab','fldChar','fldSimple','del','ins','p','drawing','instrText','cr','object','pict'].some(tag => tags(tag).length)
    return { text, nodes, depth: Number(depth) || 0, editable }
  })
}

export async function manuscript(name, bytes) {
  if (/\.docx$/i.test(name)) {
    let rows
    await wordBody(bytes, xml => {
      rows = wordRows(parse(xml)).map(({text, depth, editable}) => ({text, depth, editable}))
    })
    return {rows, type:'word'}
  }
  if (/\.pptx$/i.test(name)) {
    const rows = []
    await wordBody(bytes, xml => {
      const doc = parse(xml)
      const text = Array.from(doc.getElementsByTagNameNS('*','t'), n => n.textContent).join('\n')
      rows.push({depth:1, text, editable:false})
    }, true)
    return {rows, type:'slides'}
  }
  if (!/\.(md|markdown|tsv|csv|txt)$/i.test(name)) throw Error('请从下方下载原件或在 MoonDesk 打开。')
  const text = new TextDecoder('utf-8', {fatal:true, ignoreBOM:true}).decode(bytes)
  return {type:'text', rows:text.split(/\r\n?|\n/).map(text => ({ text, editable:true,
    depth:/^#{1,6}(?=\s)/.exec(text)?.[0].length || 0 })), breaks:text.match(/\r\n?|\n/g) || []}
}

// Keep the unchanged prefix and suffix in their existing styled runs.
export function changeRuns(nodes, before, after) {
  let left = 0, right = 0
  while (left < before.length && before[left] === after[left]) left++
  while (right < Math.min(before.length,after.length)-left && before.at(-1-right) === after.at(-1-right)) right++
  if (left === before.length - right && before.length) {
    if (left > 0) left--
    else right--
  }
  if (!before.length) {
    nodes[0].textContent = after
    nodes[0].setAttributeNS('http://www.w3.org/XML/1998/namespace','xml:space','preserve')
  } else {
    replaceRuns(nodes,left,before.length-left-right,after.slice(left,after.length-right))
  }
}

export async function serialize(doc, bytes, lines) {
  if (doc.type === 'text') return new TextEncoder().encode(lines.map((line,i)=>line+(doc.breaks[i] || '')).join(''))
  if (doc.type !== 'word') throw Error('请在 MoonDesk 编辑此格式。')
  return wordBody(bytes, xml => {
    const tree = parse(xml)
    const rows = wordRows(tree)
    if (lines.length !== rows.length) throw Error('文档结构已变，请重新读取。')
    rows.forEach(({text,nodes,editable},i) => {
      if (lines[i] === text) return
      if (!editable || /[\u0000-\u001f]/.test(lines[i])) throw Error('含复杂格式或换行的段落请在 MoonDesk 编辑。')
      changeRuns(nodes,text,lines[i])
    })
    return new XMLSerializer().serializeToString(tree)
  })
}

export function candidate(file, bytes, sha256) {
  return {name:file.name, data:b64(bytes), sha256}
}
