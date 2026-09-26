"use client"

import { useId, type ComponentProps } from "react"
import "./black-paper.css"

// https://codepen.io/pinky-pig/pen/vYRMdgR — original rough-paper SVG and colors.
export type BlackPaperProps = ComponentProps<"div"> & { opacity?: number }

export function BlackPaper({ children, className = "", opacity = 0.18, ...props }: BlackPaperProps) {
  const filterId = `rough-paper-${useId().replace(/:/g, "")}`
  return <div data-slot="black-paper" className={`black-paper ${className}`} {...props}>
    <svg className="black-paper-texture" aria-hidden="true" focusable="false" width="100%" height="100%"
      style={{ opacity: Number.isFinite(opacity) ? Math.max(0, Math.min(1, opacity)) : 0.18 }}>
      <defs><filter id={filterId}>
        <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="5" result="noise" />
        <feDiffuseLighting in="noise" lightingColor="#080808" surfaceScale="5">
          <feDistantLight azimuth="75" elevation="20" />
        </feDiffuseLighting>
      </filter></defs>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} />
    </svg>
    <div className="black-paper-content">{children}</div>
  </div>
}
