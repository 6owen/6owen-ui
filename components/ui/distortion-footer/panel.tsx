import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type CSSProperties } from "react"
import type { createDistortionEffect } from "./effect"

export interface DistortionTextPanelProps extends ComponentPropsWithoutRef<"div"> {
  text?: string
  textColor?: string
  canvasBackground?: string
  /** Defaults to the local Outfit font from the supplied project. */
  fontFamily?: string
  paused?: boolean
}

export function DistortionTextPanel({
  text = "6owen-ui Distortion Footer", textColor = "#111827", canvasBackground = "#fcfcf9",
  fontFamily = "\"Distortion Footer Outfit\", sans-serif", paused = false, className, style, ...props
}: DistortionTextPanelProps) {
  const surface = useRef<HTMLDivElement>(null)
  const effect = useRef<ReturnType<typeof createDistortionEffect> | null>(null)
  const latestPaused = useRef(paused)
  latestPaused.current = paused
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let cancelled = false
    const node = surface.current!
    setReady(false)
    void import("./effect").then(({ createDistortionEffect }) => {
      if (cancelled) return
      effect.current = createDistortionEffect(node, { text, textColor, canvasBackground, fontFamily, paused: latestPaused.current,
        onReady: value => { if (!cancelled) setReady(value) },
      })
    }).catch(() => { if (!cancelled) setReady(false) })
    return () => { cancelled = true; effect.current?.destroy(); effect.current = null }
  }, [text, textColor, canvasBackground, fontFamily])
  useEffect(() => { effect.current?.setPaused(paused) }, [paused])
  return <div role="img" aria-label={text} {...props} data-slot="distortion-text-panel" data-renderer={ready ? "webgl" : "static"}
    className={["distortion-text-panel", className].filter(Boolean).join(" ")}
    style={{ ...style, "--distortion-panel-background": canvasBackground, "--distortion-panel-text": textColor } as CSSProperties}>
    <svg className="distortion-text-fallback" viewBox="0 0 1600 520" preserveAspectRatio="none" aria-hidden="true">
      <text x="800" y="260" dominantBaseline="central" textAnchor="middle" fontFamily={fontFamily} fontWeight="600" fontSize="220" textLength="1440" lengthAdjust="spacingAndGlyphs">{text}</text>
    </svg>
    <div ref={surface} className="distortion-text-surface" aria-hidden="true" />
  </div>
}
