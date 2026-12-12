import type { ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import { PreviewSelectPortalContext } from './preview-select-context'
import demoStyles from './demo.css'
import selectStyles from '../ui/select.css'

export type PreviewEntry = { Preview: ComponentType<{ compact?: boolean }>; css: string }

const fontFaces = /@font-face\s*\{[^}]+\}/g
const portalBase = ':host{font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}*,::before,::after{box-sizing:border-box}'

function registerStyles(id: string, css: string, pattern: RegExp) {
  if (document.getElementById(id)) return
  const rules = css.match(pattern)
  if (!rules) return
  const style = document.createElement('style')
  style.id = id
  style.textContent = rules.join('\n')
  document.head.append(style)
}

// Initialize Tailwind custom properties inside each shadow tree.
function propertyDefaults(css: string) {
  const values = [...css.matchAll(/@property\s+(--[\w-]+)\s*\{([^}]+)\}/g)].flatMap(([, name, body]) => {
    const initial = body.match(/initial-value:([^;}]+)/)?.[1]
    if (!initial) return []
    const value = initial === '0' && body.includes('syntax:"<length>"') ? '0px' : initial
    return [`${name}:${value}`]
  })
  return `@layer properties{*,::before,::after{${values.join(';')}}}`
}

function stopControlClick(event: Event) {
  const controls = 'button, input, textarea, select, label, a, .postly-shelf, [role="option"], [role="listbox"]'
  if (event.composedPath().some(node => node instanceof Element && node.matches(controls))) event.stopPropagation()
}

function surface(host: HTMLElement, css: string) {
  const shadow = host.shadowRoot ?? host.attachShadow({ mode: 'open' })
  const style = document.createElement('style')
  const container = document.createElement('div')
  style.textContent = css
  shadow.replaceChildren(style, container)
  shadow.addEventListener('click', stopControlClick)
  return container
}

export function createPreviewRoot(host: HTMLElement, { Preview, css }: PreviewEntry) {
  const id = host.dataset.componentPreview!
  registerStyles(`component-fonts-${id}`, css, fontFaces)
  if (id === 'tonal-workspace-template' || id === 'scroll-fade-header') {
    registerStyles('tonal-scroll-properties', css, /@property\s+--scroll-fade[\s\S]*?\}/g)
  }

  const defaults = propertyDefaults(css)
  host.replaceChildren()
  const mount = surface(host, css + defaults + demoStyles + selectStyles)
  // Popups need their own unclipped shadow tree outside the card.
  const portalHost = document.createElement('div')
  portalHost.dataset.previewPortal = id
  portalHost.style.display = 'contents'
  document.body.append(portalHost)
  const overlay = id === 'tonal-workspace-template' || id === 'zoom-gallery' ? css.replace(fontFaces, '') + defaults : ''
  const portal = surface(portalHost, portalBase + selectStyles + overlay)
  function syncTheme() {
    const dark = document.documentElement.dataset.theme === 'dark'
    mount.classList.toggle('dark', dark)
    portal.classList.toggle('dark', dark)
  }
  syncTheme()
  const root = createRoot(mount)
  root.render(
    <PreviewSelectPortalContext value={portal}>
      <Preview compact={host.hasAttribute('data-compact')} />
    </PreviewSelectPortalContext>,
  )
  return {
    syncTheme,
    destroy() {
      root.unmount()
      host.shadowRoot!.removeEventListener('click', stopControlClick)
      portalHost.remove()
      host.shadowRoot!.replaceChildren()
    },
  }
}
