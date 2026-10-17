"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/utils"
import "./zed-button.css"

// Zed's surface treatment, with additional Soft Button color tones.
const coloredSurface = "zed-button-tone bg-(--zed-tone) border-transparent [box-shadow:var(--zed-tone-shadow)] hover:bg-(--zed-tone-hover) hover:shadow-none active:shadow-none disabled:bg-(--zed-tone) disabled:shadow-none"
const zedButtonVariants = cva(
  "zed-button group inline-flex select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-[4px] border text-sm font-normal tracking-tight cursor-pointer lg:active:not-disabled:translate-y-px lg:active:not-disabled:scale-[.99] disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none [&_svg]:size-[1em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-(--zed-accent) border-transparent text-white [box-shadow:var(--zed-primary-shadow)] hover:bg-[hsl(219,93%,35%)] hover:shadow-none active:shadow-none disabled:bg-(--zed-accent) disabled:shadow-none",
        ink: `${coloredSurface} [--zed-tone:var(--zed-ink)] text-(--zed-ink-foreground)`,
        info: `${coloredSurface} [--zed-tone:var(--zed-info)] text-white`,
        warning: `${coloredSurface} [--zed-tone:var(--zed-warning)] text-white`,
        danger: `${coloredSurface} [--zed-tone:var(--zed-danger)] text-white`,
        secondary: "text-(--zed-foreground) border-(--zed-border) bg-(--zed-secondary-bg) hover:bg-(--zed-secondary-hover) [box-shadow:var(--zed-secondary-shadow)] hover:shadow-none disabled:shadow-none",
        ghost: "text-(--zed-foreground) border-transparent bg-transparent hover:bg-(--zed-ghost-hover)",
      },
      size: {
        sm: "h-8 px-2.5 data-kbd:pr-1",
        default: "h-9 px-3 data-kbd:pr-1.5",
      },
      iconPosition: { start: "", end: "" },
      hasIcon: { true: "", false: "" },
    },
    compoundVariants: [
      { size: "sm", hasIcon: true, iconPosition: "start", className: "pl-2 pr-2.5" },
      { size: "sm", hasIcon: true, iconPosition: "end", className: "pl-2.5 pr-2" },
      { size: "default", hasIcon: true, iconPosition: "start", className: "pl-2.5 pr-3" },
      { size: "default", hasIcon: true, iconPosition: "end", className: "pl-3 pr-2" },
    ],
    defaultVariants: { variant: "primary", size: "default", iconPosition: "start", hasIcon: false },
  }
)

type ZedButtonProps = Omit<ButtonPrimitive.Props, "className"> &
  Omit<VariantProps<typeof zedButtonVariants>, "hasIcon"> & {
    className?: string
    icon?: React.ReactNode
    /** A visual hint. The host application owns keyboard shortcut handling. */
    shortcut?: string
  }

const ZedButton = React.forwardRef<HTMLButtonElement, ZedButtonProps>(
  ({ variant = "primary", size = "default", icon, iconPosition = "start", shortcut, className, children, ...props }, ref) => (
    <ButtonPrimitive
      ref={ref}
      data-slot="zed-button"
      data-variant={variant}
      data-size={size}
      data-kbd={shortcut || undefined}
      className={cn(zedButtonVariants({ variant, size, iconPosition, hasIcon: !!icon }), className)}
      {...props}
    >
      {icon && iconPosition === "start" && <span className="inline-flex" aria-hidden="true">{icon}</span>}
      {children}
      {icon && iconPosition === "end" && <span className="inline-flex" aria-hidden="true">{icon}</span>}
      {shortcut && <kbd aria-hidden="true" className="zed-button-kbd hidden h-5 max-w-max items-center gap-0.5 rounded-[2px] border px-1.5 font-mono text-[.6875rem] leading-none sm:flex">{shortcut}</kbd>}
    </ButtonPrimitive>
  )
)
ZedButton.displayName = "ZedButton"

export { ZedButton, zedButtonVariants, type ZedButtonProps }
