const toast = document.querySelector('[role="status"]')
const scrollAreas = []
function bindScrollFade(viewport, scroller = viewport, eventTarget = scroller, content = [...scroller.children]) {
  const size = parseFloat(getComputedStyle(viewport).getPropertyValue('--scroll-fade-size')) || 24
  function update() {
    const maxY = Math.max(scroller.scrollHeight - scroller.clientHeight, 0)
    const maxX = Math.max(scroller.scrollWidth - scroller.clientWidth, 0)
    const y = Math.max(0, Math.min(scroller.scrollTop, maxY))
    const x = Math.max(0, Math.min(scroller.scrollLeft, maxX))
    for (const [edge, distance] of Object.entries({ top: maxY > 1 ? y : 0, bottom: maxY > 1 ? maxY - y : 0, left: maxX > 1 ? x : 0, right: maxX > 1 ? maxX - x : 0 })) {
      viewport.style.setProperty(`--scroll-fade-${edge}`, `${Math.min(distance, size)}px`)
    }
  }
  eventTarget.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  const observer = window.ResizeObserver ? new ResizeObserver(update) : null
  for (const element of new Set([viewport, scroller, ...content])) observer?.observe(element)
  update()
  return { update, destroy() { eventTarget.removeEventListener('scroll', update); window.removeEventListener('resize', update); observer?.disconnect() } }
}
for (const area of document.querySelectorAll('.design-sidebar, .design-list, .style-details, .source-scroll, .file-tabs')) scrollAreas.push(bindScrollFade(area))
function refreshScrollFades() { for (const area of scrollAreas) area.update() }

let toastTimer
function announce(message) {
  toast.textContent = message
  toast.hidden = false
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.hidden = true }, 3000)
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text)
    announce('Copied to clipboard')
  } catch {
    // Preserve a selectable copy surface when clipboard permissions are unavailable.
    const source = document.querySelector('.source-panel:not([hidden])')
    if (source && source.textContent === text) {
      const range = document.createRange()
      range.selectNodeContents(source)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      announce('Clipboard unavailable. The file is selected; press Copy.')
    } else {
      const download = document.createElement('a')
      const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }))
      download.href = url
      download.download = 'style-prompt.md'
      download.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      announce('Clipboard unavailable. Prompt downloaded instead.')
    }
  }
}

document.querySelector('[data-copy="agent-context"]')?.addEventListener('click', () => {
  copy(JSON.parse(document.getElementById('agent-context').textContent))
})

function updateTabIndicators() {
  for (const group of document.querySelectorAll('.proto-modal-tabs')) {
    const indicator = group.querySelector('.proto-modal-tabs-indicator')
    const active = group.querySelector('button[aria-selected="true"], button[aria-pressed="true"]')
    if (indicator && active) Object.assign(indicator.style, { width: `${active.offsetWidth}px`, transform: `translateX(${active.offsetLeft}px)` })
  }
}
window.addEventListener('resize', updateTabIndicators)
document.fonts?.ready.then(updateTabIndicators)

function bindTabs(selector, onSelect) {
  const tabs = [...document.querySelectorAll(`${selector} [role="tab"]`)]
  function select(tab) {
    for (const candidate of tabs) {
      const selected = candidate === tab
      candidate.setAttribute('aria-selected', String(selected))
      candidate.tabIndex = selected ? 0 : -1
      document.getElementById(candidate.getAttribute('aria-controls')).hidden = !selected
    }
    onSelect(tab)
    updateTabIndicators()
  }
  for (const tab of tabs) {
    tab.addEventListener('click', () => select(tab))
    tab.addEventListener('keydown', event => {
      let index = tabs.indexOf(tab)
      if (event.key === 'ArrowRight') index = (index + 1) % tabs.length
      else if (event.key === 'ArrowLeft') index = (index - 1 + tabs.length) % tabs.length
      else if (event.key === 'Home') index = 0
      else if (event.key === 'End') index = tabs.length - 1
      else return
      event.preventDefault()
      select(tabs[index])
      tabs[index].focus()
    })
  }
  select(tabs.find(tab => tab.getAttribute('aria-selected') === 'true'))
}
bindTabs('.view-tabs', () => {
  refreshScrollFades()
})
bindTabs('.file-tabs', tab => {
  document.getElementById('download-active').href = tab.dataset.file
  document.getElementById('active-filename').textContent = tab.dataset.file.split('/').pop()
  const count = document.getElementById(tab.getAttribute('aria-controls')).textContent.split('\n').length
  document.querySelector('.line-numbers').textContent = Array.from({ length: count }, (_, index) => index + 1).join('\n')
  document.getElementById('line-count').textContent = count
  const scroll = document.querySelector('.source-scroll')
  scroll.scrollTop = 0
  scroll.scrollLeft = 0
  refreshScrollFades()
})
document.getElementById('copy-active')?.addEventListener('click', () => {
  copy(document.querySelector('.source-panel:not([hidden])').textContent)
})

const frame = document.getElementById('example-frame')
const themeButtons = [...document.querySelectorAll('[data-example-theme]')]
let previewTheme = 'light'
let previewDocument
let previewScroll
function updateExampleTheme() {
  const doc = frame?.contentDocument
  if (doc?.documentElement) {
    doc.documentElement.style.colorScheme = previewTheme
    document.querySelector('.example-screen').style.backgroundColor = getComputedStyle(doc.documentElement).backgroundColor
    if (doc !== previewDocument && doc.scrollingElement) {
      previewScroll?.destroy()
      previewDocument = doc
      const style = doc.createElement('style')
      style.textContent = 'html{scrollbar-width:none;-ms-overflow-style:none}html::-webkit-scrollbar{display:none;width:0;height:0}'
      doc.head.append(style)
      previewScroll = bindScrollFade(document.querySelector('.example-screen'), doc.scrollingElement, doc, doc.body ? [doc.body] : [])
    }
    previewScroll?.update()
  }
}
frame?.addEventListener('load', updateExampleTheme)
document.getElementById('reload-preview')?.addEventListener('click', () => { frame.src = frame.src })
updateExampleTheme()
for (const button of themeButtons) {
  button.addEventListener('click', () => {
    previewTheme = button.dataset.exampleTheme
    for (const candidate of themeButtons) candidate.setAttribute('aria-pressed', String(candidate === button))
    updateTabIndicators()
    updateExampleTheme()
  })
}
for (const button of document.querySelectorAll('button[data-width]')) {
  button.addEventListener('click', () => {
    document.querySelector('.example-stage').dataset.width = button.dataset.width
    previewScroll?.update()
    for (const candidate of document.querySelectorAll('button[data-width]')) candidate.setAttribute('aria-pressed', String(candidate === button))
    updateTabIndicators()
  })
}

const themeToggle = document.querySelector('.theme-toggle')
themeToggle?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = next
  themeToggle.setAttribute('aria-label', `Switch to ${next === 'dark' ? 'light' : 'dark'} theme`)
  try { localStorage.setItem('6owen-ui:theme', next) } catch {}
})
const systemTheme = matchMedia('(prefers-color-scheme: dark)')
systemTheme.addEventListener('change', event => {
  let preference
  try { preference = localStorage.getItem('6owen-ui:theme') } catch {}
  if (!preference) document.documentElement.dataset.theme = event.matches ? 'dark' : 'light'
})
