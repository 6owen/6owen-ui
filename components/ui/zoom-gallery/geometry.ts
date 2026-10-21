/** Fit the full-resolution image inside the viewport without enlarging it past its intrinsic size. */
export function zoomTarget(width: number, height: number, viewportWidth: number, viewportHeight: number, detailSpace = 0) {
  const scale = Math.min(1, Math.max(1, viewportWidth - 64) / width, Math.max(1, viewportHeight - 64 - detailSpace) / height)
  const w = Math.max(1, Math.round(width * scale)), h = Math.max(1, Math.round(height * scale))
  return { left: Math.round((viewportWidth - w) / 2), top: Math.round((viewportHeight - detailSpace - h) / 2), width: w, height: h }
}

export function originTransform(rect: Pick<DOMRect, "left" | "top" | "width" | "height">, target: ReturnType<typeof zoomTarget>) {
  const x = rect.left + rect.width / 2 - (target.left + target.width / 2)
  const y = rect.top + rect.height / 2 - (target.top + target.height / 2)
  return `translate(${x}px, ${y}px) scale(${rect.width / target.width})`
}

/** Isolate the dialog through both ordinary DOM and Shadow DOM ancestry. */
export function isolateLightbox(overlay: HTMLElement) {
  const previous = new Map<HTMLElement, boolean>()
  let current: Node = overlay
  while (current !== document.body) {
    const parent = current.parentNode
    if (!parent) break
    if (parent instanceof Element || parent instanceof ShadowRoot) {
      for (const sibling of parent.children) {
        if (sibling !== current && sibling instanceof HTMLElement) {
          previous.set(sibling, sibling.inert)
          sibling.inert = true
        }
      }
    }
    current = parent instanceof ShadowRoot ? parent.host : parent
  }
  return () => previous.forEach((inert, element) => { element.inert = inert })
}
