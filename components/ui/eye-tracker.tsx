"use client"

// Adapted from Bencho's MIT-licensed Watcher. See eye-tracker/SOURCES.md.
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react"
import { measureShape, shapeOutline, SHAPES, type EyeTrackerShape } from "./eye-tracker/geometry"
import "./eye-tracker.css"

export type { EyeTrackerShape } from "./eye-tracker/geometry"
export type EyeTrackerEyeStyle = "Slant" | "Dots" | "Squares"

export interface EyeTrackerProps {
  follow?: number
  bounce?: number
  size?: number
  shape?: EyeTrackerShape
  eyes?: EyeTrackerEyeStyle
  eyeScale?: number
  eyeWidth?: number
  eyeHeight?: number
  eyeRound?: number
  idle?: boolean
  reducedMotion?: boolean
  paused?: boolean
  className?: string
  style?: CSSProperties
  "aria-label"?: string
}

const STYLES = {
  Slant: { w: 9, h: 15, r: 4.5 },
  Dots: { w: 11, h: 11, r: 5.5 },
  Squares: { w: 12, h: 12, r: 3.5 },
} as const
const LINES = ["Hey, I see you.", "Boop.", "That tickles.", "Hi there!", "Stop poking me.", "I'm watching you.", "Again? Okay.", "You found me."]
const TINTS = ["#3b5bff", "#179c52", "#e0307f"]
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const bounded = (value: number, fallback: number, min: number, max: number) => Number.isFinite(value) ? clamp(value, min, max) : fallback
const GAP = 0.19

/** A spring-driven face with sphere-projected eyes and a small typed reply. */
export function Watcher({
  follow = 60, bounce = 30, size = 100, shape = "Cube", eyes: look = "Slant",
  eyeScale = 1, eyeWidth = 1, eyeHeight = 1, eyeRound = 1,
  idle = false, reducedMotion = false, paused = false, className = "", style,
  "aria-label": label,
}: EyeTrackerProps = {}) {
  const box = useRef<HTMLDivElement>(null)
  const eyes = useRef<(SVGGElement | null)[]>([])
  const bodyElement = useRef<SVGPathElement>(null)
  const clipElement = useRef<SVGPathElement>(null)
  const refresh = useRef<() => void>(() => {})
  const [systemReduced, setSystemReduced] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [offscreen, setOffscreen] = useState(false)
  const [speech, setSpeech] = useState({ typed: "", line: "", talking: false, tint: TINTS[0] })
  const speechTimer = useRef<number | null>(null)
  const lastLine = useRef(-1)
  const silentMotion = reducedMotion || systemReduced
  const suspended = paused || hidden || offscreen
  const motionAllowed = !silentMotion && !suspended
  const safeShape: EyeTrackerShape = Object.hasOwn(SHAPES, shape) ? shape : "Cube"
  const initialShape = useRef(safeShape)
  const previousShape = useRef(safeShape)
  const shown = useRef<readonly number[] | null>(null)
  const clipId = `eye-tracker-clip-${useId().replace(/:/g, "")}`
  const scale = bounded(eyeScale, 1, 0.25, 2.5)
  const base = STYLES[look] ?? STYLES.Slant
  const eye = {
    w: base.w * scale * bounded(eyeWidth, 1, 0.25, 2),
    h: base.h * scale * bounded(eyeHeight, 1, 0.25, 2),
    r: base.r * scale * bounded(eyeWidth, 1, 0.25, 2) * bounded(eyeRound, 1, 0, 1),
  }
  const options = useRef({ follow: 60, bounce: 30, scale, eye })
  options.current = { follow: bounded(follow, 60, 0, 100), bounce: bounded(bounce, 30, 0, 100), scale, eye }

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    const preference = () => setSystemReduced(Boolean(media?.matches))
    const visibility = () => setHidden(document.hidden)
    preference()
    visibility()
    media?.addEventListener("change", preference)
    document.addEventListener("visibilitychange", visibility)
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.target === box.current) setOffscreen(!entry.isIntersecting)
    })
    if (box.current) observer?.observe(box.current)
    return () => {
      media?.removeEventListener("change", preference)
      document.removeEventListener("visibilitychange", visibility)
      observer?.disconnect()
    }
  }, [])

  // Every speech mode change cancels the previous typewriter and hold timer.
  useEffect(() => {
    setSpeech(current => current.talking || current.typed ? { ...current, typed: "", line: "", talking: false } : current)
    return () => {
      if (speechTimer.current !== null) window.clearTimeout(speechTimer.current)
      speechTimer.current = null
    }
  }, [idle, suspended, silentMotion])

  const poke = () => {
    if (idle || suspended) return
    if (speechTimer.current !== null) window.clearTimeout(speechTimer.current)
    const pool = LINES.map((_, index) => index).filter(index => index !== lastLine.current)
    const index = pool[Math.floor(Math.random() * pool.length)]
    lastLine.current = index
    const line = LINES[index]
    const tint = TINTS[Math.floor(Math.random() * TINTS.length)]
    setSpeech({ typed: silentMotion ? line : "", line, talking: true, tint })
    const close = () => {
      speechTimer.current = window.setTimeout(() => {
        speechTimer.current = null
        setSpeech(current => ({ ...current, talking: false }))
      }, 1500)
    }
    if (silentMotion) { close(); return }
    let length = 0
    const type = () => {
      length++
      setSpeech(current => ({ ...current, typed: line.slice(0, length) }))
      if (length === line.length) close()
      else speechTimer.current = window.setTimeout(type, 38 + Math.random() * 30)
    }
    speechTimer.current = window.setTimeout(type, 38)
  }

  useEffect(() => {
    const element = box.current
    if (!element) return
    const scope = element.closest<HTMLElement>("[data-eye-tracker-scope]") ?? element
    const turn = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 }
    let frame = 0, previous = 0
    let blinkStarted: number | null = null
    let blinkTimer: number | null = null
    let glanceTimer: number | null = null
    let pointer: { clientX: number; clientY: number } | null = null

    const draw = (now: number) => {
      let lid = 1
      if (blinkStarted !== null) {
        const elapsed = now - blinkStarted
        if (elapsed >= 160) blinkStarted = null
        else lid = 1 - 0.9 * Math.sin(clamp(elapsed / 160, 0, 1) * Math.PI)
      }
      const yaw = Math.asin(clamp(turn.x, -0.92, 0.92))
      const pitch = -Math.asin(clamp(turn.y, -0.92, 0.92))
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch)
      const gap = GAP * Math.max(1, options.current.scale * 0.8)
      ;[-gap, gap].forEach((x0, index) => {
        const group = eyes.current[index]
        if (!group) return
        const z0 = Math.sqrt(1 - x0 * x0)
        const x1 = x0 * cy + z0 * sy
        const z1 = -x0 * sy + z0 * cy
        const y2 = -z1 * sp, z2 = z1 * cp
        const near = clamp(z2, 0, 1), depth = 0.45 + 0.55 * near
        const dimensions = options.current.eye
        const width = dimensions.w * depth * (0.7 + 0.3 * near)
        const height = Math.max(0.6, dimensions.h * depth * lid)
        const rect = group.firstElementChild
        rect?.setAttribute("x", (-width / 2).toFixed(2))
        rect?.setAttribute("y", (-height / 2).toFixed(2))
        rect?.setAttribute("width", width.toFixed(2))
        rect?.setAttribute("height", height.toFixed(2))
        rect?.setAttribute("rx", Math.min(dimensions.r, width / 2, height / 2).toFixed(2))
        group.setAttribute("transform", `translate(${(50 + x1 * 50).toFixed(2)} ${(50 + y2 * 50).toFixed(2)}) rotate(${(64 * turn.x * turn.y).toFixed(2)})`)
        group.style.opacity = z2 < 0.05 ? "0" : "1"
      })
    }
    const settled = () => Math.max(Math.abs(turn.tx - turn.x), Math.abs(turn.ty - turn.y), Math.abs(turn.vx), Math.abs(turn.vy)) < 0.0001
    const tick = (now: number) => {
      frame = 0
      const elapsed = previous ? clamp((now - previous) / (1000 / 60), 0, 2.5) : 1
      previous = now
      const steps = Math.max(1, Math.ceil(elapsed)), dt = elapsed / steps
      const damping = 0.34 - options.current.bounce / 100 * 0.22
      for (let step = 0; step < steps; step++) {
        turn.vx += ((turn.tx - turn.x) * 0.06 - turn.vx * damping) * dt
        turn.vy += ((turn.ty - turn.y) * 0.06 - turn.vy * damping) * dt
        turn.x += turn.vx * dt
        turn.y += turn.vy * dt
      }
      if (settled()) { turn.x = turn.tx; turn.y = turn.ty; turn.vx = 0; turn.vy = 0 }
      draw(now)
      if (!settled() || blinkStarted !== null) frame = requestAnimationFrame(tick)
      else previous = 0
    }
    const wake = () => { if (motionAllowed && !frame) frame = requestAnimationFrame(tick) }
    const rest = () => { pointer = null; turn.tx = 0; turn.ty = 0; if (!settled()) wake() }
    const aim = (event: { clientX: number; clientY: number }) => {
      if (!motionAllowed || idle) return
      const bounds = scope.getBoundingClientRect()
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) { rest(); return }
      pointer = { clientX: event.clientX, clientY: event.clientY }
      const rect = element.getBoundingClientRect()
      const dx = event.clientX - rect.left - rect.width / 2, dy = event.clientY - rect.top - rect.height / 2
      const distance = Math.hypot(dx, dy) || 1
      const reach = Math.max(60, Math.min(bounds.width, bounds.height) * 0.28)
      const amount = Math.min(0.85, Math.tanh(distance / reach) * options.current.follow / 100 * 1.5)
      turn.tx = dx / distance * amount
      turn.ty = dy / distance * amount
      if (!settled()) wake()
    }
    const scheduleBlink = (delay: number) => {
      blinkTimer = window.setTimeout(() => {
        blinkTimer = null
        blinkStarted = performance.now()
        wake()
        scheduleBlink(idle ? 2000 : 2600 + Math.random() * 3200)
      }, delay)
    }
    const glance = () => {
      const angle = Math.random() * Math.PI * 2, distance = 0.45 + Math.random() * 0.25
      turn.tx = Math.cos(angle) * distance
      turn.ty = Math.sin(angle) * distance
      wake()
      glanceTimer = window.setTimeout(() => {
        rest()
        glanceTimer = window.setTimeout(glance, 4100)
      }, 900)
    }
    refresh.current = () => { if (pointer) aim(pointer); draw(performance.now()) }
    draw(performance.now())
    if (motionAllowed) {
      scheduleBlink(2200)
      if (idle) glanceTimer = window.setTimeout(glance, 5000)
      else {
        scope.addEventListener("pointermove", aim, { passive: true })
        scope.addEventListener("pointerleave", rest)
        scope.addEventListener("focusout", rest)
        window.addEventListener("blur", rest)
      }
    }
    return () => {
      cancelAnimationFrame(frame)
      if (blinkTimer !== null) window.clearTimeout(blinkTimer)
      if (glanceTimer !== null) window.clearTimeout(glanceTimer)
      scope.removeEventListener("pointermove", aim)
      scope.removeEventListener("pointerleave", rest)
      scope.removeEventListener("focusout", rest)
      window.removeEventListener("blur", rest)
      refresh.current = () => {}
    }
  }, [idle, motionAllowed])

  useLayoutEffect(() => { refresh.current() }, [follow, bounce, scale, eye.w, eye.h, eye.r])

  useLayoutEffect(() => {
    const previous = previousShape.current
    previousShape.current = safeShape
    const write = (path: string) => {
      bodyElement.current?.setAttribute("d", path)
      clipElement.current?.setAttribute("d", path)
    }
    const finish = () => { shown.current = null; write(SHAPES[safeShape]) }
    if (!motionAllowed || (previous === safeShape && shown.current === null)) { finish(); return }
    const start = shown.current ?? measureShape(previous)
    const end = measureShape(safeShape)
    if (!start || !end) { finish(); return }
    // Retain the visible outline even if another change arrives before the first frame.
    shown.current = start
    let frame = 0
    const startTime = performance.now()
    const step = (now: number) => {
      const progress = clamp((now - startTime) / 520, 0, 1)
      if (progress === 1) { finish(); return }
      const ease = 1 + 2.3 * (progress - 1) ** 3 + 1.3 * (progress - 1) ** 2
      shown.current = start.map((radius, index) => radius + (end[index] - radius) * ease)
      write(shapeOutline(shown.current))
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [safeShape, motionAllowed, idle])

  const face = <svg className="eye-tracker-face" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <defs><clipPath id={clipId}><path ref={clipElement} d={SHAPES[initialShape.current]} /></clipPath></defs>
    <path ref={bodyElement} className="eye-tracker-body" d={SHAPES[initialShape.current]} />
    <g clipPath={`url(#${clipId})`}>
      {[0, 1].map(index => <g key={index} ref={node => { eyes.current[index] = node }} transform={`translate(${50 + (index ? GAP : -GAP) * 50} 50)`}>
        <rect className="eye-tracker-eye" x={-eye.w / 2} y={-eye.h / 2} width={eye.w} height={eye.h} rx={Math.min(eye.r, eye.w / 2, eye.h / 2)} />
      </g>)}
    </g>
  </svg>

  return <div ref={box} className={`eye-tracker ${className}`} data-eye-tracker="" data-reduced-motion={silentMotion || undefined}
    data-paused={suspended || undefined} role={idle ? "img" : undefined} aria-label={idle ? label ?? "A face with two curious eyes" : undefined}
    style={{ ...style, "--eye-tracker-size": `${bounded(size, 100, 16, 180)}px` } as CSSProperties}>
    {idle ? face : <button className="eye-tracker-trigger" type="button" aria-label={label ?? "Poke the eye tracker"}
      disabled={suspended} onClick={poke}>{face}</button>}
    {!idle && <>
      <span className="eye-tracker-say" data-on={speech.talking || undefined} aria-hidden="true" style={{ "--eye-tracker-tint": speech.tint } as CSSProperties}>
        <span>{speech.typed}</span><span className="eye-tracker-caret" />
      </span>
      <span className="eye-tracker-announcement" role="status" aria-live="polite" aria-atomic="true">{speech.talking ? speech.line : ""}</span>
    </>}
  </div>
}

export const EyeTracker = Watcher
