import { mountStudio } from './founder_studio.js'
// Presentation adapter only: SVG wires, short causal motion and warm app views.
// It never creates tasks, starts agents, accepts work or owns execution state.
const SVG = 'http://www.w3.org/2000/svg'
const sessions = new WeakMap()
let scheduled = false
let launchRect = null

export function jobAppURL(reference, pageURL) {
  try {
    const url = new URL(reference), page = new URL(pageURL)
    const loopback = host => ['127.0.0.1', 'localhost', '[::1]'].includes(host)
    if (url.protocol !== 'http:' || !loopback(url.hostname) || !['4201', '4199'].includes(url.port) || url.pathname !== '/' || url.username || url.password ||
        !url.searchParams.get('workspace')?.startsWith('book-') || !url.searchParams.get('path') ||
        !['wiki', 'code'].includes(url.searchParams.get('activity'))) return ''
    // Local companion apps follow the shell's loopback hostname. This also
    // permits independent IPv4/IPv6 desktop sessions without changing a Book.
    if (loopback(page.hostname)) url.hostname = page.hostname
    return url.href
  } catch { return '' }
}

export function newDeliveryReceipts(previous, next) {
  return next.filter(job => job.parent && job.receipt && previous.has(job.id) && previous.get(job.id) !== job.receipt)
}

function reduced(root) {
  return root.dataset.motion === 'paused' || window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.hidden
}

function svg(tag, attrs) {
  const element = document.createElementNS(SVG, tag)
  for (const [key, value] of Object.entries(attrs || {})) element.setAttribute(key, value)
  return element
}

function syncTabIndicator(root) {
  const nav = root.querySelector('[data-workspace-tabs]')
  const indicator = nav?.querySelector('[data-workspace-tabs-indicator]')
  const active = nav?.querySelector('[data-workspace-tab][aria-pressed="true"]')
  if (!nav || !indicator || !active) return
  const navBox = nav.getBoundingClientRect()
  const tabBox = active.getBoundingClientRect()
  if (tabBox.width <= 0) return
  const x = tabBox.left - navBox.left + nav.scrollLeft
  indicator.style.width = `${tabBox.width}px`
  indicator.style.transform = `translateX(${x}px)`
  indicator.style.opacity = '1'
  nav.dataset.indicatorReady = 'true'
}

export function workTransitions(previous, job) {
  if (!previous) return []
  const events = []
  if (job.decision && previous.decision !== job.decision) events.push(['decision',job.command])
  for (const [command, done] of job.members) {
    if (!command) continue
    if (!done && !previous.members.has(command)) events.push(['assigned', command])
    if (done && previous.members.get(command) === false) events.push(['returned', command])
  }
  if (job.command && job.report === 'DELIVERY-' + job.command && previous.report !== job.report) {
    events.push(['integrated', job.command])
  }
  return events
}

// Only stable observations are compared. Background refreshes never mark read.
export function jobChanges(before, now) {
  if (!before || now.stage === 'unknown') return []
  const changes = []
  if (now.receipt && before.receipt !== now.receipt) changes.push('目标已采纳')
  if (now.report && before.report !== now.report) changes.push('新交付版')
  if (now.command && before.command === now.command) {
    const prior = new Map(before.members)
    const count = now.members.filter(([id, done]) => id && done && prior.get(id) === false).length
    if (count) changes.push(count + ' 位专员交回')
  }
  if (now.stage !== before.stage && before.stage !== 'unknown' && !changes.length) changes.push(now.label)
  return changes
}

export function seenKey(actor, project, id) {
  return 'moonproj.seen.1:' + JSON.stringify([actor,project,id])
}

function showChanges(root, board, jobs, state) {
  const host = board.querySelector('.workspace-changes')
  const actor = root.dataset.actor, project = board.dataset.projectId
  if (!host) return
  // Pointer and geometry changes redraw wires but never read local history.
  const signature = JSON.stringify([actor,project,board.dataset.ready,
    jobs.map(j => [j.id,j.command,j.report,j.receipt,j.node.dataset.stage,[...j.members]])])
  if (state.history === signature && host === state.host) return
  state.history = signature
  state.host = host
  const view = host.shadowRoot || host.attachShadow({mode: 'open'})
  const updates = []
  state.unread = new Map()
  if (actor && project && board.dataset.ready === 'true') {
    for (const job of jobs) {
      if (job.node.dataset.stage === 'unknown') continue
      const key = seenKey(actor, project, job.id)
      const now = {stage:job.node.dataset.stage, command:job.command, report:job.report, receipt:job.receipt,
        members:[...job.members].filter(([id]) => id && id !== job.command)}
      try {
        const before = JSON.parse(localStorage.getItem(key))
        const label = job.node.querySelector('.job-status').textContent
        const changes = jobChanges(before, {...now, label})
        if (!changes.length && JSON.stringify(before) !== JSON.stringify(now)) localStorage.setItem(key, JSON.stringify(now))
        if (changes.length) {
          state.unread.set(job.id, [key, JSON.stringify(now)])
          updates.push([job.node, changes.join('、')])
        }
      } catch { /* Optional local history. No server acknowledgement. */ }
    }
  }
  view.replaceChildren()
  if (!updates.length) return
  const style = document.createElement('style')
  style.textContent = 'details{margin-block:12px;color:var(--ink);font-size:14px}summary{cursor:pointer}button{display:block;text-align:left;overflow-wrap:anywhere;padding:6px 0;background:none;border:0;color:var(--accent);cursor:pointer;font:inherit}button:hover{text-decoration:underline}'
  const list = document.createElement('details'), title = document.createElement('summary')
  title.textContent = '自上次查看以来 · ' + updates.length + ' 项变化'
  list.open = false
  list.append(title)
  for (const [node, label] of updates) {
    const item = document.createElement('button')
    item.type = 'button'
    item.textContent = node.querySelector('h3').textContent + ' · ' + label
    const id = node.dataset.jobId
    item.onclick = () => [...board.querySelectorAll(".flow-job")].find(n => n.dataset.jobId === id)?.click()
    list.append(item)
  }
  view.append(style, list)
}

function drawWires(root, state, board, hover) {
  const host = board.querySelector('.flow-wires')
  if (!board || !host || !board.getClientRects().length) return
  const box = board.getBoundingClientRect()
  const jobs = [...board.querySelectorAll('.flow-job')].map(node => ({
    node,
    rect: node.closest('.work-chain').getBoundingClientRect(),
    members: new Map([...node.closest('.work-chain').querySelectorAll('[data-assignment]')]
      .map(row => [row.dataset.assignment, row.dataset.completed === 'true'])),
    command: node.dataset.command,
    decision: node.dataset.decision,
    report: node.dataset.report,
    id: node.dataset.jobId,
    parent: node.dataset.parent,
    receipt: node.dataset.receipt,
    spotlight: node.dataset.stageSpotlight === 'true',
  }))
  showChanges(root, board, jobs, state)
  const goals = new Map([...board.querySelectorAll('.flow-goal')].map(node => [node.dataset.goalId, node.getBoundingClientRect()]))
  const activeId = board.querySelector('.office-agent-row[aria-pressed="true"]')?.closest('.work-chain')?.dataset.chain || hover || jobs.find(j => j.spotlight)?.id || ''
  const lines = jobs.flatMap(job => {
    const goal = goals.get(job.parent)
    const chain = job.node.closest('.work-chain')
    chain.toggleAttribute('data-highlight', job.id === activeId)
    if (!goal || !job.rect.width || job.rect.top - goal.bottom > 64) return []
    const x1 = job.rect.left + job.rect.width / 2 - box.left
    const y1 = job.rect.top - box.top
    const x2 = goal.left + goal.width / 2 - box.left
    const y2 = goal.bottom - box.top
    const middle = (y1 + y2) / 2
    const focused = !activeId || activeId === job.id
    const emphasized = activeId === job.id
    return [{ ...job, focused, emphasized, path: `M ${x1} ${y1} C ${x1} ${middle}, ${x2} ${middle}, ${x2} ${y2}` }]
  })
  const changed = newDeliveryReceipts(state.receipts, jobs)
  state.receipts = new Map(jobs.map(job => [job.id, job.receipt]))
  const liveMotion = !reduced(root)
  if (liveMotion) {
    for (const job of jobs) {
      for (const [event, command] of workTransitions(state.jobs.get(job.id), job)) {
        const member = [...job.node.closest('.work-chain').querySelectorAll('[data-assignment]')]
          .find(row => row.dataset.assignment === command)
        const parts = event === 'integrated' || event === 'decision' ? [job.node] : [job.node, member]
        if (event === 'returned') parts.reverse()
        parts.forEach((part, i) => part?.animate([
          {backgroundColor: 'var(--accent-soft)', transform: 'translateY(-2px)'},
          {transform: 'translateY(0)'}
        ], {duration: 620, delay: i * 150, easing: 'cubic-bezier(.22,1,.36,1)'}))
      }
    }
  }
  state.jobs = new Map(jobs.map(job => [job.id, job]))
  const signature = JSON.stringify([box.width, box.height, activeId, liveMotion, lines.map(line => [line.path, line.receipt])])
  if (signature !== state.wires || !host.shadowRoot?.querySelector('svg')) {
    state.wires = signature
    const shadow = host.shadowRoot || host.attachShadow({ mode: 'open' })
    const canvas = svg('svg', { width: '100%', height: '100%', viewBox: `0 0 ${box.width} ${box.height}`, 'aria-hidden': 'true' })
    canvas.style.cssText = 'position:absolute;inset:0;overflow:visible;pointer-events:none;color:var(--ink-muted)'
    const defs = svg('defs')
    const arrow = svg('marker', { id: 'job-contribution-arrow', markerWidth: 7, markerHeight: 7, refX: 6, refY: 3.5, orient: 'auto' })
    arrow.append(svg('path', { d: 'M 0 0 L 6 3.5 L 0 7', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.2 }))
    const arrowActive = svg('marker', { id: 'job-contribution-arrow-active', markerWidth: 7, markerHeight: 7, refX: 6, refY: 3.5, orient: 'auto' })
    arrowActive.append(svg('path', { d: 'M 0 0 L 6 3.5 L 0 7', fill: 'none', stroke: 'var(--accent)', 'stroke-width': 1.4 }))
    defs.append(arrow, arrowActive); canvas.append(defs)
    for (const line of lines) {
      const attrs = {
        d: line.path,
        class: 'wire-path',
        fill: 'none',
        stroke: line.emphasized ? 'var(--accent)' : 'currentColor',
        'stroke-width': line.emphasized ? 2.1 : 1.4,
        opacity: line.focused ? 1 : 0.28,
        'stroke-dasharray': line.receipt ? '' : '4 5',
        'marker-end': line.emphasized ? 'url(#job-contribution-arrow-active)' : 'url(#job-contribution-arrow)',
      }
      canvas.append(svg('path', attrs))
    }
    shadow.replaceChildren(canvas)
  }
  if (liveMotion) {
    const canvas = host.shadowRoot?.querySelector('svg')
    for (const job of changed.slice(0, 2)) {
      const line = lines.find(line => line.id === job.id)
      if (!canvas || !line) continue
      const dot = svg('circle', { r: 4, fill: 'var(--accent)', 'data-transfer': 'true' })
      const motion = svg('animateMotion', { path: line.path, dur: '900ms', repeatCount: 1, fill: 'freeze' })
      dot.append(motion); canvas.append(dot)
      motion.beginElement?.()
      setTimeout(() => dot.remove(), 1000)
    }
  }
}

async function ensureMoonDesk(root, state, force = false) {
  if (state.deskChecking) return
  if (state.deskStatus === 'ready' && !force) return
  state.deskChecking = true
  state.deskStatus = 'connecting'
  state.deskError = ''
  schedule()
  try {
    const response = await fetch('/api/company/moondesk/ensure', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: '{}',
    })
    const payload = await response.json().catch(() => ({}))
    if (response.ok && payload && payload.reachable) {
      state.deskStatus = 'ready'
      state.deskError = ''
    } else {
      state.deskStatus = 'offline'
      state.deskError = payload?.error || '本地 MoonDesk 服务（127.0.0.1:4201）暂不可用。'
    }
  } catch {
    state.deskStatus = 'offline'
    state.deskError = '未能检查本地 MoonDesk 服务状态，请确认 MoonDesk 已启动。'
  } finally {
    state.deskChecking = false
    schedule()
  }
}

function appViews(root, state) {
  const host = root.querySelector('[data-job-app-host]')
  if (!host) return
  // The stable, childless virtual-DOM host owns these warm app frames. Keep
  // them in the light DOM so browser accessibility and frame tooling can reach
  // the editor normally; only the decorative SVG wires use a shadow root.
  const apps = host
  if (!state.appStyle) {
    const style = document.createElement('style')
    style.textContent = '.job-app-host iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:var(--paper,#fff)}.job-app-host [hidden]{display:none!important}.job-app-host .app-message{position:absolute;inset:0;display:grid;align-content:center;justify-items:center;gap:10px;padding:24px;color:var(--ink-soft,#48546a);font:14px/1.6 system-ui;text-align:center}.job-app-host .app-message strong{color:var(--ink,#172033);font-size:15px}.job-app-host .app-message p{margin:0;max-width:440px}.job-app-host .app-retry-btn{margin-top:6px;min-height:34px;padding:0 14px;border-radius:7px;border:0;background:var(--accent,#087f8c);color:#fff;font:500 13px/1 system-ui;cursor:pointer}.job-app-host .app-retry-btn:hover{background:var(--accent-dark,#08616a)}'
    const message = document.createElement('div'); message.className = 'app-message'
    const heading = document.createElement('strong'), body = document.createElement('p')
    const retry = document.createElement('button')
    retry.type = 'button'; retry.className = 'app-retry-btn'; retry.textContent = '启动并连接 MoonDesk'; retry.hidden = true
    retry.addEventListener('click', () => { void ensureMoonDesk(root, state, true) })
    message.append(heading, body, retry); apps.append(style, message)
    state.appStyle = style; state.appMessage = message; state.appRetry = retry
  }
  const job = host.dataset.job, url = jobAppURL(host.dataset.source, window.location.href)
  const visible = host.dataset.visible === 'true' && root.dataset.active === 'true'
  const identity = JSON.stringify([root.dataset.project, job, url])
  if (visible && job && url && !state.frames.has(identity) && state.deskStatus !== 'ready' && state.deskStatus !== 'offline' && !state.deskChecking) {
    void ensureMoonDesk(root, state, false)
  }
  const canMountFrame = Boolean(visible && job && url && (state.frames.has(identity) || state.deskStatus === 'ready'))
  // Changing focus hides apps, never unmounts their unsaved editor state.
  for (const [key, frame] of state.frames) frame.hidden = !canMountFrame || key !== identity
  state.appRetry.hidden = true
  state.appMessage.hidden = !visible || (canMountFrame && state.frames.has(identity))
  if (visible && job && !url) {
    const loading = host.dataset.readState === 'loading', unavailable = host.dataset.readState === 'unavailable'
    state.appMessage.children[0].textContent = loading ? '正在读取这项工作…' : unavailable ? '这项工作尚未载入' : host.dataset.source ? '此任务关联了外部来源' : '这项工作尚未关联可编辑材料'
    state.appMessage.children[1].textContent = loading ? '保留已经打开的编辑器。' : unavailable ? '请刷新工作状态，或进入“团队与交付”核对读取结果。' : host.dataset.source ? '用“独立打开”查看来源，或进入“团队与交付”。' : '可以先在“团队与交付”中确认任务、工作区与交付要求。'
  } else if (visible && job && url && !canMountFrame) {
    const offline = state.deskStatus === 'offline'
    state.appMessage.children[0].textContent = offline ? '无法连接本地 MoonDesk' : '正在连接本地 MoonDesk…'
    state.appMessage.children[1].textContent = offline ? (state.deskError || '请确认 MoonDesk.app 已安装并运行在 127.0.0.1:4201。') : '如果 MoonDesk 尚未启动，将自动在后台唤醒并载入当前工作材料。'
    state.appRetry.hidden = !offline
  }
  if (canMountFrame && !state.frames.has(identity)) {
    const frame = document.createElement('iframe')
    let frameUrl = url
    try {
      const parsed = new URL(url, window.location.origin)
      if (!parsed.searchParams.has('locale')) parsed.searchParams.set('locale', 'zh-Hans')
      frameUrl = parsed.toString()
    } catch {}
    frame.src = frameUrl; frame.title = `MoonDesk · ${host.dataset.title || job}`
    frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-downloads allow-modals allow-popups')
    frame.dataset.jobApp = job
    state.frames.set(identity, frame); apps.append(frame)
    state.appMessage.hidden = true
  }
  const external = root.querySelector('[data-workspace-source-link]')
  if (external && url) external.href = url
  if (visible && job !== state.lastJob && !reduced(root)) {
    const pane = root.querySelector('.job-app-window')
    for (const animation of pane.getAnimations()) animation.cancel()
    const box = pane.getBoundingClientRect()
    const origin = launchRect ? `${Math.max(0, launchRect.x + launchRect.width / 2 - box.x)}px ${box.height}px` : '50% 100%'
    pane.animate([{ opacity: .35, transform: 'translateY(12px) scale(.96)', transformOrigin: origin }, { opacity: 1, transform: 'none', transformOrigin: origin }], { duration: 240, easing: 'cubic-bezier(.2,.8,.2,1)' })
  }
  if (job && root.dataset.active === 'true') state.lastJob = job
  if (!job && state.lastJob && root.dataset.active === 'true') {
    const card = [...root.querySelectorAll('.flow-job')].find(n => n.dataset.jobId === state.lastJob)
    if (card) {
      const target = card.closest('[hidden]') ? card.closest('.branch')?.querySelector('.branch-row') : card
      target?.focus({preventScroll:true})
      target?.scrollIntoView({block:'nearest'})
      state.lastJob = ''
    }
  }
  if (state.appVisible && !job && root.dataset.active === 'true' && !reduced(root)) {
    root.querySelector('.company-flow')?.animate([{ opacity: .45 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' })
  }
  state.appVisible = visible
}

async function locate(button) {
  const { passagePath: path, filename, quote } = button.dataset
  const result = button.nextElementSibling
  if (!result || !path.startsWith('/api/company/delivery/file/')) return
  const output = result.shadowRoot || result.attachShadow({mode: 'open'})
  output.host.dataset.sourcePath = path
  output.host.dataset.sourceQuote = quote
  const current = () => button.isConnected && button.dataset.passagePath === path && button.dataset.quote === quote
  output.textContent = '正在核对交回版…'
  try {
    const [{ locatePassage }, response] = await Promise.all([import('./packet_edits.js'), fetch(path)])
    if (!response.ok) throw new Error()
    const { data } = await response.json()
    const { number, before, after } = await locatePassage(filename, data, path.split('/').at(-1), quote)
    if (!current()) return
    const match = document.createElement('mark')
    match.textContent = quote
    output.replaceChildren('第 ' + number + (/\.docx$/i.test(filename) ? ' 段' : ' 行') + ' · ' + before, match, after)
  } catch {
    if (current()) output.textContent = '无法在此版唯一定位，请打开交回文件核对。'
  }
}

function revealFile(root, state) {
  // A virtual DOM row can be reused for a different report in the same task.
  for (const result of root.querySelectorAll('.passage-result[data-source-path]')) {
    if (result.previousElementSibling?.dataset.passagePath !== result.dataset.sourcePath ||
        result.previousElementSibling?.dataset.quote !== result.dataset.sourceQuote) {
      result.shadowRoot?.replaceChildren()
      delete result.dataset.sourcePath
      delete result.dataset.sourceQuote
    }
  }
  const target = root.querySelector('.packet-output[data-located]:not([data-located=""])')
  if (!target) { state.anchor = ''; return }
  if (state.anchor === target.dataset.located || root.dataset.active !== 'true') return
  for (let node = target; node && node !== root; node = node.parentElement) {
    if (node.tagName === 'DETAILS') node.open = true
  }
  if (!target.getClientRects().length) return
  state.anchor = target.dataset.located
  const evidence = target.querySelector('.packet-notes details')
  if (evidence) evidence.open = true
  target.focus({preventScroll: true})
  target.scrollIntoView({block:'center'})
  const button = target.querySelector('[data-passage-path]')
  if (button) void locate(button)
}

// Load only explicitly opened archives. Keep excerpts out of localStorage.
async function readArchive(host) {
  const {archivePath: path, filename, version} = host.dataset
  const view = host.shadowRoot || host.attachShadow({mode: 'open'})
  const current = () => host.isConnected && host.dataset.archivePath === path && host.dataset.filename === filename
  view.textContent = '正在核对文件版本…'
  try {
    if (!path.startsWith('/api/company/delivery/file/')) throw new Error()
    const [{archiveLines}, response] = await Promise.all([import('./packet_edits.js'), fetch(path)])
    if (!response.ok) throw new Error()
    const {data} = await response.json()
    const lines = await archiveLines(filename, data, path.split('/').at(-1))
    if (!current()) return
    const style = document.createElement('style')
    style.textContent = 'textarea{box-sizing:border-box;display:block;width:100%;min-height:clamp(180px,40vh,560px);resize:vertical;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:15px/1.8 system-ui;padding:1em}button{background:var(--accent);color:var(--paper);border:0;border-radius:6px;padding:8px 12px;cursor:pointer;margin:8px 0}small{display:block;color:var(--ink-soft)}'
    const body = document.createElement('textarea')
    body.readOnly = true
    body.value = lines.join('\n')
    body.setAttribute('aria-label', filename + ' · 只读正文')
    const action = document.createElement('button'), note = document.createElement('small')
    action.type = 'button'
    action.textContent = host.nextElementSibling ? '选段写入反馈' : '复制选段与出处'
    note.setAttribute('role', 'status')
    note.textContent = '只读正文 · 选中文字可引用'
    action.onclick = async () => {
      if (!current()) return
      const selection = body.value.slice(body.selectionStart, body.selectionEnd)
      if (!selection.trim()) { note.textContent = '请先在正文中选一段文字。'; body.focus(); return }
      const index = body.value.slice(0,body.selectionStart).split('\n').length
      const quote = '\n' + filename + ' · ' + version + ' · 第 ' + index + (/\.docx$/i.test(filename) ? ' 段' : ' 行') + '起：「' + selection + '」\n'
      const draft = host.nextElementSibling
      if (!draft) {
        try { await navigator.clipboard.writeText(quote); note.textContent = '已复制选段与出处。' }
        catch { body.focus(); note.textContent = '未能复制，请手动复制选中文字。' }
        return
      }
      draft.value = quote
      draft.dispatchEvent(new Event('input', {bubbles:true}))
      requestAnimationFrame(() => {
        const pane = host.closest('.job-app-window')
        const field = pane?.querySelector('#founder-reply, #delivery-revision')
        if (!field) return
        if (!field.getClientRects().length) pane.querySelector('.job-app-panes button:nth-child(2)')?.click()
        requestAnimationFrame(() => { field.focus(); field.scrollIntoView({block:'center'}) })
      })
    }
    view.replaceChildren(style, body, action, note)
  } catch {
    if (current()) view.textContent = '无法读取或核对这一版。请重新展开或下载原文件。'
  }
}

function enhance() {
  scheduled = false
  const root = document.querySelector('[data-company-workspace]')
  if (!root) return
  let state = sessions.get(root)
  if (!state) {
    state = { actor: root.dataset.actor, frames: new Map(), boards: new Map(), lastJob: '', hoveredJob: '' }
    sessions.set(root, state)
    try { root.dataset.motion = localStorage.getItem('moonproj.workspace.motion') === 'paused' ? 'paused' : 'enabled' } catch { root.dataset.motion = 'enabled' }
    const observer = new ResizeObserver(schedule)
    root.addEventListener('toggle', event => {
      const reader = event.target
      if (reader.matches('.archive-reader')) {
        const host = reader.querySelector('[data-archive-path]')
        if (host && reader.open) void readArchive(host)
        else host?.shadowRoot?.replaceChildren()
      }
      schedule()
    }, true)
    observer.observe(root); state.observer = observer
    const updateHover = jobId => {
      if (state.hoveredJob === jobId) return
      state.hoveredJob = jobId
      schedule()
    }
    root.addEventListener('click', event => {
      const card = event.target.closest?.('.flow-job, .work-chain, [data-dock-job], [data-focus-job-id]')
      const job = card?.dataset.jobId || card?.dataset.chain || card?.dataset.dockJob || card?.dataset.focusJobId
      if (!job || event.target.closest?.('.office-agent-row')) return
      for (const board of state.boards.values()) {
        const marker = board.unread?.get(job)
        if (marker) try { localStorage.setItem(...marker) } catch {}
      }
    }, true)
    root.addEventListener('pointerover', event => {
      const card = event.target.closest?.('.work-chain')
      if (card) updateHover(card.dataset.chain || '')
    })
    root.addEventListener('pointerout', event => {
      const card = event.target.closest?.('.work-chain')
      if (card && !card.contains(event.relatedTarget)) updateHover('')
    })
    root.addEventListener('focusin', event => {
      const card = event.target.closest?.('.work-chain')
      if (card) updateHover(card.dataset.chain || '')
    })
    root.addEventListener('focusout', event => {
      const card = event.target.closest?.('.work-chain')
      if (card && !card.contains(event.relatedTarget)) updateHover('')
    })
    root.addEventListener('click', event => {
      const lookup = event.target.closest('[data-passage-path]')
      if (lookup) void locate(lookup)
      const extLink = event.target.closest?.('[data-workspace-source-link]')
      if (extLink && extLink.href && typeof window.lepusa?.invoke === 'function') {
        event.preventDefault()
        void window.lepusa.invoke('opener.openUrl', { url: extLink.href }).catch(() => {
          window.open(extLink.href, '_blank', 'noopener,noreferrer')
        })
        return
      }
      if (event.target.closest('.workspace-tools button')) root.querySelector('.workspace-tools')?.removeAttribute('open')
      if (event.target.closest('[data-workspace-motion-toggle]')) {
        const paused = root.dataset.motion !== 'paused'
        root.dataset.motion = paused ? 'paused' : 'enabled'
        try { localStorage.setItem('moonproj.workspace.motion', root.dataset.motion) } catch { /* Session preference still works. */ }
        if (paused) {
          for (const animation of root.getAnimations({ subtree: true })) animation.cancel()
          for (const host of root.querySelectorAll('.flow-wires')) for (const dot of host.shadowRoot?.querySelectorAll('[data-transfer]') || []) dot.remove()
        }
        schedule()
      }
    })
  }
  if (state.actor !== root.dataset.actor) {
    for (const frame of state.frames.values()) frame.remove()
    state.frames.clear()
    for (const board of state.boards.keys()) state.observer.unobserve(board)
    state.boards.clear()
    state.hoveredJob = ''
    state.lastJob = ''
    state.actor = root.dataset.actor
  }
  const toggle = root.querySelector('[data-workspace-motion-toggle]'), paused = root.dataset.motion === 'paused'
  if (toggle) {
    toggle.setAttribute('aria-pressed', String(paused))
    toggle.setAttribute('aria-label', paused ? '启用动态效果' : '暂停动态效果')
    toggle.title = paused ? '动态效果已暂停' : '暂停动态效果'
  }
  if (reduced(root)) {
    for (const animation of root.getAnimations({ subtree: true })) animation.cancel()
    for (const host of root.querySelectorAll('.flow-wires')) for (const dot of host.shadowRoot?.querySelectorAll('[data-transfer]') || []) dot.remove()
  }
  for (const host of root.querySelectorAll('.archive-reader[open] [data-archive-path]')) {
    if (host.dataset.displaying && host.dataset.displaying !== host.dataset.archivePath) {
      host.shadowRoot?.replaceChildren()
      host.parentElement.open = false
    }
    host.dataset.displaying = host.dataset.archivePath
  }
  const surface = root.querySelector('[data-app-page]')
  if (state.route !== root.dataset.page) {
    if (surface) surface.scrollTop = 0
    if (state.route) root.querySelector('#main-content')?.focus({preventScroll:true})
    state.route = root.dataset.page
  }
  appViews(root, state)
  mountStudio(root, () => !reduced(root))
  revealFile(root, state)
  syncTabIndicator(root)
  const boards = new Set(root.dataset.active === 'true' ? root.querySelectorAll('.flow-board') : [])
  for (const board of state.boards.keys()) {
    if (!boards.has(board)) { state.observer.unobserve(board); state.boards.delete(board) }
  }
  for (const board of boards) {
    if (!state.boards.has(board)) {
      state.observer.observe(board)
      state.boards.set(board, {receipts: new Map(), jobs: new Map(), wires: ''})
    }
    drawWires(root, state.boards.get(board), board, state.hoveredJob)
  }
}

function schedule() {
  if (scheduled) return
  scheduled = true; requestAnimationFrame(enhance)
}

export function installCompanyWorkspace() {
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return
    const launch = document.querySelector('.app-launch[aria-expanded="true"]')
    if (launch) { event.preventDefault(); launch.click(); launch.focus(); return }
    const tools = document.querySelector('.workspace-tools[open]')
    if (tools) { event.preventDefault(); tools.open = false; tools.querySelector('summary').focus() }
  })
  document.addEventListener('focusin', event => {
    if (!event.target.closest?.('.app-launcher')) document.querySelector('.app-launch[aria-expanded="true"]')?.click()
    const tools = document.querySelector('.workspace-tools[open]')
    if (tools && !tools.contains(event.target)) tools.open = false
  })
  document.addEventListener('pointerdown', event => {
    const tools = document.querySelector('.workspace-tools[open]')
    if (tools && !tools.contains(event.target)) tools.open = false
  })
  schedule()
  new MutationObserver(schedule).observe(document.getElementById('app') || document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-page', 'data-studio', 'data-job', 'data-source', 'data-visible', 'data-active', 'data-parent', 'data-stage', 'data-receipt', 'data-project', 'data-actor', 'data-read-state', 'data-located', 'data-command', 'data-decision', 'data-report', 'data-layout', 'data-ready', 'data-project-id', 'data-archive-path', 'data-assignment', 'data-completed', 'data-stage-spotlight', 'aria-pressed'] })
  document.addEventListener('click', event => {
    const target = event.target.closest?.('[data-dock-job],.flow-job')
    if (target) launchRect = target.getBoundingClientRect()
    const external = event.target.closest?.('[data-open-external]')
    if (external && external.href) {
      if (typeof window.lepusa?.invoke === 'function') {
        event.preventDefault()
        window.lepusa.invoke('opener.openUrl', { url: external.href }).catch(() => {
          window.open(external.href, '_blank', 'noopener,noreferrer')
        })
      }
    }
  }, true)
  window.addEventListener('resize', schedule)
  document.addEventListener('keydown', event => {
    if (!event.defaultPrevented && event.key === 'Escape') {
      document.querySelector('.member-sheet .office-inspector-head button, .desktop-sheet-close')?.click()
    }
  })
  window.addEventListener('message', event => {
    const data = event?.data
    if (!data || typeof data.url !== 'string') return
    if (data.type === 'moonsuite:open-url' && /^http:\/\/127\.0\.0\.1:(4201|15721)\b/.test(data.url)) {
      if (typeof window.lepusa?.invoke === 'function') {
        window.lepusa.invoke('opener.openUrl', { url: data.url }).catch(() => {
          window.open(data.url, '_blank', 'noopener,noreferrer')
        })
      } else {
        window.open(data.url, '_blank', 'noopener,noreferrer')
      }
      return
    }
    if (data.type === 'moonsuite:navigate' && /^http:\/\/127\.0\.0\.1:4173\b/.test(data.url)) {
      window.location.assign(data.url)
    }
  })
  document.addEventListener('visibilitychange', schedule)
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', schedule)
}

if (typeof document !== 'undefined') installCompanyWorkspace()
