"use client"

import * as React from "react"
import "./noise.css"

// Adapted from boai/landing-page/apps/web/src/components/ui/Noise/Noise.tsx,
// originally React Bits Noise-TS-TW. See ./react-bits.LICENSE.md for the upstream license.

export interface NoiseProps extends Omit<React.ComponentPropsWithoutRef<"canvas">, "children" | "width" | "height"> {
  /** Grain density. The source default of 250 retains its 1024 × 1024 sample. */
  patternSize?: number
  /** Horizontal grain magnification; values above 1 produce wider grains. */
  patternScaleX?: number
  /** Vertical grain magnification; values above 1 produce taller grains. */
  patternScaleY?: number
  /** Refresh the grain every N animation frames. */
  patternRefreshInterval?: number
  /** Per-pixel alpha from 0 to 255, independent of foreground content. */
  patternAlpha?: number
  /** Keep one static grain frame instead of animating. */
  paused?: boolean
  /** Honor the viewer's reduced-motion preference. */
  respectReducedMotion?: boolean
}

const positive = (value: number, fallback: number) => Number.isFinite(value) && value > 0 ? value : fallback
const sampleDimension = (size: number, scale: number) => Math.max(1, Math.min(2048, Math.round(1024 * size / 250 / scale)))

/** Random grayscale Canvas grain, adapted from the local landing-page / React Bits Noise component. */
export const Noise = React.forwardRef<HTMLCanvasElement, NoiseProps>(({
  patternSize = 250,
  patternScaleX = 1,
  patternScaleY = 1,
  patternRefreshInterval = 2,
  patternAlpha = 15,
  paused = false,
  respectReducedMotion = true,
  className,
  style,
  ...props
}, forwardedRef) => {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  React.useImperativeHandle(forwardedRef, () => canvasRef.current!, [])

  const size = positive(patternSize, 250)
  const width = sampleDimension(size, positive(patternScaleX, 1))
  const height = sampleDimension(size, positive(patternScaleY, 1))
  const refreshInterval = Math.max(1, Math.round(positive(patternRefreshInterval, 2)))
  const alpha = Number.isFinite(patternAlpha) ? Math.max(0, Math.min(255, Math.round(patternAlpha))) : 15

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext("2d", { alpha: true })
    if (!context) return

    canvas.width = width
    canvas.height = height
    const imageData = context.createImageData(width, height)
    const pixels = imageData.data
    let frame = 0
    let animationId: number | null = null
    let disposed = false
    let inViewport = typeof IntersectionObserver === "undefined"
    const motionPreference = typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null

    const draw = () => {
      for (let i = 0; i < pixels.length; i += 4) {
        const value = Math.random() * 255
        pixels[i] = value
        pixels[i + 1] = value
        pixels[i + 2] = value
        pixels[i + 3] = alpha
      }
      context.putImageData(imageData, 0, 0)
    }
    const canAnimate = () => !disposed && !paused && alpha > 0 && inViewport
      && document.visibilityState !== "hidden"
      && !(respectReducedMotion && motionPreference?.matches)
    const stop = () => {
      if (animationId !== null) window.cancelAnimationFrame(animationId)
      animationId = null
    }
    const tick = () => {
      animationId = null
      if (!canAnimate()) return
      frame = (frame + 1) % refreshInterval
      if (frame === 0) draw()
      animationId = window.requestAnimationFrame(tick)
    }
    const syncPlayback = () => {
      if (canAnimate()) {
        if (animationId === null) animationId = window.requestAnimationFrame(tick)
      } else stop()
    }
    const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(entries => {
      if (disposed) return
      inViewport = entries.some(entry => entry.target === canvas && entry.isIntersecting)
      syncPlayback()
    }) : null

    // A static first frame remains visible while paused, off screen, or reducing motion.
    draw()
    observer?.observe(canvas)
    document.addEventListener("visibilitychange", syncPlayback)
    motionPreference?.addEventListener("change", syncPlayback)
    syncPlayback()

    return () => {
      disposed = true
      stop()
      observer?.disconnect()
      document.removeEventListener("visibilitychange", syncPlayback)
      motionPreference?.removeEventListener("change", syncPlayback)
    }
  }, [width, height, refreshInterval, alpha, paused, respectReducedMotion])

  return <canvas
    {...props}
    ref={canvasRef}
    data-slot="noise"
    aria-hidden="true"
    tabIndex={-1}
    className={["noise-canvas", className].filter(Boolean).join(" ")}
    style={{ ...style, pointerEvents: "none" }}
  />
})
Noise.displayName = "Noise"

export default Noise
