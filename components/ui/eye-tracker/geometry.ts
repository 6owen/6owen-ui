// Adapted from Bencho's MIT-licensed Watcher. See LICENSE.md and SOURCES.md.
export const SHAPES = {
  Ball: "M50 0 A50 50 0 1 1 49.99 0 Z",
  Circle: "M50 7 A43 43 0 1 1 49.99 7 Z",
  Cube: "M30 6 H70 A24 24 0 0 1 94 30 V70 A24 24 0 0 1 70 94 H30 A24 24 0 0 1 6 70 V30 A24 24 0 0 1 30 6 Z",
  Pill: "M34 17 H66 A33 33 0 0 1 66 83 H34 A33 33 0 0 1 34 17 Z",
  Hexagon: "M59.53 8.50 L81.18 21.00 Q90.70 26.50 90.70 37.50 L90.70 62.50 Q90.70 73.50 81.18 79.00 L59.53 91.50 Q50.00 97.00 40.47 91.50 L18.82 79.00 Q9.30 73.50 9.30 62.50 L9.30 37.50 Q9.30 26.50 18.82 21.00 L40.47 8.50 Q50.00 3.00 59.53 8.50 Z",
  "Hex flat": "M91.50 59.53 L79.00 81.18 Q73.50 90.70 62.50 90.70 L37.50 90.70 Q26.50 90.70 21.00 81.18 L8.50 59.53 Q3.00 50.00 8.50 40.47 L21.00 18.82 Q26.50 9.30 37.50 9.30 L62.50 9.30 Q73.50 9.30 79.00 18.82 L91.50 40.47 Q97.00 50.00 91.50 59.53 Z",
} as const

export type EyeTrackerShape = keyof typeof SHAPES
const RAYS = 120
const cache = new Map<EyeTrackerShape, readonly number[]>()

/** Sample each outline radially so unrelated SVG path commands can morph. */
export function measureShape(shape: EyeTrackerShape): readonly number[] | null {
  const cached = cache.get(shape)
  if (cached) return cached
  if (typeof document === "undefined" || !document.body) return null
  const namespace = "http://www.w3.org/2000/svg"
  const svg = document.createElementNS(namespace, "svg")
  const path = document.createElementNS(namespace, "path")
  if (typeof svg.createSVGPoint !== "function" || typeof path.isPointInFill !== "function") return null
  svg.setAttribute("viewBox", "0 0 100 100")
  svg.setAttribute("aria-hidden", "true")
  svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none"
  path.setAttribute("d", SHAPES[shape])
  svg.appendChild(path)
  try {
    document.body.appendChild(svg)
    const point = svg.createSVGPoint()
    const radii: number[] = []
    for (let index = 0; index < RAYS; index++) {
      const angle = index / RAYS * Math.PI * 2 - Math.PI / 2
      let low = 0, high = 60
      for (let iteration = 0; iteration < 16; iteration++) {
        const middle = (low + high) / 2
        point.x = 50 + Math.cos(angle) * middle
        point.y = 50 + Math.sin(angle) * middle
        if (path.isPointInFill(point)) low = middle
        else high = middle
      }
      radii.push(low)
    }
    if (radii.some(radius => !Number.isFinite(radius) || radius < 1)) return null
    cache.set(shape, radii)
    return radii
  } catch {
    return null
  } finally {
    svg.remove()
  }
}

export function shapeOutline(radii: readonly number[]) {
  return radii.map((radius, index) => {
    const angle = index / radii.length * Math.PI * 2 - Math.PI / 2
    return `${index ? "L" : "M"}${(50 + Math.cos(angle) * radius).toFixed(2)} ${(50 + Math.sin(angle) * radius).toFixed(2)}`
  }).join("") + "Z"
}
