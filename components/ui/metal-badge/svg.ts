/** SVG preflight for solid vector relief. Unsupported paint effects must be flattened by the author. */
export function parseMetalBadgeSvg(source: string) {
  if (source.length > 2_000_000) throw new Error("SVG must be smaller than 2 MB.")
  const xml = new DOMParser().parseFromString(source, "image/svg+xml")
  if (xml.querySelector("parsererror") || xml.documentElement.localName !== "svg") throw new Error("Enter a valid SVG document.")
  const root = xml.documentElement
  // SVGLoader supports color rules, but does not implement the CSS display cascade.
  for (const style of root.querySelectorAll("style")) {
    if (/(?:^|[;{\s])(?:display|visibility|opacity|clip-path|mask|filter)\s*:/i.test(style.textContent ?? "")) {
      throw new Error("Flatten CSS visibility and effects into SVG paths before conversion.")
    }
  }
  let coordinates = 0
  for (const node of [root, ...Array.from(root.querySelectorAll("*"))]) {
    const style = (node as SVGElement).style
    // Three.Color ignores alpha. Normalize invisible paint before the loader sees it.
    for (const paint of ["fill", "stroke"]) {
      if (isTransparentSvgPaint(node.getAttribute(paint))) node.setAttribute(paint, "none")
      if (isTransparentSvgPaint(style?.getPropertyValue(paint))) style.setProperty(paint, "none")
    }
    if (node.closest("defs") || isHiddenSvgNode(node)) continue
    if (["text", "image", "use", "foreignObject", "script"].includes(node.localName)) {
      throw new Error("Convert text, images and referenced symbols to filled SVG paths before conversion.")
    }
    for (const effect of ["clip-path", "mask", "filter", "marker-start", "marker-mid", "marker-end"]) {
      const value = style?.getPropertyValue(effect) || node.getAttribute(effect)
      if (value && value !== "none") throw new Error("Flatten SVG clipping, masks and effects into paths before conversion.")
    }
    coordinates += node.getAttribute("d")?.match(/[-+]?(?:\d*\.)?\d+(?:e[-+]?\d+)?/gi)?.length ?? 0
    if (coordinates > 50_000) throw new Error("SVG is too complex. Simplify the paths before conversion.")
  }
  return new XMLSerializer().serializeToString(root)
}

export function isTransparentSvgPaint(paint: string | number | null | undefined) {
  if (typeof paint !== "string" || !paint) return false
  const value = paint.trim().toLowerCase()
  if (value === "transparent") return true
  if (/^#[\da-f]{4}$/.test(value)) return value.endsWith("0")
  if (/^#[\da-f]{8}$/.test(value)) return value.endsWith("00")
  const functional = value.match(/^(?:rgb|hsl)a?\((.*)\)$/)
  if (!functional) return false
  const parts = functional[1].split(",")
  const alpha = functional[1].includes("/") ? functional[1].split("/").at(-1) : parts.length === 4 ? parts[3] : undefined
  return alpha !== undefined && Number.parseFloat(alpha) <= 0
}

export function isHiddenSvgNode(node: Element) {
  for (let current: Element | null = node; current; current = current.parentElement) {
    if (["defs", "clipPath", "mask", "symbol", "pattern", "linearGradient", "radialGradient"].includes(current.localName)) return true
    const style = (current as SVGElement).style
    if ((style?.display || current.getAttribute("display")) === "none") return true
    const opacity = style?.opacity || current.getAttribute("opacity")
    if (opacity !== null && opacity !== "" && Number(opacity) <= 0) return true
  }
  return false
}
