const host = document.querySelector<HTMLElement>("[data-site-footer]")
if (host) {
  let disposed = false, started = false
  let cleanup: (() => void) | undefined
  async function start() {
    if (started || disposed) return
    started = true
    try {
      const { hydrateSiteFooter } = await import("./footer-client")
      if (!disposed) cleanup = hydrateSiteFooter(host!)
    } catch {
      // The server-rendered navigation remains available if the interactive bundle cannot load.
      started = false
    }
  }
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); void start() }
  }, { rootMargin: "240px" })
  observer.observe(host)
  function dispose(event: PageTransitionEvent) {
    if (event.persisted) return
    disposed = true; observer.disconnect(); cleanup?.()
    window.removeEventListener("pagehide", dispose)
  }
  window.addEventListener("pagehide", dispose)
}
