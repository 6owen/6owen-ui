import type { ComponentProps } from "react"
import "./laper-paper.css"

// Original paper image and overlay styles from https://laper.ai/.
// The site's persistent image URL replaces its session-local blob URL.
export type LaperPaperProps = ComponentProps<"div"> & { opacity?: number }

export function LaperPaper({ children, className = "", opacity = .35, ...props }: LaperPaperProps) {
  return <div data-slot="laper-paper" className={`laper-paper ${className}`} {...props}>
    <div aria-hidden="true" className="laper-paper-texture"
      style={{ opacity: Number.isFinite(opacity) ? Math.max(0, Math.min(1, opacity)) : .35 }} />
    <div className="laper-paper-content">{children}</div>
  </div>
}
