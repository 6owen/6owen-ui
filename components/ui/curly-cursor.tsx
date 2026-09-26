"use client"

import { useEffect, useRef, type CSSProperties } from "react"
import "./curly-cursor.css"

// Original: pinky-pig / QWoqWXg, fork of Ksenia Kondrashova / rNoBgbV.
// MIT; see curly-cursor.LICENSE.txt. Original spring physics and tapered path retained.
export interface CurlyCursorProps {
  /** A viewport overlay, or an overlay inside a positioned parent. */
  scope?: "viewport" | "container"
  color?: string
  pointsNumber?: number
  widthFactor?: number
  spring?: number
  friction?: number
  intro?: boolean
  paused?: boolean
  className?: string
  style?: CSSProperties
}

const bounded = (value: number, fallback: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback

export function CurlyCursor({ scope = "viewport", color = "#000000", pointsNumber = 40,
  widthFactor = .3, spring = .4, friction = .5, intro = true, paused = false,
  className = "", style }: CurlyCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    const parent = canvas.parentElement
    if (!ctx || !parent) return
    const target = scope === "viewport" ? window : parent
    const count = Math.round(bounded(pointsNumber, 40, 3, 160))
    const tension = bounded(spring, .4, .01, 1)
    const damping = bounded(friction, .5, .01, .95)
    const weight = bounded(widthFactor, .3, .01, 3)
    let width = 0, height = 0, moved = false, visible = true, disposed = false
    let frame = 0, lastTime = 0, elapsed = 0
    const pointer = { x: 0, y: 0 }
    const trail = Array.from({ length: count }, () => ({ x: 0, y: 0, dx: 0, dy: 0 }))
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const resetTrail = () => trail.forEach(point => Object.assign(point, { x: pointer.x, y: pointer.y, dx: 0, dy: 0 }))
    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      width = bounds.width; height = bounds.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      pointer.x = width / 2; pointer.y = height / 2
      resetTrail()
    }
    const move = (event: Event) => {
      const e = event as PointerEvent
      const bounds = canvas.getBoundingClientRect()
      pointer.x = e.clientX - bounds.left; pointer.y = e.clientY - bounds.top
      if (!moved) resetTrail()
      moved = true
    }
    const draw = (time: number) => {
      frame = requestAnimationFrame(draw)
      // Preserve the reference's 60Hz physics on high-refresh-rate displays.
      if (time - lastTime < 1000 / 60) return
      elapsed += Math.min(time - lastTime, 1000 / 60)
      lastTime = time - ((time - lastTime) % (1000 / 60))
      if (!moved && intro) {
        pointer.x = (.5 + .3 * Math.cos(.002 * elapsed) * Math.sin(.005 * elapsed)) * width
        pointer.y = (.5 + .2 * Math.cos(.005 * elapsed) + .1 * Math.cos(.01 * elapsed)) * height
      }
      ctx.clearRect(0, 0, width, height)
      if (!moved && !intro) return
      trail.forEach((point, index) => {
        const previous = index === 0 ? pointer : trail[index - 1]
        const strength = index === 0 ? .4 * tension : tension
        point.dx = (point.dx + (previous.x - point.x) * strength) * damping
        point.dy = (point.dy + (previous.y - point.y) * strength) * damping
        point.x += point.dx; point.y += point.dy
      })
      ctx.strokeStyle = color; ctx.lineCap = "round"
      ctx.beginPath(); ctx.moveTo(trail[0].x, trail[0].y)
      for (let i = 1; i < trail.length - 1; i++) {
        ctx.quadraticCurveTo(trail[i].x, trail[i].y, .5 * (trail[i].x + trail[i + 1].x), .5 * (trail[i].y + trail[i + 1].y))
        ctx.lineWidth = weight * (count - i)
        ctx.stroke()
      }
      ctx.lineTo(trail[count - 1].x, trail[count - 1].y); ctx.stroke()
    }
    const sync = () => {
      cancelAnimationFrame(frame); frame = 0
      if (disposed) return
      if (paused || !visible || document.hidden || motion.matches) {
        ctx.clearRect(0, 0, width, height)
        return
      }
      lastTime = performance.now()
      frame = requestAnimationFrame(draw)
    }
    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    const intersection = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync() })
    intersection.observe(canvas)
    target.addEventListener("pointermove", move, { passive: true })
    target.addEventListener("pointerdown", move, { passive: true })
    window.addEventListener("resize", resize)
    document.addEventListener("visibilitychange", sync)
    motion.addEventListener("change", sync)
    sync()
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      resizeObserver.disconnect(); intersection.disconnect()
      target.removeEventListener("pointermove", move); target.removeEventListener("pointerdown", move)
      window.removeEventListener("resize", resize)
      document.removeEventListener("visibilitychange", sync)
      motion.removeEventListener("change", sync)
      ctx.clearRect(0, 0, width, height)
    }
  }, [scope, color, pointsNumber, widthFactor, spring, friction, intro, paused])

  return <canvas ref={canvasRef} data-slot="curly-cursor" data-scope={scope} aria-hidden="true"
    className={`curly-cursor ${className}`} style={{ ...style, pointerEvents: "none" }} />
}
