"use client"

import { useId, type ComponentProps } from "react"
import "./svg-paper.css"

// https://codepen.io/pinky-pig/pen/bGvydEm — original SVG filter parameters.
export type SvgPaperProps = ComponentProps<"div"> & { opacity?: number }

export function SvgPaper({ children, className = "", opacity = 1, ...props }: SvgPaperProps) {
  const filterId = `paper-${useId().replace(/:/g, "")}`
  return <div data-slot="svg-paper" className={`svg-paper ${className}`} {...props}>
    <svg className="svg-paper-texture" aria-hidden="true" focusable="false" width="100%" height="100%"
      style={{ opacity: Number.isFinite(opacity) ? Math.max(0, Math.min(1, opacity)) : 1 }}>
      <defs><filter id={filterId} x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="5" result="noise" />
        <feDiffuseLighting in="noise" lightingColor="white" surfaceScale="2">
          <feDistantLight azimuth="45" elevation="70" />
        </feDiffuseLighting>
      </filter></defs>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} fill="none" />
    </svg>
    <div className="svg-paper-content">{children}</div>
  </div>
}
