import type { ComponentProps } from "react"
import "./fan-pattern.css"

// Original SVG: https://codepen.io/editor/pinky-pig/pen/019cfed3-d460-7019-8837-34a2b3bd6316
export type FanPatternProps = ComponentProps<"div"> & { opacity?: number; tileSize?: number; backgroundColor?: string }

export function FanPattern({ children, opacity = .6, tileSize = 56, backgroundColor = "rebeccapurple", className = "", ...props }: FanPatternProps) {
  const size = Number.isFinite(tileSize) ? Math.max(8, Math.min(512, tileSize)) : 56
  return <div data-slot="fan-pattern" className={`fan-pattern ${className}`} {...props}>
    <div aria-hidden="true" className="fan-pattern-surface" style={{
      opacity: Number.isFinite(opacity) ? Math.max(0, Math.min(1, opacity)) : .6,
      backgroundColor, backgroundSize: `${size}px ${size / 2}px`,
    }} />
    <div className="fan-pattern-content">{children}</div>
  </div>
}
