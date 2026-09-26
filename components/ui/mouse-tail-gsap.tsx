"use client"

// Ported from my-love/src/components/ui/MouseTailGSAP.tsx.
import * as React from "react"
import { gsap } from "gsap"
import { observeMouseTail, type MouseTailScope } from "./mouse-tail-events"
import "./mouse-tail.css"

export interface MouseTailGSAPProps {
  scope?: MouseTailScope
  color?: string
  /** Original ring and stroke diameter: 200px. */
  size?: number
  /** Original opacity per line; 50 overlapping lines create the soft trail. */
  opacity?: number
  paused?: boolean
  className?: string
  style?: React.CSSProperties
}

export function MouseTailGSAP({ scope = "viewport", color = "#ffffff", size = 200, opacity = 0.01, paused = false, className, style }: MouseTailGSAPProps) {
  const surfaceRef = React.useRef<HTMLDivElement>(null)
  const linesRef = React.useRef<SVGGElement>(null)
  const ringRef = React.useRef<HTMLDivElement>(null)
  const diameter = Number.isFinite(size) && size > 0 ? size : 200
  const alpha = Number.isFinite(opacity) ? Math.min(1, Math.max(0, opacity)) : 0.01

  React.useEffect(() => {
    const surface = surfaceRef.current!, group = linesRef.current!, ring = ringRef.current!
    if (paused) return
    const pointer = { x: -1500, y: -1500 }
    const positions: { x: number; y: number }[] = []
    const lines: SVGLineElement[] = []
    let timeline: gsap.core.Timeline
    let idleTimer: ReturnType<typeof setTimeout> | undefined
    let stopTimer: ReturnType<typeof setTimeout> | undefined
    let started = false
    // Keep the original 50 GSAP followers and 0.75 interpolation. Use local
    // position objects instead of global DOM queries or React pointer state.
    const context = gsap.context(() => {
      timeline = gsap.timeline({ paused: true })
      let leader = pointer
      for (let i = 0; i < 50; i++) {
        const previous = leader
        const position = { x: -1500, y: -1500 }
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line")
        line.setAttribute("stroke", "currentColor")
        line.setAttribute("stroke-width", String(diameter))
        line.setAttribute("stroke-linecap", "round")
        line.style.strokeOpacity = "0"
        line.style.transition = "stroke-opacity 0.1s ease-in-out"
        group.appendChild(line)
        positions.push(position); lines.push(line)
        timeline.to(position, {
          duration: 10000, x: "+=150", y: "+=10", repeat: -1, ease: "expo.inOut",
          modifiers: {
            x: () => position.x + (previous.x - position.x) * 0.75,
            y: () => position.y + (previous.y - position.y) * 0.75,
          },
          onUpdate: () => {
            line.setAttribute("x1", String(position.x)); line.setAttribute("y1", String(position.y))
            line.setAttribute("x2", String(previous.x)); line.setAttribute("y2", String(previous.y))
          },
        }, 0)
        leader = position
      }
    }, surface)

    function clearTimers() { clearTimeout(idleTimer); clearTimeout(stopTimer) }
    function leave() {
      clearTimers()
      timeline.pause()
      started = false
      ring.style.visibility = "hidden"
      group.style.visibility = "hidden"
      for (const line of lines) line.style.strokeOpacity = "0"
    }
    function move(x: number, y: number) {
      clearTimers()
      pointer.x = x; pointer.y = y
      if (!started) {
        // Start at the pointer, avoiding a line from the offscreen origin.
        for (let i = 0; i < positions.length; i++) {
          positions[i].x = x; positions[i].y = y
          lines[i].setAttribute("x1", String(x)); lines[i].setAttribute("y1", String(y))
          lines[i].setAttribute("x2", String(x)); lines[i].setAttribute("y2", String(y))
        }
        started = true
      }
      ring.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
      ring.style.visibility = "visible"
      group.style.visibility = "visible"
      for (const line of lines) line.style.strokeOpacity = String(alpha)
      timeline.play()
      idleTimer = setTimeout(() => {
        for (const line of lines) line.style.strokeOpacity = "0"
        stopTimer = setTimeout(() => timeline.pause(), 100)
      }, 100)
    }
    const dispose = observeMouseTail(surface, scope, move, leave)
    return () => { dispose(); context.revert(); group.replaceChildren() }
  }, [scope, diameter, alpha, paused])

  return <div ref={surfaceRef} data-slot="mouse-tail-gsap" aria-hidden="true" className={["mouse-tail", className].filter(Boolean).join(" ")} style={{ ...style, position: scope === "container" ? "absolute" : "fixed", zIndex: scope === "container" ? 1 : 99, color, pointerEvents: "none" }}>
    <svg className="mouse-tail__svg"><g ref={linesRef} /></svg>
    <div ref={ringRef} className="mouse-tail__ring" style={{ width: diameter, height: diameter, borderWidth: 2 }} />
  </div>
}
export default MouseTailGSAP
