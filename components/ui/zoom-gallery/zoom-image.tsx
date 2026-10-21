"use client"

// Image-only adaptation of Postly gallery/zoom-media.tsx. See SOURCES.md and CALI_LICENSE.md.
import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { isolateLightbox, originTransform, zoomTarget } from "./geometry"

export interface ZoomImageProps {
  src: string
  fullSrc?: string
  width: number
  height: number
  alt: string
  caption?: ReactNode
  className?: string
  style?: CSSProperties
  loading?: "eager" | "lazy"
  portalContainer?: HTMLElement | null
}

type Phase = "opening" | "open" | "closing"
type ZoomState = { target: ReturnType<typeof zoomTarget>; from: string; instant: boolean; src: string }
const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false

function CornerMarks({ large = false, style }: { large?: boolean; style?: CSSProperties }) {
  return <span aria-hidden="true" className={`zoom-gallery-corners${large ? " zoom-gallery-corners-large" : ""}`} style={style}>
    <span /><span /><span /><span />
  </span>
}

export function ZoomImage({ src, fullSrc = src, width, height, alt, caption, className = "", style,
  loading = "lazy", portalContainer }: ZoomImageProps) {
  const triggerRef = useRef<HTMLButtonElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const fullRef = useRef<HTMLImageElement>(null)
  const [zoom, setZoom] = useState<ZoomState | null>(null)
  const [phase, setPhase] = useState<Phase>("opening")
  const phaseRef = useRef<Phase>("opening")
  const [imageStatus, setImageStatus] = useState<"loading" | "ready" | "error">("loading")
  const isZoomed = zoom !== null
  const changePhase = useCallback((next: Phase) => { phaseRef.current = next; setPhase(next) }, [])
  const unmount = useCallback(() => { setZoom(null); changePhase("opening") }, [changePhase])

  const open = (event: MouseEvent<HTMLButtonElement>) => {
    const image = triggerRef.current?.querySelector("img")
    if (!image || !(width > 0 && height > 0) || !Number.isFinite(width + height)) return
    const rootFontSize = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
    const detailSpace = caption ? (window.innerWidth < 40 * rootFontSize ? 7 : 4.5) * rootFontSize : 0
    const target = zoomTarget(width, height, window.innerWidth, window.innerHeight, detailSpace)
    const instant = event.detail === 0 || reducedMotion()
    setImageStatus(fullSrc === src ? "ready" : "loading")
    setZoom({ target, from: originTransform(image.getBoundingClientRect(), target), instant, src: fullSrc })
    changePhase(instant ? "open" : "opening")
  }

  const close = useCallback((instant = false) => {
    if (instant || reducedMotion() || zoom?.instant || phaseRef.current === "opening") { unmount(); return }
    if (phaseRef.current !== "open") return
    const image = triggerRef.current?.querySelector("img")
    if (image) {
      const rect = image.getBoundingClientRect()
      setZoom(current => current ? { ...current, from: originTransform(rect, current.target) } : current)
    }
    changePhase("closing")
  }, [zoom?.instant, unmount, changePhase])

  useEffect(() => {
    if (!isZoomed || phase !== "opening") return
    let second = 0
    const first = requestAnimationFrame(() => { second = requestAnimationFrame(() => changePhase("open")) })
    return () => { cancelAnimationFrame(first); cancelAnimationFrame(second) }
  }, [isZoomed, phase, changePhase])

  useEffect(() => {
    if (phase !== "closing") return
    const timer = setTimeout(unmount, 450)
    return () => clearTimeout(timer)
  }, [phase, unmount])

  useEffect(() => {
    if (!isZoomed || !overlayRef.current) return
    const trigger = triggerRef.current
    const restore = isolateLightbox(overlayRef.current)
    closeRef.current?.focus({ preventScroll: true })
    return () => { restore(); if (trigger?.isConnected) trigger.focus({ preventScroll: true }) }
  }, [isZoomed])

  useEffect(() => {
    if (!isZoomed) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); close(true) }
      if (event.key === "Tab") {
        const controls = [closeRef.current, ...overlayRef.current!.querySelectorAll<HTMLButtonElement>('.zoom-gallery-retry')].filter(Boolean) as HTMLButtonElement[]
        const root = overlayRef.current!.getRootNode() as Document | ShadowRoot
        const index = controls.indexOf(root.activeElement as HTMLButtonElement)
        event.preventDefault()
        controls[(index + (event.shiftKey ? -1 : 1) + controls.length) % controls.length]?.focus()
      }
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End"].includes(event.key)) { event.preventDefault(); close() }
    }
    const onGesture = (event: Event) => { event.preventDefault(); close() }
    const position = { x: window.scrollX, y: window.scrollY }
    const onScroll = () => { if (window.scrollX !== position.x || window.scrollY !== position.y) close() }
    const onResize = () => close(true)
    window.addEventListener("keydown", onKey)
    window.addEventListener("wheel", onGesture, { passive: false })
    window.addEventListener("touchmove", onGesture, { passive: false })
    window.addEventListener("scroll", onScroll)
    window.addEventListener("resize", onResize)
    return () => {
      window.removeEventListener("keydown", onKey); window.removeEventListener("wheel", onGesture)
      window.removeEventListener("touchmove", onGesture); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize)
    }
  }, [isZoomed, close])

  useEffect(() => {
    if (isZoomed && fullRef.current?.complete && fullRef.current.naturalWidth > 0) setImageStatus("ready")
  }, [isZoomed])

  useEffect(() => { if (zoom && zoom.src !== fullSrc) unmount() }, [zoom, fullSrc, unmount])

  return <>
    <div className={`zoom-gallery-media ${className}`}>
      <button ref={triggerRef} type="button" className="zoom-gallery-trigger" style={style}
        aria-label={`Enlarge image${alt ? `: ${alt}` : ""}`} aria-haspopup="dialog" data-zoomed={isZoomed || undefined} onClick={open}>
        <img src={src} alt={alt} width={width} height={height} loading={loading} decoding="async" />
      </button>
      <CornerMarks />
    </div>
    {zoom && createPortal(<div ref={overlayRef} className="zoom-gallery-lightbox" role="dialog" aria-modal="true" aria-label={alt || "Image"}
      data-state={phase} data-motion={zoom.instant ? "instant" : "animated"} onClick={() => close()}>
      <div className="zoom-gallery-scrim" />
      <div className="zoom-gallery-expanded" style={{ ...zoom.target, transform: phase === "open" ? "none" : zoom.from }}
        onTransitionEnd={event => { if (event.target === event.currentTarget && event.propertyName === "transform" && phaseRef.current === "closing") unmount() }}>
        <img className="zoom-gallery-placeholder" src={src} alt="" aria-hidden="true" width={width} height={height} />
        <img ref={fullRef} className="zoom-gallery-original" src={zoom.src} alt={alt} width={width} height={height} decoding="async" loading="eager" fetchPriority="high"
          style={{ opacity: imageStatus === "ready" ? 1 : 0 }} onLoad={() => setImageStatus("ready")} onError={() => setImageStatus("error")} />
      </div>
      <CornerMarks large style={{ left: zoom.target.left - 10, top: zoom.target.top - 10, width: zoom.target.width + 20, height: zoom.target.height + 20 }} />
      <button ref={closeRef} type="button" className="zoom-gallery-close" aria-label="Close image" onClick={event => { event.stopPropagation(); close() }}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m6 6 12 12M18 6 6 18" /></svg>
      </button>
      {imageStatus !== "ready" && <div className="zoom-gallery-status" role="status" onClick={event => event.stopPropagation()}>
        {imageStatus === "loading" ? "Loading original…" : <>Original image could not load. <button type="button" className="zoom-gallery-retry" onClick={() => {
          closeRef.current?.focus({ preventScroll: true })
          setImageStatus("loading")
          if (fullRef.current) { fullRef.current.removeAttribute("src"); fullRef.current.src = zoom.src }
        }}>Retry</button></>}
      </div>}
      {caption && <div className="zoom-gallery-caption">{caption}</div>}
    </div>, portalContainer ?? document.body)}
  </>
}
