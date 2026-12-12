import { flushSync } from 'react-dom'
import { createPreviewRoot, type PreviewEntry } from './preview-root'

export type { PreviewEntry }
type PreviewSource = PreviewEntry | (() => Promise<PreviewEntry>)
type Slot = { id: string; root?: ReturnType<typeof createPreviewRoot> }

function showStatus(host: HTMLElement, state: 'loading' | 'error') {
  host.dataset.previewState = state
  host.setAttribute('aria-busy', String(state === 'loading'))
  const message = document.createElement('div')
  message.setAttribute('role', 'status')
  message.style.cssText = 'padding:32px;text-align:center;font:13px/1.5 system-ui;color:inherit;opacity:.65'
  message.textContent = state === 'loading' ? 'Loading preview…' : 'Preview could not load. Reload to retry.'
  const target = host.shadowRoot ?? host
  target.replaceChildren(message)
}

/** Keep only the selected detail preview or visible homepage cards alive. */
export function mountPreviews(entries: Record<string, PreviewSource>) {
  const detail = document.getElementById('detail-stage')
  const grid = document.getElementById('components') ?? document.body
  const active = new Map<HTMLElement, Slot>()
  const visible = new Set<HTMLElement>()
  const loaded = new Map<string, Promise<PreviewEntry>>()
  const selector = '[data-component-preview]'
  let disposed = false
  let scheduled = 0

  function wanted(host: HTMLElement) {
    if (!host.isConnected || host.closest('[hidden]')) return false
    return detail ? detail.contains(host) && !detail.closest('.is-doc') : visible.has(host)
  }

  function load(id: string) {
    const cached = loaded.get(id)
    if (cached) return cached
    const entry = entries[id]
    const promise = Promise.resolve().then(() => typeof entry === 'function' ? entry() : entry)
    loaded.set(id, promise)
    void promise.catch(() => loaded.delete(id))
    return promise
  }

  function release(host: HTMLElement, slot: Slot) {
    active.delete(host)
    if (slot.root) slot.root.destroy()
    else (host.shadowRoot ?? host).replaceChildren()
    delete host.dataset.previewState
    host.inert = false
    host.removeAttribute('aria-busy')
  }

  async function start(host: HTMLElement, id: string) {
    // Slot identity prevents a stale import from mounting even if the same card reappears.
    const slot: Slot = { id, root: active.get(host)?.root }
    active.set(host, slot)
    // Leave the last frame in place while fetching the next module.
    if (slot.root) {
      host.dataset.previewState = 'loading'
      host.inert = true
      host.setAttribute('aria-busy', 'true')
    } else showStatus(host, 'loading')
    const current = () => active.get(host) === slot && host.dataset.componentPreview === id && wanted(host)
    try {
      const entry = await load(id)
      if (!current()) return
      host.inert = false
      if (slot.root) {
        slot.root.destroy()
        slot.root = undefined
        // Commit the replacement before the browser can paint an empty stage.
        flushSync(() => { slot.root = createPreviewRoot(host, entry) })
      } else slot.root = createPreviewRoot(host, entry)
      host.dataset.previewState = 'ready'
      host.setAttribute('aria-busy', 'false')
    } catch {
      // Keep the slot until the card leaves to avoid a retry loop on DOM mutations.
      if (!current()) return
      slot.root?.destroy()
      slot.root = undefined
      host.inert = false
      showStatus(host, 'error')
    }
  }

  function sync() {
    scheduled = 0
    for (const [host, slot] of active) if (!wanted(host)) release(host, slot)
    const candidates = detail ? detail.querySelectorAll<HTMLElement>(selector) : visible
    for (const host of candidates) {
      const id = host.dataset.componentPreview
      if (id && Object.hasOwn(entries, id) && active.get(host)?.id !== id && wanted(host)) void start(host, id)
    }
  }
  function schedule() {
    if (!disposed && !scheduled) scheduled = requestAnimationFrame(sync)
  }

  const intersection = !detail && typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(records => {
    for (const record of records) {
      const host = record.target as HTMLElement
      if (record.isIntersecting) visible.add(host)
      else visible.delete(host)
    }
    schedule()
  }, { rootMargin: '120px' }) : null
  if (!detail) {
    for (const host of grid.querySelectorAll<HTMLElement>(selector)) {
      if (intersection) intersection.observe(host)
      else visible.add(host)
    }
  }
  const layout = new MutationObserver(detail ? sync : schedule)
  layout.observe(detail ?? grid, { childList: true, subtree: true, attributeFilter: ['hidden', 'data-component-preview'] })
  const main = detail?.closest('.docs-main')
  if (main) layout.observe(main, { attributeFilter: ['class'] })
  const theme = new MutationObserver(() => active.forEach(slot => slot.root?.syncTheme()))
  theme.observe(document.documentElement, { attributeFilter: ['data-theme'] })

  function cleanup() {
    disposed = true
    cancelAnimationFrame(scheduled)
    layout.disconnect()
    theme.disconnect()
    intersection?.disconnect()
    for (const [host, slot] of active) release(host, slot)
    visible.clear()
    loaded.clear()
    window.removeEventListener('pagehide', pagehide)
  }
  function pagehide(event: PageTransitionEvent) {
    if (!event.persisted) cleanup()
  }
  window.addEventListener('pagehide', pagehide)
  sync()
  return cleanup
}
