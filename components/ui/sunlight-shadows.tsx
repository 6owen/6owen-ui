import type { ComponentProps, CSSProperties } from "react"
import "./sunlight-shadows.css"

export interface SunlightShadowsProps extends ComponentProps<"div"> {
  enabled?: boolean
  animated?: boolean
  /** Shadow opacity between 0 and 1. Evergarden uses 0.1 in light mode. */
  opacity?: number
  shadowColor?: string
}

export function SunlightShadows({
  enabled = true,
  animated = true,
  opacity = .1,
  shadowColor,
  className = "",
  children,
  ...props
}: SunlightShadowsProps) {
  const strength = Number.isFinite(opacity) ? Math.max(0, Math.min(1, opacity)) : .1
  return <div {...props} className={`sunlight-shadows ${className}`.trim()} data-slot="sunlight-shadows">
    <div className="sunlight-shadows__overlay" aria-hidden="true" data-enabled={enabled} data-animated={animated}
      style={{ "--sunlight-opacity": strength, "--sunlight-custom-color": shadowColor } as CSSProperties}
      data-custom-color={Boolean(shadowColor)}>
      <span className="sunlight-shadows__sweep sunlight-shadows__sweep--near">
        <span className="sunlight-shadows__layer" />
      </span>
      <span className="sunlight-shadows__sweep sunlight-shadows__sweep--far">
        <span className="sunlight-shadows__layer" />
      </span>
    </div>
    {children}
  </div>
}
