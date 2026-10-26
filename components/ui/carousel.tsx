"use client"

// Adapted from Bencho's MIT-licensed Carousel. See carousel/SOURCES.md.
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from "react"
import { CAROUSEL_DEMO_ITEMS } from "./carousel-demo"
import "./carousel.css"

export interface CarouselItem { id: string; src: string; alt: string }
export interface CarouselProps {
  items?: readonly CarouselItem[]
  initialIndex?: number
  orbit?: number
  depth?: number
  corner?: number
  float?: number
  sink?: number
  settle?: number
  /** Seconds per full revolution; zero disables automatic rotation. */
  spin?: number
  paused?: boolean
  reducedMotion?: boolean
  className?: string
  style?: CSSProperties
  "aria-label"?: string
}

const WIDTH = 476, HEIGHT = 340, CARD_WIDTH = 206, CARD_HEIGHT = 292, PULL = 140
const ANGLES = [-4.2, 2.6, -1.4, 3.8, 1.7]
const PERIODS = [4.7, 5.9, 6.7, 5.3, 7.1, 6.1]
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const bounded = (value: number, fallback: number, min: number, max: number) => Number.isFinite(value) ? clamp(value, min, max) : fallback
const activeIndex = (turn: number, count: number) => count ? ((Math.round(turn) % count) + count) % count : -1
type Hover = { x: number; y: number; lit: number; vx: number; vy: number; vl: number; tx: number; ty: number; tl: number }
const restingHover = (): Hover => ({ x: 0, y: 0, lit: 0, vx: 0, vy: 0, vl: 0, tx: 0, ty: 0, tl: 0 })
type Glide = { from: number; to: number; start: number; duration: number; announce: boolean }
type Drag = { id: number; x: number; turn: number; last: number; time: number; velocity: number; moved: boolean; scale: number }

/** An endless, draggable ring of photographs with independent floating and inward tilt. */
export function Carousel({
  items = CAROUSEL_DEMO_ITEMS, initialIndex = 3, orbit = 138, depth = 100, corner = 20,
  float = 15, sink = 50, settle = 50, spin = 0, paused = false, reducedMotion = false,
  className = "", style, "aria-label": label = "Card carousel",
}: CarouselProps = {}) {
  const shots = useMemo(() => {
    const seen = new Set<string>()
    return items.filter(item => { if (seen.has(item.id)) return false; seen.add(item.id); return true })
  }, [items])
  const ids = JSON.stringify(shots.map(item => item.id))
  const first = useRef(shots.length ? Math.round(bounded(initialIndex, 3, 0, shots.length - 1)) : 0)
  const root = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const slots = useRef(new Map<string, HTMLDivElement>())
  const cards = useRef(new Map<string, HTMLDivElement>())
  const sheens = useRef(new Map<string, HTMLSpanElement>())
  const frame = useRef(0)
  const runtime = useRef({
    turn: first.current, previous: 0, glide: null as Glide | null, drag: null as Drag | null,
    selectedId: shots[first.current]?.id ?? null as string | null, hovers: new Map<string, Hover>(),
  })
  const [scale, setScale] = useState(1)
  const [held, setHeld] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [systemReduced, setSystemReduced] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [offscreen, setOffscreen] = useState(false)
  const [announcement, setAnnouncement] = useState("")
  const suspended = paused || hidden || offscreen
  const still = reducedMotion || systemReduced
  const motionAllowed = !suspended && !still
  const settings = useRef({ shots, orbit, depth, sink, settle, spin, scale, suspended, still, motionAllowed, hovered, focused })
  settings.current = {
    shots, orbit: bounded(orbit, 138, 110, 150), depth: bounded(depth, 100, 0, 150),
    sink: bounded(sink, 50, 0, 100), settle: bounded(settle, 50, 0, 100),
    spin: Number.isFinite(spin) && spin > 0 ? Math.max(1, spin) : 0,
    scale, suspended, still, motionAllowed, hovered, focused,
  }

  const paint = useCallback(() => {
    const current = runtime.current, options = settings.current, count = options.shots.length
    const selected = activeIndex(current.turn, count)
    track.current?.setAttribute("data-active-index", String(selected))
    current.selectedId = options.shots[selected]?.id ?? null
    options.shots.forEach((item, index) => {
      const angle = count > 1 ? (index - current.turn) * Math.PI * 2 / count : 0
      const front = (Math.cos(angle) + 1) / 2
      const x = Math.sin(angle) * options.orbit, y = -(1 - front) * 38
      const size = (1 - options.depth / 200) + options.depth / 200 * front
      const slot = slots.current.get(item.id)
      if (slot) {
        slot.style.transform = `translate(-50%, -50%) translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${ANGLES[index % ANGLES.length]}deg) scale(${size.toFixed(4)})`
        slot.style.zIndex = String(Math.round(front * 100))
        slot.setAttribute("data-active", String(index === selected))
      }
      const hover = current.hovers.get(item.id) ?? restingHover()
      const deep = options.sink / 100, px = (hover.x + 1) * 50, py = (hover.y + 1) * 50
      const card = cards.current.get(item.id), sheen = sheens.current.get(item.id)
      if (card) card.style.transform = `translateZ(${(-10 * deep * hover.lit).toFixed(2)}px) rotateX(${(-hover.y * deep * 13).toFixed(2)}deg) rotateY(${(hover.x * deep * 13).toFixed(2)}deg)`
      if (sheen) sheen.style.backgroundImage = `radial-gradient(44% 36% at ${px.toFixed(1)}% ${py.toFixed(1)}%, rgba(9, 14, 28, ${(deep * 0.5 * hover.lit).toFixed(3)}) 0%, rgba(9, 14, 28, 0) 100%), radial-gradient(54% 44% at ${(100 - px).toFixed(1)}% ${(100 - py).toFixed(1)}%, rgba(255, 255, 255, ${(deep * 0.16 * hover.lit).toFixed(3)}) 0%, rgba(255, 255, 255, 0) 100%)`
    })
  }, [])

  const announceSelection = useCallback(() => {
    const options = settings.current, index = activeIndex(runtime.current.turn, options.shots.length)
    const item = options.shots[index]
    if (item) setAnnouncement(`${item.alt || "Image"}, ${index + 1} of ${options.shots.length}`)
  }, [])

  // A single owner advances the ring. A glide always takes precedence over automatic spin.
  const wake = useCallback(() => {
    if (frame.current || !settings.current.motionAllowed) return
    runtime.current.previous = 0
    const step = (now: number) => {
      frame.current = 0
      const current = runtime.current, options = settings.current
      if (!options.motionAllowed) return
      const elapsed = current.previous ? clamp(now - current.previous, 0, 50) : 0
      current.previous = now
      let moving = false
      if (current.glide) {
        const glide = current.glide
        const progress = clamp((now - glide.start) / glide.duration, 0, 1)
        current.turn = glide.from + (glide.to - glide.from) * (1 - (1 - progress) ** 4)
        if (progress === 1) {
          current.turn = glide.to
          current.glide = null
          if (glide.announce) announceSelection()
        } else moving = true
      } else if (options.spin && options.shots.length > 1 && !current.drag && !options.hovered && !options.focused) {
        current.turn += elapsed / 1000 * options.shots.length / options.spin
        moving = true
      }
      const ticks = elapsed ? elapsed / (1000 / 60) : 1
      const iterations = Math.max(1, Math.ceil(ticks)), dt = ticks / iterations
      for (const hover of current.hovers.values()) {
        for (let index = 0; index < iterations; index++) {
          hover.vx = (hover.vx + (hover.tx - hover.x) * 0.16 * dt) * 0.72 ** dt
          hover.vy = (hover.vy + (hover.ty - hover.y) * 0.16 * dt) * 0.72 ** dt
          hover.vl = (hover.vl + (hover.tl - hover.lit) * 0.16 * dt) * 0.72 ** dt
          hover.x += hover.vx * dt
          hover.y += hover.vy * dt
          hover.lit += hover.vl * dt
        }
        const pending = Math.max(Math.abs(hover.tx - hover.x), Math.abs(hover.ty - hover.y), Math.abs(hover.tl - hover.lit), Math.abs(hover.vx), Math.abs(hover.vy), Math.abs(hover.vl)) > 0.001
        if (pending) moving = true
        else { hover.x = hover.tx; hover.y = hover.ty; hover.lit = hover.tl; hover.vx = 0; hover.vy = 0; hover.vl = 0 }
      }
      paint()
      // Spin may resume after the final glide frame, but never writes alongside it.
      const spinReady = options.spin > 0 && options.shots.length > 1 && !current.drag && !options.hovered && !options.focused
      if (moving || spinReady) frame.current = requestAnimationFrame(step)
      else current.previous = 0
    }
    frame.current = requestAnimationFrame(step)
  }, [announceSelection, paint])

  const stop = useCallback(() => {
    cancelAnimationFrame(frame.current)
    frame.current = 0
    runtime.current.previous = 0
  }, [])

  const glideTo = useCallback((target: number, announce = true) => {
    const current = runtime.current, options = settings.current
    current.glide = null
    if (!options.motionAllowed || current.turn === target) {
      current.turn = target
      paint()
      if (announce) announceSelection()
      return
    }
    current.glide = { from: current.turn, to: target, start: performance.now(), duration: 620 * (1.6 - options.settle / 100 * 1.2), announce }
    wake()
  }, [announceSelection, paint, wake])

  const releaseCapture = useCallback((pointerId: number) => {
    try { if (track.current?.hasPointerCapture(pointerId)) track.current.releasePointerCapture(pointerId) } catch { /* A cancelled pointer may already be released. */ }
  }, [])

  const finishDrag = useCallback((pointerId: number, cancelled: boolean) => {
    const current = runtime.current, gesture = current.drag
    if (!gesture || gesture.id !== pointerId) return
    current.drag = null
    setHeld(false)
    releaseCapture(pointerId)
    const velocity = !cancelled && gesture.moved && performance.now() - gesture.time <= 100 ? gesture.velocity : 0
    const carry = clamp(-velocity * 150 / PULL, -2, 2)
    glideTo(Math.round(current.turn + carry), !cancelled && gesture.moved)
  }, [glideTo, releaseCapture])

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    const preference = () => setSystemReduced(Boolean(media?.matches))
    const visibility = () => setHidden(document.hidden)
    preference(); visibility()
    media?.addEventListener("change", preference)
    document.addEventListener("visibilitychange", visibility)
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.target === root.current) setOffscreen(!entry.isIntersecting)
    })
    if (root.current) observer?.observe(root.current)
    const blur = () => {
      const gesture = runtime.current.drag
      if (gesture) finishDrag(gesture.id, true)
      runtime.current.hovers.clear()
      paint()
    }
    window.addEventListener("blur", blur)
    return () => {
      media?.removeEventListener("change", preference)
      document.removeEventListener("visibilitychange", visibility)
      window.removeEventListener("blur", blur)
      observer?.disconnect()
    }
  }, [finishDrag, paint])

  useLayoutEffect(() => {
    const element = root.current
    if (!element) return
    const resize = (width: number) => {
      if (!Number.isFinite(width) || width <= 0) return
      const next = Math.min(1, width / WIDTH)
      settings.current.scale = next
      setScale(next)
    }
    resize(element.getBoundingClientRect().width)
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(entries => {
      for (const entry of entries) if (entry.target === element) resize(entry.contentRect.width)
    })
    observer?.observe(element)
    return () => observer?.disconnect()
  }, [])

  useLayoutEffect(() => {
    const current = runtime.current, previousId = current.selectedId
    stop()
    const index = shots.findIndex(item => item.id === previousId)
    current.turn = index >= 0 ? index : shots.length ? clamp(Math.round(current.turn), 0, shots.length - 1) : 0
    current.glide = null
    if (current.drag) { const id = current.drag.id; current.drag = null; releaseCapture(id) }
    current.hovers.clear()
    setHeld(false)
    setAnnouncement("")
    paint()
    if (settings.current.spin) wake()
  }, [ids, paint, releaseCapture, stop, wake])

  useLayoutEffect(() => {
    const current = runtime.current
    if (!motionAllowed) {
      stop()
      // A stopped control retains a whole visible slide and no unfinished gestures.
      const pending = current.glide
      current.turn = pending && still ? pending.to : Math.round(current.turn)
      current.glide = null
      if (current.drag) { const id = current.drag.id; current.drag = null; releaseCapture(id); setHeld(false) }
      current.hovers.clear()
      paint()
      if (pending?.announce && still && !suspended) announceSelection()
    } else paint()
  }, [motionAllowed, still, suspended, paint, announceSelection, releaseCapture, stop])

  useLayoutEffect(() => {
    if (motionAllowed && settings.current.spin && shots.length > 1 && !hovered && !focused && !held) wake()
  }, [motionAllowed, spin, hovered, focused, held, shots.length, wake])

  useLayoutEffect(() => { paint() }, [orbit, depth, sink, paint])
  useEffect(() => () => { stop(); runtime.current.drag = null; runtime.current.glide = null; runtime.current.hovers.clear() }, [stop])

  const down = (event: PointerEvent<HTMLDivElement>) => {
    const current = runtime.current, options = settings.current
    if (options.suspended || shots.length < 2 || event.button !== 0 || event.isPrimary === false || current.drag) return
    current.glide = null
    stop()
    current.hovers.clear()
    current.drag = { id: event.pointerId, x: event.clientX, turn: current.turn, last: event.clientX, time: performance.now(), velocity: 0, moved: false, scale: Math.max(0.001, options.scale) }
    setHeld(true)
    paint()
    event.currentTarget.focus({ preventScroll: true })
    try { event.currentTarget.setPointerCapture(event.pointerId) } catch { /* Scripted pointers may not support capture. */ }
  }
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const current = runtime.current, gesture = current.drag
    if (!gesture || gesture.id !== event.pointerId) return
    const now = performance.now(), delta = (event.clientX - gesture.x) / gesture.scale
    const elapsed = Math.max(1, now - gesture.time)
    const velocity = (event.clientX - gesture.last) / gesture.scale / elapsed
    gesture.velocity = elapsed > 100 ? velocity : (gesture.velocity + velocity) / 2
    gesture.time = now
    gesture.last = event.clientX
    if (Math.abs(delta) > 3) gesture.moved = true
    current.turn = gesture.turn - delta / PULL
    paint()
  }
  const hoverCard = (event: PointerEvent<HTMLDivElement>, id: string) => {
    const options = settings.current, current = runtime.current
    if (!options.motionAllowed || !options.sink || current.drag || event.pointerType === "touch") return
    const bounds = event.currentTarget.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return
    const hover = current.hovers.get(id) ?? restingHover()
    hover.tx = clamp((event.clientX - bounds.left) / bounds.width * 2 - 1, -1, 1)
    hover.ty = clamp((event.clientY - bounds.top) / bounds.height * 2 - 1, -1, 1)
    hover.tl = 1
    current.hovers.set(id, hover)
    wake()
  }
  const leaveCard = (id: string) => {
    const hover = runtime.current.hovers.get(id)
    if (!hover) return
    hover.tx = 0; hover.ty = 0; hover.tl = 0
    wake()
  }
  const radius = bounded(corner, 20, 0, 40), drift = bounded(float, 15, 0, 100)

  return <div ref={root} className={`carousel ${className}`} style={style} data-held={held || undefined}
    data-suspended={suspended || undefined} data-reduced-motion={still || undefined}>
    <div className="carousel-stage" style={{ transform: `scale(${scale})` }}>
      <div ref={track} className="carousel-track" role="group" aria-roledescription="carousel" aria-label={label}
        tabIndex={shots.length ? 0 : -1} data-active-index={shots.length ? activeIndex(first.current, shots.length) : -1}
        data-held={held || undefined} aria-disabled={suspended || undefined}
        onPointerDown={down} onPointerMove={move} onPointerUp={event => finishDrag(event.pointerId, false)}
        onPointerCancel={event => finishDrag(event.pointerId, true)} onLostPointerCapture={event => finishDrag(event.pointerId, true)}
        onPointerEnter={event => { if (event.pointerType !== "touch") setHovered(true) }}
        onPointerLeave={() => { setHovered(false); for (const id of runtime.current.hovers.keys()) leaveCard(id) }}
        onFocus={() => setFocused(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false) }}
        onKeyDown={event => {
          const direction = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
          if (!direction || suspended || shots.length < 2 || runtime.current.drag) return
          event.preventDefault()
          glideTo((runtime.current.glide?.to ?? Math.round(runtime.current.turn)) + direction)
        }}>
        {shots.map((item, index) => <div key={item.id} ref={node => { if (node) slots.current.set(item.id, node); else slots.current.delete(item.id) }}
          className="carousel-slot" role="group" aria-roledescription="slide" aria-label={`${item.alt || "Image"}, ${index + 1} of ${shots.length}`}
          style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}>
          <div className="carousel-float" style={{ animationName: !drift || !motionAllowed ? "none" : undefined,
            animationDuration: `${PERIODS[index % PERIODS.length]}s`, "--carousel-lift": `${drift / 100 * 16}px`, "--carousel-sway": `${drift / 100 * 1.4}deg`,
          } as CSSProperties}>
            <div ref={node => { if (node) cards.current.set(item.id, node); else cards.current.delete(item.id) }} className="carousel-card"
              onPointerMove={event => hoverCard(event, item.id)} onPointerOut={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) leaveCard(item.id) }}
              onPointerCancel={() => leaveCard(item.id)} style={{ borderRadius: radius }}>
              <img src={item.src} alt={item.alt} draggable={false} decoding="async" />
              <span ref={node => { if (node) sheens.current.set(item.id, node); else sheens.current.delete(item.id) }} className="carousel-sheen" aria-hidden="true" style={{ borderRadius: radius }} />
            </div>
          </div>
        </div>)}
      </div>
    </div>
    <span className="carousel-status" role="status" aria-live="polite" aria-atomic="true">{announcement}</span>
  </div>
}
