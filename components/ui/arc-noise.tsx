import * as React from "react"
import "./arc-noise.css"

export interface ArcNoiseProps extends Omit<React.ComponentPropsWithoutRef<"div">, "children"> {
  /** Opacity of the original Arc image, from 0 to 1. */
  opacity?: number
  /** Repeating tile size in pixels. The source image is 220 × 220. */
  tileSize?: number
  children?: never
}

/** Decorative repeating layer using https://arc.net/noise-light.png unchanged. */
export const ArcNoise = React.forwardRef<HTMLDivElement, ArcNoiseProps>(
  ({ opacity = 0.1, tileSize = 220, className, style, ...props }, ref) => (
    <div
      {...props}
      ref={ref}
      data-slot="arc-noise"
      aria-hidden="true"
      className={["arc-noise", className].filter(Boolean).join(" ")}
      style={{
        ...style,
        "--arc-noise-opacity": Number.isFinite(opacity) ? Math.min(1, Math.max(0, opacity)) : 0.1,
        "--arc-noise-tile-size": `${Number.isFinite(tileSize) && tileSize > 0 ? tileSize : 220}px`,
        pointerEvents: "none",
      } as React.CSSProperties}
    />
  )
)
ArcNoise.displayName = "ArcNoise"
