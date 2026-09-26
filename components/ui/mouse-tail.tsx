"use client"

// React port of arvin/src/components/normal/MouseTailBackground.vue.
// Source project notice: ./mouse-tail.LICENSE.txt
import * as React from "react"
import { getStroke } from "perfect-freehand"
import { observeMouseTail, type MouseTailScope } from "./mouse-tail-events"
import "./mouse-tail.css"

export interface MouseTailProps {
  scope?: MouseTailScope
  color?: string
  /** Original freehand stroke width: 18px. */
  size?: number
  opacity?: number
  /** Space toggles visibility, as in the original Vue component. */
  toggleOnSpace?: boolean
  paused?: boolean
  className?: string
  style?: React.CSSProperties
}

function getSvgPathFromStroke(stroke: number[][]) {
  if (!stroke.length) return ""
  const d: (string | number)[] = ["M", ...stroke[0], "Q"]
  stroke.forEach(([x0, y0], i) => {
    const [x1, y1] = stroke[(i + 1) % stroke.length]
    d.push(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2)
  })
  return [...d, "Z"].join(" ")
}

export function MouseTail({ scope = "viewport", color = "currentColor", size = 18, opacity = 0.1, toggleOnSpace = true, paused = false, className, style }: MouseTailProps) {
  const surfaceRef = React.useRef<HTMLDivElement>(null)
  const pathRef = React.useRef<SVGPathElement>(null)
  const [shown, setShown] = React.useState(true)
  const width = Number.isFinite(size) && size > 0 ? size : 18
  const alpha = Number.isFinite(opacity) ? Math.min(1, Math.max(0, opacity)) : 0.1

  React.useEffect(() => {
    const surface = surfaceRef.current!, path = pathRef.current!
    if (paused) return
    const points: number[][] = []
    let frame = 0, timestamp = 0
    let inside = false
    function updatePath() {
      path.setAttribute("d", getSvgPathFromStroke(getStroke(points, { size: width, start: { taper: true } })))
    }
    function draw(now: number) {
      frame = 0
      if (now - timestamp > 32) {
        if (points.length > 1) {
          // Preserve the source's 32ms cadence, 10% decay and tapered stroke.
          points.splice(0, Math.ceil(points.length * 0.1))
          updatePath()
        }
        timestamp = now
      }
      if (points.length > 1) frame = requestAnimationFrame(draw)
    }
    function move(x: number, y: number) {
      inside = true
      points.push([x, y, 0.5])
      if (points.length > 256) points.splice(0, points.length - 256)
      // Vue's deep watch redraws whenever points change, including pointer moves.
      updatePath()
      if (!frame) frame = requestAnimationFrame(draw)
    }
    function leave() {
      inside = false
      cancelAnimationFrame(frame); frame = 0
      points.length = 0; timestamp = 0
      path.setAttribute("d", "")
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== " " || event.repeat || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
      if (scope === "container" && !inside) return
      // Preserve typing and native controls, including controls in a shadow root.
      if (event.composedPath().some(target => target instanceof Element && target.matches('input, textarea, select, button, a[href], [contenteditable]:not([contenteditable="false"]), [role="textbox"], [role="slider"], [role="button"]'))) return
      event.preventDefault()
      setShown(value => !value)
    }
    const dispose = observeMouseTail(surface, scope, move, leave)
    if (toggleOnSpace) document.addEventListener("keydown", onKeyDown)
    return () => { dispose(); document.removeEventListener("keydown", onKeyDown) }
  }, [scope, width, paused, toggleOnSpace])

  return <div ref={surfaceRef} data-slot="mouse-tail" aria-hidden="true" className={["mouse-tail", className].filter(Boolean).join(" ")} style={{ ...style, position: scope === "container" ? "absolute" : "fixed", zIndex: scope === "container" ? 1 : 999, color, pointerEvents: "none" }}>
    <svg className="mouse-tail__svg" style={{ display: shown ? undefined : "none" }}><path ref={pathRef} fill="currentColor" stroke="currentColor" opacity={alpha} /></svg>
  </div>
}
export default MouseTail
