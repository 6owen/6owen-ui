import type { ComponentProps, CSSProperties } from "react"
import "./paper-texture.css"

export type PaperTextureVariant = "rice" | "cotton" | "fine" | "off"

export interface PaperTextureProps extends ComponentProps<"div"> {
  variant?: PaperTextureVariant
  /** Scales both original texture layers from 0 to their full strength. */
  opacity?: number
  animated?: boolean
}

export function PaperTexture({
  variant = "rice",
  opacity = 1,
  animated = true,
  className = "",
  style,
  children,
  ...props
}: PaperTextureProps) {
  const strength = Number.isFinite(opacity) ? Math.max(0, Math.min(1, opacity)) : 1
  return <div {...props} className={`paper-texture ${className}`.trim()} data-slot="paper-texture" data-variant={variant}
    style={{ ...style, "--paper-texture-strength": strength } as CSSProperties}>
    {variant !== "off" && strength > 0 && <span key={variant} aria-hidden="true" className="paper-texture__layer"
      data-animated={animated} />}
    {children}
  </div>
}
