"use client"

import { forwardRef } from "react"
import type { ComponentPropsWithoutRef } from "react"
import "./game-button.css"

export type GameButtonVariant = "primary" | "ink" | "jade" | "danger"
export type GameButtonSize = "sm" | "md" | "lg"
export type GameButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: GameButtonVariant
  size?: GameButtonSize
  loading?: boolean
}

/** Shallow game-button surface with a pressed edge and sheen. */
export const GameButton = forwardRef<HTMLButtonElement, GameButtonProps>(function GameButton({
  variant = "primary", size = "md", loading = false, disabled = false,
  type = "button", className = "", children, "aria-disabled": ariaDisabled, ...props
}, ref) {
  const inactive = disabled || loading || ariaDisabled === true || ariaDisabled === "true"
  return <button {...props} ref={ref} type={type} className={`game-button ${className}`}
    data-slot="game-button" data-variant={variant} data-size={size} data-loading={loading}
    disabled={inactive} aria-disabled={inactive || undefined} aria-busy={loading || undefined}>
    <span className="game-button-content">
      {loading && <svg className="game-button-spinner" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" /></svg>}
      <span className="game-button-label">{children}</span>
    </span>
  </button>
})
