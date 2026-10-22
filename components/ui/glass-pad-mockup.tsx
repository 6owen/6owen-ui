import type { HTMLAttributes } from "react"
import "./glass-pad-mockup.css"

export interface GlassPadMockupProps extends HTMLAttributes<HTMLDivElement> {
  /** Image shown on the pad screen when children are not provided. */
  src?: string
  alt?: string
}

/** Landscape tablet with the same glass shell layers as Glass Phone Mockup. */
export function GlassPadMockup({ src, alt = "", children, className = "", ...props }: GlassPadMockupProps) {
  return <div {...props} className={`glass-pad-mockup ${className}`.trim()}>
    <div className="glass-pad-mockup__device">
      <div className="glass-pad-mockup__screen">
        {children ?? (src ? <img src={src} alt={alt} draggable={false} /> : null)}
      </div>
      <span className="glass-pad-mockup__rim" aria-hidden="true" />
    </div>
  </div>
}
