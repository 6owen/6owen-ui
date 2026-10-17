"use client"

import { forwardRef, useEffect, useId, useImperativeHandle, useRef, useState } from "react"
import type { CSSProperties, HTMLAttributes, PointerEvent as ReactPointerEvent } from "react"
import "./sketchbook.css"

// Visual geometry and spring parameters reference https://chunxiang.ai/.
// See sketchbook.SOURCES.md for the source and separate artwork attribution.
export type SketchbookPage = {
  id: string
  image: string
  imageAlt?: string
  kicker?: string
  title: string
  description?: string
  href?: string
  linkLabel?: string
  external?: boolean
  items?: readonly { title: string; meta?: string }[]
}

export type SketchbookHandle = {
  next: () => void
  previous: () => void
  goTo: (index: number) => void
  replayIntro: () => void
}

export type SketchbookProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  pages: readonly SketchbookPage[]
  defaultIndex?: number
  /** The original fast opening sweep; skipped for touch and reduced motion. */
  intro?: boolean
  tilt?: boolean
  loop?: boolean
  watermark?: string
  onIndexChange?: (index: number) => void
  labels?: { previous?: string; next?: string; page?: (index: number, total: number) => string }
}

type Direction = "next" | "prev"
type Turn = { from: number; to: number; direction: Direction; progress: number }
type Motion =
  | { kind: "spring"; target: number; velocity: number; stiffness: number; damping: number; done: () => void }
  | { kind: "tween"; elapsed: number; duration: number; done: () => void }
type Drag = { pointer: number; direction: Direction; startX: number; startY: number; width: number; moved: number; velocity: number; time: number }

function clampIndex(index: number, count: number) {
  return Math.min(Math.max(0, Number.isFinite(index) ? Math.trunc(index) : 0), Math.max(0, count - 1))
}

function Spread({ page, watermark }: { page: SketchbookPage; watermark?: string }) {
  return <article className="sketchbook-spread">
    <img className="sketchbook-plate" src={page.image} alt={page.imageAlt ?? page.title} draggable={false} />
    <div className="sketchbook-matter" data-watermark={watermark}>
      {page.kicker && <p className="sketchbook-kicker">{page.kicker}</p>}
      <h2 className="sketchbook-title">{page.title}</h2>
      {page.items?.length ? <ul className="sketchbook-items">{page.items.map((item, index) => <li key={index}><strong>{item.title}</strong>{item.meta && <span>{item.meta}</span>}</li>)}</ul>
        : page.description && <p className="sketchbook-copy">{page.description}</p>}
      {page.href && <a className="sketchbook-more" href={page.href} target={page.external ? "_blank" : undefined} rel={page.external ? "noreferrer" : undefined}>{page.linkLabel ?? page.href}</a>}
    </div>
  </article>
}

export const Sketchbook = forwardRef<SketchbookHandle, SketchbookProps>(function Sketchbook({
  pages, defaultIndex = 0, intro = true, tilt = true, loop = true, watermark,
  onIndexChange, labels, className = "", style, onKeyDown, onPointerLeave, ...props
}, ref) {
  const rootRef = useRef<HTMLDivElement>(null)
  const bookRef = useRef<HTMLDivElement>(null)
  const geometryRef = useRef<HTMLDivElement>(null)
  const filterId = `sketchbook-${useId().replace(/:/g, "")}`
  const [index, setIndex] = useState(() => clampIndex(defaultIndex, pages.length))
  const [turn, setTurn] = useState<Turn | null>(null)
  const [introBlur, setIntroBlur] = useState<0 | 1 | 2>(0)
  const config = useRef({ pages, intro, tilt, loop, onIndexChange })
  config.current = { pages, intro, tilt, loop, onIndexChange }
  const runtime = useRef({
    index, turn: null as Turn | null, motion: null as Motion | null, drag: null as Drag | null,
    frame: 0, lastTime: 0, reduced: false, alive: false, introStep: -1, introCount: 0, interacted: false,
    rx: 0, ry: 0, targetRx: 0, targetRy: 0,
  })

  function paint() {
    const state = runtime.current
    const progress = state.turn?.progress ?? 0
    geometryRef.current?.style.setProperty("--sketchbook-turn", `${(progress * 180).toFixed(2)}deg`)
    geometryRef.current?.style.setProperty("--sketchbook-shade", Math.sin(Math.PI * progress).toFixed(3))
    geometryRef.current?.style.setProperty("--sketchbook-rx", `${state.rx.toFixed(2)}deg`)
    geometryRef.current?.style.setProperty("--sketchbook-ry", `${state.ry.toFixed(2)}deg`)
  }

  function wake() {
    const state = runtime.current
    if (!state.alive || state.frame) return
    state.lastTime = performance.now()
    state.frame = requestAnimationFrame(tick)
  }

  function tick(time: number) {
    const state = runtime.current
    state.frame = 0
    if (!state.alive) return
    const dt = Math.min(0.032, (time - state.lastTime) / 1000 || 0.016)
    state.lastTime = time
    const motion = state.motion
    if (motion && state.turn) {
      let done = false
      if (motion.kind === "tween") {
        motion.elapsed += dt
        state.turn.progress = Math.min(1, motion.elapsed / motion.duration)
        done = state.turn.progress >= 1
      } else {
        const distance = state.turn.progress - motion.target
        motion.velocity += (-motion.stiffness * distance - motion.damping * motion.velocity) * dt
        state.turn.progress += motion.velocity * dt
        done = Math.abs(state.turn.progress - motion.target) < 0.002 && Math.abs(motion.velocity) < 0.02
        if (done) state.turn.progress = motion.target
      }
      paint()
      if (done && state.motion === motion) {
        state.motion = null
        motion.done()
      }
    }
    let tilting = false
    for (const [value, target] of [["rx", "targetRx"], ["ry", "targetRy"]] as const) {
      const distance = state[target] - state[value]
      if (Math.abs(distance) > 0.0006) { state[value] += distance * 0.14; tilting = true }
      else state[value] = state[target]
    }
    paint()
    if ((state.motion || tilting) && !state.frame) state.frame = requestAnimationFrame(tick)
  }

  function mark(next: number) {
    const state = runtime.current
    const changed = next !== state.index
    state.index = next
    setIndex(next)
    if (changed) config.current.onIndexChange?.(next)
  }

  function stopIntro() {
    runtime.current.introStep = -1
    setIntroBlur(0)
  }

  function clearTurn(commit: boolean) {
    const state = runtime.current
    state.motion = null
    if (commit && state.turn) mark(state.turn.to)
    state.turn = null
    setTurn(null)
    paint()
  }

  function begin(direction: Direction) {
    const state = runtime.current
    const count = config.current.pages.length
    if (count < 2) return false
    if (state.turn) clearTurn(true)
    let to = state.index + (direction === "next" ? 1 : -1)
    if (!config.current.loop && (to < 0 || to >= count)) return false
    to = (to + count) % count
    state.turn = { from: state.index, to, direction, progress: 0 }
    setTurn({ ...state.turn })
    paint()
    return true
  }

  function settle(commit: boolean) {
    const state = runtime.current
    if (!state.turn) return
    if (state.reduced) { clearTurn(commit); return }
    state.motion = {
      kind: "spring", target: commit ? 1 : 0, velocity: 0,
      stiffness: commit ? 170 : 150, damping: commit ? 26 : 24,
      done: () => clearTurn(commit),
    }
    wake()
  }

  function step(direction: Direction) {
    runtime.current.interacted = true
    stopIntro()
    runtime.current.drag = null
    if (begin(direction)) settle(true)
  }

  function goTo(value: number) {
    runtime.current.interacted = true
    stopIntro()
    const state = runtime.current
    state.drag = null
    if (state.turn) clearTurn(true)
    const count = config.current.pages.length
    const next = clampIndex(value, count)
    if (next === state.index || !count) return
    if (next === state.index + 1 || (config.current.loop && state.index === count - 1 && next === 0)) step("next")
    else if (next === state.index - 1 || (config.current.loop && state.index === 0 && next === count - 1)) step("prev")
    else { clearTurn(false); mark(next) }
  }

  function introNext() {
    const state = runtime.current
    if (state.introStep < 0 || !state.alive) return
    const bell = Math.sin(Math.PI * state.introStep / Math.max(1, state.introCount - 1))
    setIntroBlur(bell > 0.55 ? 2 : 1)
    if (!begin("next")) { stopIntro(); return }
    state.motion = { kind: "tween", elapsed: 0, duration: 0.26 - 0.19 * bell, done: () => {
      clearTurn(true)
      state.introStep++
      if (state.introStep < state.introCount) introNext()
      else stopIntro()
    } }
    wake()
  }

  function replayIntro() {
    const state = runtime.current
    const count = config.current.pages.length
    if (state.reduced || count < 2 || !config.current.loop || window.matchMedia("(max-width: 640px), (pointer: coarse)").matches) return
    stopIntro()
    state.drag = null
    clearTurn(true)
    state.introStep = 0
    state.introCount = count
    introNext()
  }

  useImperativeHandle(ref, () => ({ next: () => step("next"), previous: () => step("prev"), goTo, replayIntro }))

  useEffect(() => {
    const state = runtime.current
    state.alive = true
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    state.reduced = preference.matches
    const onPreference = () => {
      state.reduced = preference.matches
      if (state.reduced) {
        stopIntro(); state.drag = null; clearTurn(true)
        state.rx = state.ry = state.targetRx = state.targetRy = 0
        paint()
      }
    }
    preference.addEventListener("change", onPreference)
    const images = config.current.pages.map(page => {
      const image = new Image(); image.src = page.image
      return image.decode?.().catch(() => {}) ?? Promise.resolve()
    })
    let cancelled = false
    let timer: ReturnType<typeof setTimeout> | undefined
    Promise.all(images).then(() => {
      if (!cancelled && config.current.intro && !state.interacted) timer = setTimeout(() => {
        if (config.current.intro && !state.interacted) replayIntro()
      }, 220)
    })
    return () => {
      cancelled = true
      clearTimeout(timer)
      state.alive = false
      cancelAnimationFrame(state.frame)
      state.frame = 0
      state.motion = null
      state.turn = null
      state.drag = null
      state.introStep = -1
      preference.removeEventListener("change", onPreference)
    }
  }, [])

  useEffect(() => {
    const state = runtime.current
    stopIntro()
    state.drag = null
    clearTurn(false)
    mark(clampIndex(state.index, pages.length))
  }, [pages])

  useEffect(() => {
    if (!tilt) {
      runtime.current.targetRx = runtime.current.targetRy = 0
      wake()
    }
  }, [tilt])

  function pointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    const target = event.target as Element
    if (event.button !== 0 || !event.isPrimary || target.closest("a,button,input,textarea,select,[contenteditable=true]")) return
    const bounds = bookRef.current?.getBoundingClientRect()
    if (!bounds?.width || event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) return
    runtime.current.interacted = true
    stopIntro()
    const direction = event.clientX - bounds.left > bounds.width / 2 ? "next" : "prev"
    if (!begin(direction)) return
    event.currentTarget.setPointerCapture(event.pointerId)
    runtime.current.drag = { pointer: event.pointerId, direction, startX: event.clientX, startY: event.clientY, width: bounds.width, moved: 0, velocity: 0, time: performance.now() }
    if (event.pointerType !== "touch") event.preventDefault()
    event.currentTarget.focus({ preventScroll: true })
  }

  function pointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const state = runtime.current
    const drag = state.drag
    if (drag && drag.pointer === event.pointerId && state.turn) {
      const distance = event.clientX - drag.startX
      // A vertical touch belongs to the surrounding document's scroll gesture.
      if (event.pointerType === "touch" && Math.abs(event.clientY - drag.startY) > Math.max(10, Math.abs(distance) * 1.2)) {
        state.drag = null; settle(false); return
      }
      drag.moved = Math.max(drag.moved, Math.abs(distance))
      const progress = Math.max(0, Math.min(1, (drag.direction === "next" ? -distance : distance) / (drag.width * 0.62)))
      const now = performance.now()
      drag.velocity = (progress - state.turn.progress) / Math.max(0.001, (now - drag.time) / 1000)
      drag.time = now
      state.turn.progress = progress
      paint()
    } else if (tilt && !state.reduced && event.pointerType !== "touch") {
      const bounds = bookRef.current?.getBoundingClientRect()
      if (!bounds?.width) return
      state.targetRx = -Math.max(-1, Math.min(1, (event.clientY - (bounds.top + bounds.height / 2)) / (bounds.height * 0.9))) * 3.2
      state.targetRy = Math.max(-1, Math.min(1, (event.clientX - (bounds.left + bounds.width / 2)) / (bounds.width * 0.62))) * 5
      wake()
    }
  }

  function pointerUp(event: ReactPointerEvent<HTMLDivElement>, cancelled = false) {
    const state = runtime.current
    const drag = state.drag
    if (!drag || drag.pointer !== event.pointerId) return
    state.drag = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    settle(!cancelled && (drag.moved < 6 || (state.turn?.progress ?? 0) > 0.42 || drag.velocity > 1.1))
  }

  const current = pages[clampIndex(index, pages.length)]
  const activeTurn = turn && pages[turn.from] && pages[turn.to] ? turn : null
  const destination = activeTurn?.to ?? index
  const pageLabel = labels?.page?.(clampIndex(destination, pages.length), pages.length) ?? `Page ${pages.length ? clampIndex(destination, pages.length) + 1 : 0} of ${pages.length}`
  const decorative = (pageIndex: number) => <Spread page={pages[pageIndex]} watermark={watermark} />
  return <div {...props} ref={rootRef} className={`sketchbook ${className}`} style={{ ...style, "--sketchbook-blur-filter": `url(#${filterId}-${introBlur})` } as CSSProperties}
    role={props.role ?? "region"} aria-label={props["aria-label"] ?? "Sketchbook"} aria-roledescription="carousel" tabIndex={props.tabIndex ?? 0}
    data-index={clampIndex(index, pages.length)} data-turning={!!activeTurn} data-intro={introBlur > 0}
    onKeyDown={event => {
      onKeyDown?.(event)
      const target = event.target as HTMLElement
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || target.closest("input,textarea,select,[contenteditable=true]")) return
      if (event.key === "ArrowRight") { event.preventDefault(); step("next") }
      if (event.key === "ArrowLeft") { event.preventDefault(); step("prev") }
      if (event.key === "Home") { event.preventDefault(); goTo(0) }
      if (event.key === "End") { event.preventDefault(); goTo(pages.length - 1) }
    }} onPointerLeave={event => {
      onPointerLeave?.(event)
      runtime.current.targetRx = runtime.current.targetRy = 0
      wake()
    }}>
    {watermark && <p className="sketchbook-nameplate" aria-hidden="true">{watermark}</p>}
    <svg width="0" height="0" className="sketchbook-filters" aria-hidden="true"><defs>
      <filter id={`${filterId}-1`}><feGaussianBlur stdDeviation="5 0" /></filter>
      <filter id={`${filterId}-2`}><feGaussianBlur stdDeviation="14 0" /></filter>
    </defs></svg>
    <div className="sketchbook-wrap">
      <div className="sketchbook-stage" tabIndex={-1} onPointerDown={pointerDown} onPointerMove={pointerMove}
        onPointerUp={event => pointerUp(event)} onPointerCancel={event => pointerUp(event, true)}
        onLostPointerCapture={event => pointerUp(event, true)} onDragStart={event => event.preventDefault()}>
        <button className="sketchbook-arrow left" type="button" aria-label={labels?.previous ?? "Previous page"} disabled={pages.length < 2 || (!loop && destination === 0)} onClick={() => step("prev")}><svg viewBox="0 0 14 44" width="14" height="44" fill="none" aria-hidden="true"><polyline points="11,3 3,22 11,41" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
        <div className="sketchbook-3d" ref={geometryRef}>
          <div className="sketchbook-tilt">
            <div className="sketchbook-cast" aria-hidden="true" />
            <div className="sketchbook-book" ref={bookRef}>
              {current && !activeTurn && <Spread page={current} watermark={watermark} />}
              {activeTurn && <div className="sketchbook-turn-layers" aria-hidden="true" inert>
                <div className="sketchbook-half left">{decorative(activeTurn.direction === "next" ? activeTurn.from : activeTurn.to)}</div>
                <div className="sketchbook-half right">{decorative(activeTurn.direction === "next" ? activeTurn.to : activeTurn.from)}</div>
                <div className={`sketchbook-curl ${activeTurn.direction}`}>
                  <div className="sketchbook-face front">{decorative(activeTurn.from)}<div className="sketchbook-shade" /><div className="sketchbook-glare" /></div>
                  <div className="sketchbook-face back">{decorative(activeTurn.to)}<div className="sketchbook-shade" /><div className="sketchbook-glare" /></div>
                </div>
              </div>}
            </div>
            <div className="sketchbook-spine" aria-hidden="true" />
          </div>
        </div>
        <button className="sketchbook-arrow right" type="button" aria-label={labels?.next ?? "Next page"} disabled={pages.length < 2 || (!loop && destination === pages.length - 1)} onClick={() => step("next")}><svg viewBox="0 0 14 44" width="14" height="44" fill="none" aria-hidden="true"><polyline points="3,3 11,22 3,41" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
      </div>
      {current?.href && <p className="sketchbook-jump"><a href={current.href} target={current.external ? "_blank" : undefined} rel={current.external ? "noreferrer" : undefined}>{current.linkLabel ?? current.href}</a></p>}
    </div>
    <span className="sketchbook-status" aria-live="polite" aria-atomic="true">{pageLabel}</span>
  </div>
})
