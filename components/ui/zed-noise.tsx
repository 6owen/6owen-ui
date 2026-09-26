import * as React from "react"
import "./zed-noise.css"

export interface ZedNoiseProps extends Omit<React.ComponentPropsWithoutRef<"div">, "children"> {
  /** Decorative layer opacity in light mode, from 0 to 1. */
  opacity?: number
  /** Decorative layer opacity inside .dark or [data-theme="dark"]. */
  darkOpacity?: number
  /** Width and height of each repeating texture tile, in CSS pixels. */
  tileSize?: number
  children?: never
}

const clampOpacity = (value: number, fallback: number) =>
  Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : fallback

/** A decorative grain layer using the original Zed website noise image. */
export const ZedNoise = React.forwardRef<HTMLDivElement, ZedNoiseProps>(
  ({ opacity = 0.03, darkOpacity = 0.012, tileSize = 180, className, style, ...props }, ref) => {
    const noiseStyle = {
      ...style,
      "--zed-noise-opacity": clampOpacity(opacity, 0.03),
      "--zed-noise-dark-opacity": clampOpacity(darkOpacity, 0.012),
      "--zed-noise-tile-size": `${Number.isFinite(tileSize) && tileSize > 0 ? tileSize : 180}px`,
      pointerEvents: "none",
    } as React.CSSProperties

    return <div
      {...props}
      ref={ref}
      data-slot="zed-noise"
      aria-hidden="true"
      className={["zed-noise", className].filter(Boolean).join(" ")}
      style={noiseStyle}
    />
  }
)
ZedNoise.displayName = "ZedNoise"
