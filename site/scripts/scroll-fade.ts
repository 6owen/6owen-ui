/** For an embedded page the viewport, scrolling element and event target are distinct. */
export function bindScrollFade(
  viewport: HTMLElement,
  scroller: Element = viewport,
  eventTarget: Element | Document = scroller,
  content: Element[] = [...scroller.children],
) {
  const size = parseFloat(getComputedStyle(viewport).getPropertyValue('--scroll-fade-size')) || 24
  function update() {
    const maxY = scroller.scrollHeight - scroller.clientHeight
    const maxX = scroller.scrollWidth - scroller.clientWidth
    const { scrollLeft: x, scrollTop: y } = scroller
    const edges = { top: y, bottom: maxY - y, left: x, right: maxX - x }
    for (const [edge, distance] of Object.entries(edges)) {
      const fade = distance > 0 ? Math.min(distance, size) : 0
      viewport.style.setProperty(`--scroll-fade-${edge}`, fade + 'px')
    }
  }
  eventTarget.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  const observer = window.ResizeObserver ? new ResizeObserver(update) : null
  for (const element of new Set([viewport, scroller, ...content])) observer?.observe(element)
  update()
  return {
    update,
    destroy() {
      eventTarget.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer?.disconnect()
    },
  }
}
