import { bindScrollFade } from '../scripts/scroll-fade'
import { bindTabs, positionIndicators } from '../scripts/tabs'
import { initTheme } from '../scripts/theme'

initTheme()
const toast = document.querySelector<HTMLElement>('[role="status"]')!
const scrollAreas = [...document.querySelectorAll<HTMLElement>('.design-sidebar, .design-list, .style-details, .source-scroll, .file-tabs')]
  .map(area => bindScrollFade(area))
function refreshScrollFades() { for (const area of scrollAreas) area.update() }

let toastTimer: number
function announce(message: string) {
  toast.textContent = message
  toast.hidden = false
  clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => { toast.hidden = true }, 3000)
}

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    announce('Copied to clipboard')
  } catch {
    // Preserve a selectable copy surface when clipboard permissions are unavailable.
    const source = document.querySelector('.source-panel:not([hidden])')
    if (source && source.textContent === text) {
      const range = document.createRange()
      range.selectNodeContents(source)
      const selection = window.getSelection()!
      selection.removeAllRanges()
      selection.addRange(range)
      announce('Clipboard unavailable. The file is selected. Press Copy.')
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
  copy(JSON.parse(document.getElementById('agent-context')!.textContent))
})

bindTabs('.view-tabs', refreshScrollFades)
bindTabs('.file-tabs', (tab, panel) => {
  const file = tab.dataset.file!
  document.querySelector<HTMLAnchorElement>('#download-active')!.href = file
  document.getElementById('active-filename')!.textContent = file.split('/').at(-1)!
  const count = panel.textContent.split('\n').length
  document.querySelector('.line-numbers')!.textContent = Array.from({ length: count }, (_, index) => index + 1).join('\n')
  document.getElementById('line-count')!.textContent = String(count)
  const scroll = document.querySelector('.source-scroll')!
  scroll.scrollTop = scroll.scrollLeft = 0
  refreshScrollFades()
})
document.getElementById('copy-active')!.addEventListener('click', () => {
  copy(document.querySelector<HTMLElement>('.source-panel:not([hidden])')!.textContent)
})

const frame = document.querySelector<HTMLIFrameElement>('#example-frame')!
const screen = document.querySelector<HTMLElement>('.example-screen')!
let previewTheme = 'light'
let previewDocument: Document | undefined
let previewScroll: ReturnType<typeof bindScrollFade> | undefined
function updateExampleTheme() {
  const doc = frame.contentDocument
  if (doc?.documentElement) {
    doc.documentElement.style.colorScheme = previewTheme
    screen.style.backgroundColor = getComputedStyle(doc.documentElement).backgroundColor
    if (doc !== previewDocument && doc.scrollingElement) {
      previewScroll?.destroy()
      previewDocument = doc
      const style = doc.createElement('style')
      style.textContent = 'html{scrollbar-width:none;-ms-overflow-style:none}html::-webkit-scrollbar{display:none;width:0;height:0}'
      doc.head.append(style)
      previewScroll = bindScrollFade(screen, doc.scrollingElement, doc, doc.body ? [doc.body] : [])
    }
    previewScroll?.update()
  }
}
frame.addEventListener('load', updateExampleTheme)
document.getElementById('reload-preview')?.addEventListener('click', () => { frame.src = frame.src })
updateExampleTheme()
function bindOptions(selector: string, apply: (button: HTMLButtonElement) => void) {
  const options = document.querySelectorAll<HTMLButtonElement>(selector)
  for (const button of options) button.addEventListener('click', () => {
    apply(button)
    for (const option of options) option.setAttribute('aria-pressed', String(option === button))
    positionIndicators()
  })
}

bindOptions('[data-example-theme]', button => {
  previewTheme = button.dataset.exampleTheme!
  updateExampleTheme()
})
bindOptions('button[data-width]', button => {
  document.querySelector<HTMLElement>('.example-stage')!.dataset.width = button.dataset.width
  previewScroll?.update()
})
