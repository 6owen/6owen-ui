import type { HTMLAttributes } from "react"
import "./pad.css"

export interface PadProps extends HTMLAttributes<HTMLDivElement> {
  /** Image shown on the pad screen when children are not provided. */
  src?: string
  alt?: string
}

/** Static tablet frame adapted from the user's ContainerScroll card. */
export function Pad({ src, alt = "", children, className = "", ...props }: PadProps) {
  return <div {...props} className={`pad ${className}`.trim()}>
    <div className="pad__screen">
      {children ?? (src ? <img src={src} alt={alt} draggable={false} /> : null)}
    </div>
  </div>
}
