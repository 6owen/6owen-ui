"use client"

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react"
import type { HTMLAttributes } from "react"
import { LeafBookAudio, LeafBookScene } from "./leaf-book-engine.js"
import type { LeafBookBinding, LeafBookCanvas, LeafBookPaperSound, LeafBookStaging, LeafBookState, LeafBookSurface } from "./leaf-book-engine.js"
import "./leaf-book.css"

export type { LeafBookBinding, LeafBookPaperSound, LeafBookStaging, LeafBookState, LeafBookSurface } from "./leaf-book-engine.js"
export type LeafBookPage = { src: string; alt: string }
export type LeafBookHandle = { next(): void; previous(): void; goTo(pageIndex: number): void; close(): void }
export type LeafBookProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  cover: string
  pages: readonly LeafBookPage[]
  backCover?: string
  surface?: LeafBookSurface
  backSurface?: LeafBookSurface
  binding?: LeafBookBinding
  staging?: LeafBookStaging
  pageLight?: boolean
  pageGloss?: number
  shadowDepth?: number
  shadowBlur?: number
  audio?: Partial<Record<LeafBookPaperSound, string>>
  paperSound?: LeafBookPaperSound
  volume?: number
  sound?: boolean
  controls?: boolean
  defaultOpen?: boolean
  onPageChange?: (state: LeafBookState) => void
}

const initialState = (total: number): LeafBookState => ({ current: total ? 1 : 0, total, spreadStart: 0, isClosed: true, closedSide: "front", transitioning: false, canNext: total > 0, canPrevious: false })

function loadCanvas(src: string, signal: AbortSignal): Promise<LeafBookCanvas> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.crossOrigin = "anonymous"
    const finish = () => { image.onload = null; image.onerror = null; signal.removeEventListener("abort", abort) }
    const abort = () => { finish(); image.src = ""; reject(new DOMException("Cancelled", "AbortError")) }
    image.onload = () => {
      try {
        const canvas: LeafBookCanvas = document.createElement("canvas")
        canvas.width = image.naturalWidth; canvas.height = image.naturalHeight
        const context = canvas.getContext("2d")
        if (!context) throw new Error("Image canvas unavailable")
        context.drawImage(image, 0, 0)
        finish(); resolve(canvas)
      } catch (error) { finish(); reject(error) }
    }
    image.onerror = () => { finish(); reject(new Error("Page image unavailable")) }
    if (signal.aborted) { abort(); return }
    signal.addEventListener("abort", abort, { once: true })
    image.src = src
  })
}

/** A Leaf edition with the original curved sheets, cloth cover and studio lighting. */
export const LeafBook = forwardRef<LeafBookHandle, LeafBookProps>(function LeafBook({
  cover, pages, backCover, surface, backSurface, binding = "hardcover", staging = "gallery",
  pageLight = false, pageGloss = .18, shadowDepth = .45, shadowBlur = .65,
  audio, paperSound = "classic", volume = .65, sound: soundEnabled = false, controls = true, defaultOpen = false,
  title = "Photo book", className = "", onPageChange, onKeyDown, ...props
}, ref) {
  const root = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const scene = useRef<LeafBookScene | null>(null)
  const sound = useRef<LeafBookAudio | null>(null)
  const [active, setActive] = useState(false)
  const [mode, setMode] = useState<"loading" | "scene" | "images">("loading")
  const [state, setState] = useState(() => initialState(pages.length))
  const current = useRef({ pages, state, mode, onPageChange, soundEnabled, staging, pageLight, pageGloss, shadowDepth, shadowBlur, paperSound, volume, defaultOpen })
  current.current = { pages, state, mode, onPageChange, soundEnabled, staging, pageLight, pageGloss, shadowDepth, shadowBlur, paperSound, volume, defaultOpen }
  // URLs and surface settings define an edition; unrelated parent renders do not rebuild WebGL.
  const editionKey = JSON.stringify({ cover, pages: pages.map(page => page.src), backCover, surface, backSurface, binding, audio })

  function publish(next: LeafBookState) {
    current.current.state = next
    setState(next)
    current.current.onPageChange?.(next)
  }

  useEffect(() => {
    const element = root.current!
    if (typeof IntersectionObserver === "undefined") { setActive(true); return }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setActive(true); observer.disconnect() }
    }, { rootMargin: "120px" })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!active || !stage.current) return
    const edition = JSON.parse(editionKey) as { cover: string; pages: string[]; backCover?: string; surface?: LeafBookSurface; backSurface?: LeafBookSurface; binding: LeafBookBinding; audio?: Partial<Record<LeafBookPaperSound, string>> }
    let cancelled = false
    let player: LeafBookScene | null = null
    const controller = new AbortController()
    const foley = new LeafBookAudio({ sources: edition.audio })
    sound.current = foley
    foley.setEnabled(current.current.soundEnabled)
    foley.setVolume(current.current.volume)
    foley.setMaterial(current.current.paperSound)
    setMode("loading"); publish(initialState(edition.pages.length))
    const canvases = new Map<string, Promise<LeafBookCanvas>>()
    const image = (src: string) => {
      if (!canvases.has(src)) canvases.set(src, loadCanvas(src, controller.signal))
      return canvases.get(src)!
    }
    const coverImage = async (src: string, finish?: LeafBookSurface) => {
      // Covers may share a source image but use different surface settings.
      const original = await image(src)
      const canvas: LeafBookCanvas = document.createElement("canvas")
      canvas.width = original.width; canvas.height = original.height
      canvas.getContext("2d")!.drawImage(original, 0, 0)
      canvas.leafMaterial = finish?.material ?? "paper"
      canvas.leafFinish = finish?.finish ?? "ink"
      if (finish?.relief) canvas.leafRelief = await image(finish.relief)
      if (finish?.mask) canvas.leafMask = await image(finish.mask)
      return canvas
    }
    const open = async () => {
      if (!edition.pages.length) { setMode("images"); return }
      try {
        const [sheets, front, back] = await Promise.all([
          Promise.all(edition.pages.map(image)), coverImage(edition.cover, edition.surface),
          edition.backCover ? coverImage(edition.backCover, edition.backSurface) : undefined,
        ])
        if (cancelled) return
        player = new LeafBookScene(stage.current!, { audio: foley, onPageChange: next => { if (!cancelled) publish(next) } })
        scene.current = player
        player.setBinding(edition.binding)
        player.setPages(sheets)
        player.setCover(front)
        if (back) player.setBackCover(back)
        const settings = current.current
        player.setStaging(settings.staging)
        player.setPageLight(settings.pageLight)
        player.setPageGloss(settings.pageGloss)
        player.setShadowSettings({ depth: settings.shadowDepth, blur: settings.shadowBlur })
        if (settings.defaultOpen) player.setClosed(false, { animate: false })
        setMode("scene")
      } catch {
        if (cancelled) return
        controller.abort()
        player?.dispose(); player = null; scene.current = null
        stage.current?.replaceChildren()
        setMode("images")
        if (current.current.defaultOpen) publish({ ...initialState(edition.pages.length), isClosed: false, canPrevious: true })
      }
    }
    void open()
    const hide = () => { if (document.hidden) foley.stopRub() }
    document.addEventListener("visibilitychange", hide)
    return () => {
      cancelled = true; controller.abort(); document.removeEventListener("visibilitychange", hide)
      player?.dispose(); foley.dispose(); scene.current = null; sound.current = null
    }
  }, [active, editionKey])

  useEffect(() => {
    scene.current?.setStaging(staging); scene.current?.setPageLight(pageLight)
    scene.current?.setPageGloss(pageGloss); scene.current?.setShadowSettings({ depth: shadowDepth, blur: shadowBlur })
  }, [staging, pageLight, pageGloss, shadowDepth, shadowBlur])
  useEffect(() => {
    sound.current?.setEnabled(soundEnabled); sound.current?.setMaterial(paperSound); sound.current?.setVolume(volume)
  }, [soundEnabled, paperSound, volume])
  function action(command: "next" | "previous" | "close" | "goTo", index = 0) {
    const live = current.current
    if (live.mode === "loading" || live.state.transitioning || !live.pages.length) return
    if (scene.current) {
      if (command === "close") scene.current.setClosed(true)
      else if (command === "goTo") scene.current.jumpTo(Number.isFinite(index) ? index : 0)
      else scene.current[command]()
      return
    }
    let next = { ...live.state }
    if (command === "close") next = initialState(live.pages.length)
    else if (command === "goTo") next = { ...next, isClosed: false, spreadStart: Math.floor(Math.max(0, Math.min(live.pages.length - 1, Number.isFinite(index) ? index : 0)) / 2) * 2 }
    else if (command === "next") {
      if (next.isClosed) next = next.closedSide === "back" ? initialState(live.pages.length) : { ...next, isClosed: false }
      else if (next.spreadStart + 2 < live.pages.length) next.spreadStart += 2
      else next = { ...next, isClosed: true, closedSide: "back" }
    } else if (next.isClosed && next.closedSide === "back") next = { ...next, isClosed: false, spreadStart: Math.floor((live.pages.length - 1) / 2) * 2 }
    else if (!next.isClosed && next.spreadStart > 0) next.spreadStart -= 2
    else next = initialState(live.pages.length)
    publish({ ...next, current: next.spreadStart + 1, canNext: !(next.isClosed && next.closedSide === "back"), canPrevious: !next.isClosed || next.closedSide === "back" })
  }
  useImperativeHandle(ref, () => ({ next: () => action("next"), previous: () => action("previous"), close: () => action("close"), goTo: index => action("goTo", index) }))

  const visiblePages = state.isClosed ? [{ src: state.closedSide === "back" ? backCover ?? cover : cover, alt: `${title} — ${state.closedSide} cover` }] : pages.slice(state.spreadStart, state.spreadStart + 2)
  const last = Math.min(state.current + 1, pages.length)
  const position = state.isClosed ? state.closedSide === "back" ? "Back cover" : "Front cover" : `${state.current === last ? last : `${state.current}–${last}`} / ${pages.length}`
  const busy = mode === "loading" || state.transitioning || !pages.length
  return <div {...props} ref={root} className={`leaf-book ${className}`} role={props.role ?? "region"} aria-label={props["aria-label"] ?? title} aria-roledescription="book" tabIndex={props.tabIndex ?? 0}
    data-mode={mode} data-closed={state.isClosed} data-side={state.closedSide} data-spread={state.spreadStart} data-turning={state.transitioning} data-controls={controls}
    onKeyDown={event => {
      onKeyDown?.(event)
      if (event.defaultPrevented || (event.target as Element).closest("input,textarea,select,[contenteditable=true]")) return
      if (event.key === "ArrowRight") { event.preventDefault(); action("next") }
      else if (event.key === "ArrowLeft") { event.preventDefault(); action("previous") }
      else if (event.key === "Home") { event.preventDefault(); action("close") }
      else if (event.key === "End") { event.preventDefault(); action("goTo", pages.length - 1) }
      else if (event.key === " " && !(event.target as Element).closest("button,a")) { event.preventDefault(); action("next") }
    }}>
    <div ref={stage} className="leaf-book-stage" onPointerDown={() => { root.current?.focus({ preventScroll: true }) }} />
    {mode === "images" && <div className={`leaf-book-images${state.isClosed ? " is-cover" : ""}`}>
      {visiblePages.map((page, index) => <button key={`${page.src}-${index}`} type="button" className="leaf-book-page" disabled={!pages.length}
        aria-label={state.isClosed ? state.closedSide === "back" ? "Open last spread" : "Open book" : index === 0 ? "Previous page" : "Next page"}
        onClick={() => action(state.isClosed ? state.closedSide === "back" ? "previous" : "next" : index === 0 ? "previous" : "next")}>
        <img src={page.src} alt={page.alt} />
      </button>)}
      {!state.isClosed && visiblePages.length === 1 && <button type="button" className="leaf-book-page leaf-book-blank" aria-label="Next page" onClick={() => action("next")} />}
    </div>}
    {mode === "loading" && <div className="leaf-book-loading" role="status">Opening book…</div>}
    {controls && <div className="leaf-book-controls" role="group" aria-label="Book controls">
      <button type="button" aria-label="Previous page" title="Previous page" disabled={busy || !state.canPrevious} onClick={() => action("previous")}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6-6 6 6 6M4 12h16" /></svg>
      </button>
      <span className="leaf-book-position">{state.isClosed ? state.closedSide === "back" ? "Back cover" : "Front cover" : position}</span>
      <button type="button" aria-label="Next page" title="Next page" disabled={busy || !state.canNext} onClick={() => action("next")}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6 6 6-6 6M4 12h16" /></svg>
      </button>
      <span className="leaf-book-controls-divider" aria-hidden="true" />
      <button type="button" aria-label="Close book" title="Close book" disabled={busy || (state.isClosed && state.closedSide === "front")} onClick={() => action("close")}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h13v18H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3ZM3 18a3 3 0 0 1 3-3h13M7 3v12" /></svg>
      </button>
    </div>}
    <div className="leaf-book-sr-only" aria-live="polite" aria-atomic="true">{position}. {visiblePages.map((page, i) => <span key={i}>{page.alt}. </span>)}</div>
  </div>
})
