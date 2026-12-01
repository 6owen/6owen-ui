"use client"

import { useEffect, useRef, useState, type HTMLAttributes } from "react"
import { createFilmProjection } from "./hero-film-track/renderer"
import { filmStills } from "./hero-film-track/stills"
import "./hero-film-track.css"

export interface HeroFilmTrackProps extends HTMLAttributes<HTMLDivElement> {
  /** Local image URLs or remote stills. CORS-enabled images also receive the optical shader. */
  images?: readonly string[]
  /** Horizontal speed in CSS pixels per second. */
  speed?: number
  paused?: boolean
  stockLabel?: string
  formatLabel?: string
  keycodeLabel?: string
}

export function HeroFilmTrack({
  images = filmStills,
  speed = 44,
  paused = false,
  stockLabel = "5219 · 35MM",
  formatLabel = "2.39:1 ANAMORPHIC · 24FPS",
  keycodeLabel = "KEYKODE · 01A — 12A",
  className, ...props
}: HeroFilmTrackProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)
  const controls = useRef({ paused, speed })
  const wake = useRef<(() => void) | null>(null)
  const [copies, setCopies] = useState(2)
  useEffect(() => {
    controls.current = { paused, speed }
    wake.current?.()
  }, [paused, speed])

  useEffect(() => {
    const canvas = canvasRef.current, strip = stripRef.current
    const well = canvas?.parentElement
    if (!well || !canvas || !strip || images.length === 0) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let visible = true, disposed = false, contextLost = false
    let frame = 0, previous = 0, seconds = 0, offset = 0
    let width = 0, height = 0, cycle = 1
    let projection: ReturnType<typeof createFilmProjection> | undefined

    function schedule() {
      if (!disposed && !frame && visible && !document.hidden) frame = requestAnimationFrame(paint)
    }
    function paint(now: number) {
      frame = 0
      if (!width || !height) return
      const moving = !reduced.matches && !controls.current.paused
      const delta = moving && previous ? Math.min((now - previous) / 1000, 0.1) : 0
      previous = moving ? now : 0
      seconds += delta
      const velocity = Number.isFinite(controls.current.speed) ? controls.current.speed : 44
      offset = ((offset + delta * velocity) % cycle + cycle) % cycle
      if (projection === undefined && !contextLost) {
        projection = createFilmProjection(canvas!, images, schedule)
      }
      const rendered = projection?.draw(width, height, offset, reduced.matches ? 1.6 : seconds) ?? false
      well!.toggleAttribute("data-projected", rendered)
      if (!rendered) strip!.style.transform = `translate3d(${-offset}px,0,0)`
      if (moving && (rendered || velocity !== 0)) schedule()
    }
    function resize() {
      width = well!.clientWidth
      height = well!.clientHeight
      cycle = Math.max(1, images.length * ((height - 28) * 21 / 9 + 22))
      setCopies(1 + Math.ceil(width / cycle))
      schedule()
    }
    function sync() {
      previous = 0
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      schedule()
    }
    function lost(event: Event) {
      event.preventDefault()
      contextLost = true
      projection?.dispose()
      projection = undefined
      sync()
    }
    function restored() {
      contextLost = false
      sync()
    }
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    const observer = new ResizeObserver(resize)
    intersection.observe(well)
    observer.observe(well)
    wake.current = sync
    document.addEventListener("visibilitychange", sync)
    reduced.addEventListener("change", sync)
    canvas.addEventListener("webglcontextlost", lost)
    canvas.addEventListener("webglcontextrestored", restored)
    resize()
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      wake.current = null
      intersection.disconnect()
      observer.disconnect()
      document.removeEventListener("visibilitychange", sync)
      reduced.removeEventListener("change", sync)
      canvas.removeEventListener("webglcontextlost", lost)
      canvas.removeEventListener("webglcontextrestored", restored)
      projection?.dispose()
      well.removeAttribute("data-projected")
      strip.style.transform = ""
    }
  }, [images])

  return <div aria-hidden={props["aria-label"] || props["aria-labelledby"] ? undefined : true}
    role={props["aria-label"] || props["aria-labelledby"] ? "img" : undefined}
    {...props} className={["hero-film-track", className].filter(Boolean).join(" ")}>
    <div className="hero-film-flange">
      <div className="hero-film-sprockets" />
      <div className="hero-film-labels">
        <span>{stockLabel}</span><span>{formatLabel}</span><span>{keycodeLabel}</span>
      </div>
    </div>
    <div className="hero-film-well">
      <div className="hero-film-stills" ref={stripRef}>
        {Array.from({ length: copies }, (_, copy) => images.map((src, index) => (
          <div className="hero-film-still" key={copy * images.length + index}>
            <img src={src} alt="" draggable={false} decoding="async" />
          </div>
        )))}
      </div>
      <canvas ref={canvasRef} />
    </div>
    <div className="hero-film-flange hero-film-flange--bottom">
      <div className="hero-film-sprockets" />
    </div>
  </div>
}

export default HeroFilmTrack
