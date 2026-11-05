"use client"

// Adapted from Jhey's Infinite Cover Flow (MIT). See coverflow-cd-shelf.LICENSE.md.
import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type CSSProperties } from "react"
import { gsap } from "gsap"
import "./coverflow-cd-shelf.css"

export interface CoverflowCD {
  title: string
  artist: string
  /** Local cover path or image URL. The fallback is an illustrated disc. */
  art?: string
  url?: string
}
export interface CoverflowCDShelfProps extends Omit<ComponentPropsWithoutRef<"section">, "onChange"> {
  items: readonly CoverflowCD[]
  initialIndex?: number
  coverSize?: number
  /** Scrub/settle time in milliseconds. */
  duration?: number
  reflection?: boolean
  reducedMotion?: boolean
  onIndexChange?: (index: number, item: CoverflowCD) => void
}
type Engine = {
  position(): number
  moveBy(offset: number): void
  select(slot: number): void
  scrub(position: number): void
  settle(): void
}
const wrap = (value: number, count: number) => ((value % count) + count) % count

export function CoverflowCDShelf({
  items, initialIndex = 0, coverSize = 200, duration = 250, reflection = true,
  reducedMotion = false, onIndexChange, className = "", style, onKeyDown, ...props
}: CoverflowCDShelfProps) {
  const viewport = useRef<HTMLDivElement>(null)
  const engine = useRef<Engine | null>(null)
  const drag = useRef<{ id: number; x: number; position: number; moved: boolean } | null>(null)
  const suppressClick = useRef(false)
  const selected = useRef(0)
  const previousCollection = useRef("")
  const callback = useRef(onIndexChange)
  callback.current = onIndexChange
  const [index, setIndex] = useState(0)
  const [activeSlot, setActiveSlot] = useState(0)
  const activeSlotRef = useRef(0)
  const collectionKey = JSON.stringify(items)
  // The original ten-cover timeline needs enough slots to complete an off-screen cycle.
  const slotCount = items.length < 2 ? items.length : items.length * Math.ceil(10 / items.length)
  const slots = Array.from({ length: slotCount }, (_, slot) => items[slot % items.length])

  useEffect(() => {
    const host = viewport.current
    if (!host || !items.length) return
    const win = host.ownerDocument.defaultView!
    const boxes = [...host.querySelectorAll<HTMLButtonElement>(".coverflow-cd-cover")]
    const initial = previousCollection.current === collectionKey ? selected.current : Math.min(items.length - 1, Math.max(0, Math.floor(Number.isFinite(initialIndex) ? initialIndex : 0)))
    previousCollection.current = collectionKey
    selected.current = initial
    setIndex(initial)
    activeSlotRef.current = initial
    setActiveSlot(initial)
    const media = win.matchMedia("(prefers-reduced-motion: reduce)")
    const playhead = { position: initial }
    let target = initial, tween: gsap.core.Tween | undefined
    let wheelTimer: number | undefined
    let loop: gsap.core.Timeline
    const context = gsap.context(() => {
      gsap.set(boxes, { yPercent: -50 })
      loop = gsap.timeline({ paused: true, repeat: -1 })
      if (boxes.length === 1) {
        gsap.set(boxes, { xPercent: -50, rotateY: 0, scale: 1.25, opacity: 1, z: 100 })
        return
      }
      // Preserve the original panning, rotation, depth and centre-pop curves.
      ;[...boxes, ...boxes, ...boxes].forEach((box, slot) => {
        const timeline = gsap.timeline()
          .set(box, { xPercent: 250, rotateY: -50, opacity: 0, scale: 0.5 })
          .to(box, { opacity: 1, scale: 1, duration: 0.1 }, 0)
          .to(box, { opacity: 0, scale: 0.5, duration: 0.1 }, 0.9)
          .fromTo(box, { xPercent: 250 }, { xPercent: -350, duration: 1, immediateRender: false, ease: "power1.inOut" }, 0)
          .fromTo(box, { rotateY: -50 }, { rotateY: 50, duration: 1, immediateRender: false, ease: "power4.inOut" }, 0)
          .to(box, { z: 100, scale: 1.25, duration: 0.1, repeat: 1, yoyo: true }, 0.4)
          .fromTo(box, { zIndex: 1 }, { zIndex: boxes.length, duration: 0.5, repeat: 1, yoyo: true, ease: "none", immediateRender: false }, 0)
        loop.add(timeline, slot * 0.1)
      })
    }, host)

    const renderPosition = () => {
      if (boxes.length > 1) loop.totalTime(boxes.length * 0.1 + 0.5 + wrap(playhead.position, boxes.length) * 0.1)
      const slot = wrap(Math.round(playhead.position), boxes.length)
      if (activeSlotRef.current !== slot) {
        activeSlotRef.current = slot
        setActiveSlot(slot)
      }
      const next = slot % items.length
      if (selected.current !== next) {
        selected.current = next
        setIndex(next)
        callback.current?.(next, items[next])
      }
    }
    const move = (position: number, snap: boolean) => {
      tween?.kill()
      target = snap ? Math.round(position) : position
      if (reducedMotion || media.matches || duration <= 0 || boxes.length < 2) {
        playhead.position = target
        renderPosition()
      } else {
        tween = gsap.to(playhead, { position: target, duration: (Number.isFinite(duration) ? duration : 250) / 1000, ease: "power3", onUpdate: renderPosition })
      }
    }
    engine.current = {
      position: () => playhead.position,
      moveBy: offset => move(Math.round(target) + offset, true),
      select: slot => {
        let distance = slot - wrap(Math.round(target), boxes.length)
        if (distance > boxes.length / 2) distance -= boxes.length
        if (distance < -boxes.length / 2) distance += boxes.length
        move(Math.round(target) + distance, true)
      },
      scrub: position => {
        tween?.kill()
        target = position
        playhead.position = position
        renderPosition()
      },
      settle: () => move(target, true),
    }
    renderPosition()
    const motionChanged = () => { if (media.matches) move(target, true) }
    media.addEventListener("change", motionChanged)
    const wheel = (event: WheelEvent) => {
      if (items.length < 2 || event.ctrlKey) return
      const raw = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
      if (!raw) return
      event.preventDefault()
      const pixels = raw * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? host.clientHeight : 1)
      move(target + pixels / 180, false)
      win.clearTimeout(wheelTimer)
      wheelTimer = win.setTimeout(() => move(target, true), 140)
    }
    host.addEventListener("wheel", wheel, { passive: false })
    return () => {
      win.clearTimeout(wheelTimer)
      media.removeEventListener("change", motionChanged)
      host.removeEventListener("wheel", wheel)
      tween?.kill()
      context.revert()
      engine.current = null
      if (drag.current && host.hasPointerCapture(drag.current.id)) host.releasePointerCapture(drag.current.id)
      drag.current = null
    }
  }, [collectionKey, duration, initialIndex, reducedMotion, slotCount])

  if (!items.length) return null
  const active = items[wrap(index, items.length)]
  const size = Number.isFinite(coverSize) ? Math.min(320, Math.max(100, coverSize)) : 200
  return <section {...props} className={`coverflow-cd-shelf ${className}`} aria-label={props["aria-label"] ?? "CD shelf"}
    aria-roledescription="carousel" data-reflection={reflection} style={{ "--coverflow-size": `${size}px`, ...style } as CSSProperties}
    onKeyDown={event => {
      onKeyDown?.(event)
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || items.length < 2) return
      if (!(event.target instanceof Element) || event.target.closest("a, input, textarea, select")) return
      const direction = event.key === "ArrowLeft" || event.key.toLowerCase() === "a" ? -1 : event.key === "ArrowRight" || event.key.toLowerCase() === "d" ? 1 : 0
      if (direction) { event.preventDefault(); engine.current?.moveBy(direction) }
      if (event.key === "Home" || event.key === "End") {
        event.preventDefault()
        engine.current?.moveBy((event.key === "Home" ? 0 : items.length - 1) - selected.current)
      }
    }}>
    <div ref={viewport} className="coverflow-cd-viewport" tabIndex={0} aria-label="Drag, scroll or use arrow keys to browse CDs"
      onPointerDown={event => {
        if (event.button !== 0 || !event.isPrimary || items.length < 2) return
        suppressClick.current = false
        drag.current = { id: event.pointerId, x: event.clientX, position: engine.current?.position() ?? 0, moved: false }
      }}
      onPointerMove={event => {
        const current = drag.current
        if (!current || current.id !== event.pointerId) return
        const distance = current.x - event.clientX
        if (!current.moved && Math.abs(distance) < 5) return
        current.moved = true
        suppressClick.current = true
        if (!event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.setPointerCapture(event.pointerId)
        engine.current?.scrub(current.position + distance / 100)
      }}
      onPointerUp={event => {
        if (drag.current?.id !== event.pointerId) return
        drag.current = null
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
        engine.current?.settle()
      }}
      onPointerCancel={() => { drag.current = null; engine.current?.settle() }}
      onLostPointerCapture={() => { if (drag.current) { drag.current = null; engine.current?.settle() } }}>
      {slots.map((item, slot) => <button key={slot} type="button" className="coverflow-cd-cover" tabIndex={slot === activeSlot ? 0 : -1}
        aria-label={`${item.title} — ${item.artist}`} aria-current={slot === activeSlot}
        onClick={event => {
          if (suppressClick.current && event.detail !== 0) { suppressClick.current = false; return }
          engine.current?.select(slot)
        }}>
        {item.art ? <img src={item.art} alt="" draggable={false} decoding="async" loading="lazy" /> : <span className="coverflow-cd-placeholder" aria-hidden="true">{item.title}</span>}
        {reflection && <span className="coverflow-cd-reflection" aria-hidden="true">
          {item.art ? <img src={item.art} alt="" draggable={false} decoding="async" loading="lazy" /> : <span className="coverflow-cd-placeholder">{item.title}</span>}
        </span>}
      </button>)}
    </div>
    <div className="coverflow-cd-controls">
      <button type="button" className="coverflow-cd-step" aria-label="Previous album" disabled={items.length < 2} onClick={() => engine.current?.moveBy(-1)}>
        <svg viewBox="0 0 448 512" aria-hidden="true"><path d="M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z" /></svg>
      </button>
      <div className="coverflow-cd-caption" aria-live="polite" aria-atomic="true">
        {active.url ? <a href={active.url} target="_blank" rel="noreferrer noopener">{active.title}</a> : <strong>{active.title}</strong>}
        <span>{active.artist}</span>
        <small>{wrap(index, items.length) + 1} / {items.length}</small>
      </div>
      <button type="button" className="coverflow-cd-step" aria-label="Next album" disabled={items.length < 2} onClick={() => engine.current?.moveBy(1)}>
        <svg viewBox="0 0 448 512" aria-hidden="true"><path d="M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z" /></svg>
      </button>
    </div>
  </section>
}
