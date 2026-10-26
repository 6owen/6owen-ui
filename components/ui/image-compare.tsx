"use client"

// Adapted from Bencho's MIT Image Compare. See image-compare/SOURCES.md.
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react"
import { IMAGE_COMPARE_DEMO } from "./image-compare-demo"
import "./image-compare.css"

export interface CompareProps {
  /** Omit to compare a grayscale version of afterSrc with the original. */
  beforeSrc?: string
  afterSrc?: string
  labels?: boolean
  corner?: number
  width?: number
  height?: number
  beforeLabel?: string
  afterLabel?: string
  /** Initial amount of the before image visible, from 0 to 1. */
  initialPosition?: number
  reducedMotion?: boolean
  "aria-label"?: string
  className?: string
  style?: CSSProperties
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const positive = (value: number, fallback: number) => Number.isFinite(value) && value > 0 ? value : fallback

export function Compare({
  beforeSrc, afterSrc = IMAGE_COMPARE_DEMO, labels = true, corner = 20, width = 270, height = 360,
  beforeLabel = "Before", afterLabel = "After", initialPosition = 0.5, reducedMotion = false,
  "aria-label": label = "Image compare", className = "", style,
}: CompareProps = {}) {
  const frameWidth = positive(width, 270)
  const frameHeight = positive(height, 360)
  const initial = Number.isFinite(initialPosition) ? clamp(initialPosition, 0, 1) : 0.5
  const [motion, setMotion] = useState({ p: initial, lag: 0 })
  const [size, setSize] = useState({ width: frameWidth, height: frameHeight })
  const [held, setHeld] = useState(false)
  const [systemReduced, setSystemReduced] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const current = useRef(initial)
  const target = useRef<number | null>(null)
  const ends = useRef({ x: initial, v: 0 })
  const raf = useRef(0)
  const reduce = useRef(reducedMotion || systemReduced)
  reduce.current = reducedMotion || systemReduced
  const drag = useRef<{ id: number; velocity: number; time: number; last: number; moved: boolean } | null>(null)

  const snap = useCallback((position: number) => {
    cancelAnimationFrame(raf.current)
    raf.current = 0
    target.current = null
    current.current = position
    ends.current = { x: position, v: 0 }
    setMotion({ p: position, lag: 0 })
  }, [])

  // One self-stopping loop moves the handle and lets the curve ends catch up.
  const loop = useCallback(() => {
    if (raf.current) return
    let previous: number | null = null
    const step = (time: number) => {
      const dt = previous === null ? 1 / 60 : clamp((time - previous) / 1000, 0, 0.033)
      previous = time
      if (reduce.current) { snap(target.current ?? current.current); return }
      if (target.current !== null) {
        current.current += (target.current - current.current) * (1 - Math.pow(0.0004, dt))
        if (Math.abs(target.current - current.current) < 0.0005) {
          current.current = target.current
          target.current = null
        }
      }
      // Small integration steps keep the original spring stable on slow frames.
      const e = ends.current
      const steps = Math.max(1, Math.ceil(dt * 120))
      for (let index = 0; index < steps; index++) {
        const interval = dt / steps
        e.v += ((current.current - e.x) * 620 - e.v * 44) * interval
        e.x += e.v * interval
      }
      const still = target.current === null && Math.abs(current.current - e.x) < 0.0006 && Math.abs(e.v) < 0.002
      if (still) { snap(current.current); return }
      setMotion({ p: current.current, lag: current.current - e.x })
      raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }, [snap])

  const glide = (position: number) => {
    if (reduce.current) { snap(position); return }
    target.current = position
    loop()
  }
  const place = (position: number) => {
    if (reduce.current) { snap(position); return }
    target.current = null
    current.current = position
    setMotion({ p: position, lag: position - ends.current.x })
    loop()
  }

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setSystemReduced(preference.matches)
    update()
    preference.addEventListener("change", update)
    return () => preference.removeEventListener("change", update)
  }, [])
  useEffect(() => {
    if (reducedMotion || systemReduced) snap(target.current ?? current.current)
  }, [reducedMotion, systemReduced, snap])
  useEffect(() => {
    const element = box.current
    if (!element) return
    const measure = () => {
      if (element.clientWidth && element.clientHeight) setSize({ width: element.clientWidth, height: element.clientHeight })
    }
    measure()
    const observer = new ResizeObserver(entries => {
      const rect = entries[0]?.contentRect
      if (rect?.width && rect.height) setSize({ width: rect.width, height: rect.height })
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [frameWidth, frameHeight])
  useEffect(() => () => {
    cancelAnimationFrame(raf.current)
    raf.current = 0
    drag.current = null
  }, [])

  const at = (clientX: number) => {
    const rect = box.current?.getBoundingClientRect()
    return rect?.width ? clamp((clientX - rect.left) / rect.width, 0, 1) : current.current
  }
  const release = (event: PointerEvent<HTMLDivElement>, cancelled = false) => {
    const active = drag.current
    if (!active || active.id !== event.pointerId) return
    drag.current = null
    setHeld(false)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    if (cancelled) { target.current = null; return }
    // A pause before release must not replay an old fast movement as a flick.
    if (active.moved && performance.now() - active.time < 100 && Math.abs(active.velocity) > 0.0025) {
      glide(active.velocity > 0 ? 1 : 0)
    }
  }

  const { p, lag } = motion
  const bend = clamp(lag * size.width * 0.5, -9, 9)
  const x = p * size.width
  const edge = (x - bend).toFixed(2)
  const control = (x + bend).toFixed(2)
  const curve = `M ${edge} 0 Q ${control} ${size.height / 2} ${edge} ${size.height}`
  const cut = `path("M 0 0 L ${edge} 0 Q ${control} ${size.height / 2} ${edge} ${size.height} L 0 ${size.height} Z")`

  return <div ref={box} className={`image-compare ${className}`} data-held={held || undefined}
    data-reduced-motion={reducedMotion || systemReduced || undefined}
    role="slider" tabIndex={0} aria-label={label} aria-orientation="horizontal"
    aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p * 100)}
    aria-valuetext={`${Math.round(p * 100)}% ${beforeLabel}, ${Math.round((1 - p) * 100)}% ${afterLabel}`}
    style={{ width: frameWidth, aspectRatio: `${frameWidth} / ${frameHeight}`, ...style, borderRadius: clamp(Number.isFinite(corner) ? corner : 20, 0, 28) }}
    onPointerDown={event => {
      if (drag.current || event.isPrimary === false || event.button !== 0) return
      const position = at(event.clientX)
      drag.current = { id: event.pointerId, velocity: 0, time: performance.now(), last: position, moved: false }
      event.currentTarget.focus({ preventScroll: true })
      try { event.currentTarget.setPointerCapture(event.pointerId) } catch { /* A synthetic pointer has no capture. */ }
      setHeld(true)
      glide(position)
    }}
    onPointerMove={event => {
      const active = drag.current
      if (!active || active.id !== event.pointerId) return
      const position = at(event.clientX)
      const now = performance.now()
      active.velocity = (position - active.last) / Math.max(1, now - active.time)
      active.time = now
      active.last = position
      active.moved = true
      place(position)
    }}
    onPointerUp={event => release(event)}
    onPointerCancel={event => release(event, true)}
    onLostPointerCapture={event => release(event, true)}
    onKeyDown={event => {
      const value = target.current ?? current.current
      const next = event.key === "ArrowLeft" ? value - 0.1 : event.key === "ArrowRight" ? value + 0.1
        : event.key === "Home" ? 0 : event.key === "End" ? 1 : null
      if (next === null) return
      event.preventDefault()
      glide(clamp(next, 0, 1))
    }}>
    <img className="image-compare-img" src={afterSrc} alt="" draggable={false} />
    <div className="image-compare-before" style={{ clipPath: cut }}>
      <img className="image-compare-img" src={beforeSrc ?? afterSrc} alt="" draggable={false}
        style={beforeSrc === undefined ? { filter: "grayscale(1) contrast(.9) brightness(.85)" } : undefined} />
    </div>
    {labels && <>
      <span className="image-compare-tag" aria-hidden="true" style={{ opacity: clamp((p - 0.14) * 4, 0, 1) }}>{beforeLabel}</span>
      <span className="image-compare-tag image-compare-right" aria-hidden="true" style={{ opacity: clamp((0.86 - p) * 4, 0, 1) }}>{afterLabel}</span>
    </>}
    <svg className="image-compare-line" width="100%" height="100%" viewBox={`0 0 ${size.width} ${size.height}`} preserveAspectRatio="none" aria-hidden="true">
      <path d={curve} />
    </svg>
    <span className="image-compare-grip" style={{ left: `${p * 100}%` }} aria-hidden="true">
      <span className="image-compare-knob">
        <svg width="16" height="10" viewBox="0 0 16 10">
          <path d="M5 1 1 5l4 4M11 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </span>
  </div>
}

export { Compare as ImageCompare }
export type ImageCompareProps = CompareProps
