"use client"

import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { forwardRef } from "react"
import { cn } from "../lib/utils"
import "./neumorphic-button.css"

// Original: https://codepen.io/pinky-pig/pen/ZEqQLpd
// Copyright (c) 2026 pinky-pig. MIT; see pinky-pig-button.LICENSE.txt.
const neumorphicButtonVariants = cva("neumorphic-button inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap", {
  variants: {
    variant: {
      primary: "neumorphic-button-primary", ink: "neumorphic-button-ink", info: "neumorphic-button-info",
      warning: "neumorphic-button-warning", danger: "neumorphic-button-danger", secondary: "neumorphic-button-secondary",
      ghost: "neumorphic-button-plain neumorphic-button-ghost", outline: "neumorphic-button-plain neumorphic-button-outline",
      selected: "neumorphic-button-selected", icon: "neumorphic-button-plain neumorphic-button-icon-only",
      dashed: "neumorphic-button-plain neumorphic-button-dashed", default: "neumorphic-button-secondary",
    },
    size: {
      sm: "neumorphic-button-sm", md: "neumorphic-button-md", lg: "neumorphic-button-lg", default: "neumorphic-button-md",
      "icon-sm": "neumorphic-button-sm neumorphic-button-square", icon: "neumorphic-button-md neumorphic-button-square",
      "icon-lg": "neumorphic-button-lg neumorphic-button-square", original: "neumorphic-button-original",
    },
  },
  defaultVariants: { variant: "primary", size: "md" },
})

export type NeumorphicButtonProps = Omit<ButtonPrimitive.Props, "className"> &
  VariantProps<typeof neumorphicButtonVariants> & { className?: string }

const NeumorphicButton = forwardRef<HTMLButtonElement, NeumorphicButtonProps>(
  ({ children, className, variant = "primary", size = "md", ...props }, ref) => (
    <ButtonPrimitive ref={ref} data-slot="neumorphic-button" data-variant={variant} data-size={size}
      className={cn(neumorphicButtonVariants({ variant, size }), className)} {...props}>
      <span className="neumorphic-button-border"><span className="neumorphic-button-content">{children}</span></span>
    </ButtonPrimitive>
  ),
)
NeumorphicButton.displayName = "NeumorphicButton"
export { NeumorphicButton, neumorphicButtonVariants }
