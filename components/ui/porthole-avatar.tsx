"use client"

import { forwardRef, useState } from "react"
import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react"
import "./porthole-avatar.css"

export type PortholeAvatarProps = Omit<ComponentPropsWithoutRef<"span">, "children"> & {
  src?: string
  name?: string
  alt?: string
  /** Height in pixels. The original 66 × 88 frame has a 3:4 aspect ratio. */
  size?: number
  glass?: boolean
  loading?: boolean
  objectPosition?: string
  fallback?: ReactNode
}

/** Inset porthole portrait with a beveled frame and optional glass. */
export const PortholeAvatar = forwardRef<HTMLSpanElement, PortholeAvatarProps>(function PortholeAvatar({
  src = "", name = "", alt, size = 88, glass = true, loading = false, objectPosition = "center",
  fallback, className = "", style, ...props
}, ref) {
  const source = src.trim()
  const height = Math.max(24, Number.isFinite(size) ? size : 88)
  const [image, setImage] = useState<{ source: string; status: "loaded" | "error" }>({ source: "", status: "error" })
  const status = loading ? "loading" : !source ? "empty" : image.source === source ? image.status : "loading"
  const label = props["aria-label"] ?? alt ?? (name || "Avatar")
  const initials = name.trim().split(/\s+/).slice(0, 2).map(word => Array.from(word)[0] || "").join("").toUpperCase()
  return <span {...props} ref={ref} className={`porthole-avatar ${className}`} data-slot="porthole-avatar" data-status={status}
    role={props.role ?? (label ? "img" : undefined)} aria-label={label || undefined} aria-hidden={!label || props["aria-hidden"]} aria-busy={status === "loading" || undefined}
    style={{ "--porthole-avatar-height": `${height}px`, "--porthole-avatar-inset": `${height * 5 / 88}px`, ...style } as CSSProperties}>
    <span className="porthole-avatar-window">
      <span className="porthole-avatar-placeholder" aria-hidden="true">{status !== "loading" && status !== "loaded" ? fallback ?? initials : null}</span>
      {source && <img key={source} className="porthole-avatar-image" src={source} alt="" aria-hidden="true" draggable={false}
        style={{ objectPosition, opacity: status === "loaded" ? 1 : 0 }}
        onLoad={() => setImage({ source, status: "loaded" })} onError={() => setImage({ source, status: "error" })} />}
      {glass && <><span className="porthole-avatar-glass" aria-hidden="true" /><span className="porthole-avatar-rim" aria-hidden="true" /></>}
    </span>
  </span>
})
