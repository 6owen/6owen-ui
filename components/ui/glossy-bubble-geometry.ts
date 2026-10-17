// Ported from the reference site's public bubble renderer. See glossy-chat.SOURCES.md.
type Point = [number, number]
type Cubic = [Point, Point, Point, Point]
type CornerFrame = [Point, Point, Point]
const radians = (degrees: number) => degrees * Math.PI / 180
const tail = {
  start: [0.0038, 0] as Point,
  cubics: [
    [0, 0.0231, 0.0038, 0.0615, 0.0077, 0.0846],
    [0.0115, 0.1269, 0.0462, 0.1177, 0.0846, 0.1423],
    [0.1, 0.1485, 0.1038, 0.1931, 0.0592, 0.1762],
    [-0.0038, 0.1769, -0.1077, 0.1423, -0.1962, 0.0577],
    [-0.2154, 0.0346, -0.2308, -0.0038, -0.2923, 0],
  ],
}
export const bubbleTailHeight = 0.1931 * 40

function corner(width: number, height: number) {
  const limit = Math.max(0, Math.min(width, height) / 2)
  const smoothing = 0.6
  const radius = Math.min(20, limit)
  let padding = (1 + smoothing) * radius
  const angle = 90 * (1 - smoothing)
  const arc = Math.sin(radians(angle / 2)) * radius * Math.SQRT2
  const c = radius * Math.tan(radians((90 - angle) / 4)) * Math.cos(radians(45 * smoothing))
  const d = c * Math.tan(radians(45 * smoothing))
  let b = (padding - arc - c - d) / 3
  let a = 2 * b
  if (padding > limit) {
    const remaining = limit - d - arc - c
    b = Math.min(b, remaining - remaining / 6)
    a = remaining - b
    padding = limit
  }
  return { radius, padding, a, b, c, d, angle: radians(angle) }
}

function cornerCurves(shape: ReturnType<typeof corner>, [origin, forward, down]: CornerFrame): Cubic[] {
  const point = (x: number, y: number): Point => [origin[0] + forward[0] * x + down[0] * y, origin[1] + forward[1] * x + down[1] * y]
  const sum = shape.a + shape.b + shape.c
  const start = point(-shape.padding + sum, shape.d)
  const end = point(-shape.d, shape.padding - sum)
  const center = point(-shape.radius, shape.radius)
  const angle = Math.atan2(start[1] - center[1], start[0] - center[0])
  const finalAngle = angle + shape.angle
  const control = shape.radius * 4 / 3 * Math.tan(shape.angle / 4)
  return [
    [point(-shape.padding, 0), point(-shape.padding + shape.a, 0), point(-shape.padding + shape.a + shape.b, 0), start],
    [start, [start[0] - control * Math.sin(angle), start[1] + control * Math.cos(angle)], [end[0] + control * Math.sin(finalAngle), end[1] - control * Math.cos(finalAngle)], end],
    [end, point(0, shape.padding - shape.a - shape.b), point(0, shape.padding - shape.a), point(0, shape.padding)],
  ]
}

function at(curve: Cubic, t: number): Point {
  const u = 1 - t
  const weights = [u ** 3, 3 * u * u * t, 3 * u * t * t, t ** 3]
  return [0, 1].map(axis => weights.reduce((sum, weight, i) => sum + weight * curve[i][axis], 0)) as Point
}
function split(curve: Cubic, t: number): [Cubic, Cubic] {
  const mix = (a: Point, b: Point): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const a = mix(curve[0], curve[1]), b = mix(curve[1], curve[2]), c = mix(curve[2], curve[3])
  const d = mix(a, b), e = mix(b, c), center = mix(d, e)
  return [[curve[0], a, d, center], [center, e, c, curve[3]]]
}
function find(curve: Cubic, axis: number, value: number) {
  let low = 0, high = 1
  const increasing = at(curve, 1)[axis] >= at(curve, 0)[axis]
  for (let i = 0; i < 24; i++) {
    const middle = (low + high) / 2
    if ((at(curve, middle)[axis] < value) === increasing) low = middle
    else high = middle
  }
  return (low + high) / 2
}
function extend(point: Point, control: Point, distance: number): Point {
  const x = point[0] - control[0], y = point[1] - control[1]
  const length = Math.max(Math.hypot(x, y), 0.0001)
  return [point[0] + x / length * distance, point[1] + y / length * distance]
}

/** The same smoothed capsule, filleted tail and incoming reflection as the reference site. */
export function bubblePath(side: "incoming" | "outgoing", hasTail: boolean, width: number, height: number, offset = 9) {
  if (width <= 0 || height <= 0) return ""
  const shape = corner(width, height)
  const frames: CornerFrame[] = [
    [[width, 0], [1, 0], [0, 1]], [[width, height], [0, 1], [-1, 0]],
    [[0, height], [-1, 0], [0, -1]], [[0, 0], [0, -1], [1, 0]],
  ]
  const format = ([x, y]: Point) => `${+(offset + (side === "outgoing" ? x : width - x)).toFixed(3)} ${+(offset + y).toFixed(3)}`
  const parts = [`M${format([shape.padding, 0])}`]
  const curve = (c: Cubic) => parts.push(`C${format(c[1])} ${format(c[2])} ${format(c[3])}`)
  const line = (p: Point) => parts.push(`L${format(p)}`)
  const drawCorner = (index: number, trim = 1) => {
    const curves = cornerCurves(shape, frames[index])
    line(curves[0][0])
    if (shape.radius > 0) { curve(curves[0]); curve(curves[1]); curve(trim < 1 ? split(curves[2], trim)[0] : curves[2]) }
  }
  drawCorner(0)
  if (hasTail && shape.radius > 0) {
    const base = width - shape.padding
    const map = (x: number, y: number): Point => [base + x * 40, height + y * 40]
    const first = tail.cubics[0]
    const tailCurve: Cubic = [map(...tail.start), map(first[0], first[1]), map(first[2], first[3]), map(first[4], first[5])]
    const lastCorner = cornerCurves(shape, frames[1])[2]
    const fillet = Math.min(0.05 * 40, (lastCorner[0][0] - base) / 2, (tailCurve[3][1] - height) / 2)
    if (fillet > 0.001) {
      const t = find(lastCorner, 0, base + fillet)
      drawCorner(1, t)
      const before = split(lastCorner, t)[0]
      const after = split(tailCurve, find(tailCurve, 1, height + fillet))[1]
      parts.push(`C${format(extend(before[3], before[2], fillet * 0.5523))} ${format(extend(after[0], after[1], fillet * 0.5523))} ${format(after[0])}`)
      curve(after)
    } else { drawCorner(1); line(tailCurve[0]); curve(tailCurve) }
    for (const c of tail.cubics.slice(1)) parts.push(`C${format(map(c[0], c[1]))} ${format(map(c[2], c[3]))} ${format(map(c[4], c[5]))}`)
  } else drawCorner(1)
  drawCorner(2); drawCorner(3)
  return `${parts.join(" ")} Z`
}

/** Keeps the original broad bottom highlight flat in long bubbles. */
export function bubblePlateau(width: number, height: number) {
  const p = corner(Number.MAX_VALUE, height).padding
  const tailInset = 0.2923 * 40
  const minWidth = Math.max(Math.min(height, 64), 2 * p + tailInset)
  const end = p + tailInset + 2
  return Math.max(0, (width - Math.ceil(Math.max(minWidth, 2 * (end + 1.2) + 2))) / 2)
}
