export type MouseTailScope = "viewport" | "container"

/** Shared pointer lifecycle; each instance only observes its own surface. */
export function observeMouseTail(
  surface: HTMLDivElement,
  scope: MouseTailScope,
  move: (x: number, y: number) => void,
  leave: () => void,
) {
  const target = scope === "container" ? surface.parentElement : window
  if (!target) return () => {}
  const media = window.matchMedia("(prefers-reduced-motion: reduce)")
  let visible = true
  let disposed = false
  function onMove(event: Event) {
    const pointer = event as PointerEvent
    if (disposed || document.hidden || media.matches || !visible || pointer.pointerType === "touch") return
    const rect = surface.getBoundingClientRect()
    const x = pointer.clientX - rect.left
    const y = pointer.clientY - rect.top
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) return leave()
    // Convert client pixels to the SVG's local pixels, including scaled parents.
    move(x * (surface.clientWidth || rect.width) / (rect.width || 1), y * (surface.clientHeight || rect.height) / (rect.height || 1))
  }
  function onAvailabilityChange() {
    if (document.hidden || media.matches || !visible) leave()
  }
  function onPointerOut(event: Event) {
    if (!(event as PointerEvent).relatedTarget) leave()
  }
  const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(entries => {
    if (disposed) return
    visible = entries[0]?.isIntersecting ?? true
    onAvailabilityChange()
  })
  observer?.observe(surface)
  target.addEventListener("pointermove", onMove, { passive: true })
  target.addEventListener("pointerleave", leave)
  window.addEventListener("pointerout", onPointerOut)
  window.addEventListener("blur", leave)
  document.addEventListener("visibilitychange", onAvailabilityChange)
  media.addEventListener("change", onAvailabilityChange)
  return () => {
    disposed = true
    observer?.disconnect()
    target.removeEventListener("pointermove", onMove)
    target.removeEventListener("pointerleave", leave)
    window.removeEventListener("pointerout", onPointerOut)
    window.removeEventListener("blur", leave)
    document.removeEventListener("visibilitychange", onAvailabilityChange)
    media.removeEventListener("change", onAvailabilityChange)
    leave()
  }
}
