import type { ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'

/** Each standalone template owns its document, including styles, focus and scrolling. */
export function renderDocument(page: ReactNode) {
  const root = createRoot(document.getElementById('root')!)
  if (location.hash) {
    // Resolve direct links after mounting the destination anchors.
    flushSync(() => root.render(page))
    document.getElementById(location.hash.slice(1))?.scrollIntoView()
  } else {
    root.render(page)
  }
  window.addEventListener('pagehide', event => {
    if (!event.persisted) root.unmount()
  })
}
