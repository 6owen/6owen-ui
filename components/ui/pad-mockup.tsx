import type { HTMLAttributes } from "react"
import "./pad-mockup.css"

export interface PadMockupProps extends HTMLAttributes<HTMLDivElement> {
  /** Image shown on the pad screen when children are not provided. */
  src?: string
  alt?: string
}

/** Static tablet frame adapted from the user's ContainerScroll card. */
export function PadMockup({ src, alt = "", children, className = "", ...props }: PadMockupProps) {
  return <div {...props} className={`pad-mockup ${className}`.trim()}>
    <div className="pad-mockup__screen">
      {children ?? (src ? <img src={src} alt={alt} draggable={false} /> : null)}
    </div>
  </div>
}
