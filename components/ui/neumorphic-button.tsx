"use client"

import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { forwardRef } from "react"
import { cn } from "../lib/utils"
import "./neumorphic-button.css"

// Original: https://codepen.io/pinky-pig/pen/ZEqQLpd
// Copyright (c) 2026 pinky-pig. MIT; see pinky-pig-button.LICENSE.txt.
const neumorphicButtonVariants = cva("neumorphic-button inline-flex shrink-0 items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-50", {
  variants: { size: { sm: "neumorphic-button-sm", default: "neumorphic-button-default" } },
  defaultVariants: { size: "default" },
})

export type NeumorphicButtonProps = Omit<ButtonPrimitive.Props, "className"> &
  VariantProps<typeof neumorphicButtonVariants> & { className?: string }

const NeumorphicButton = forwardRef<HTMLButtonElement, NeumorphicButtonProps>(
  ({ children, className, size = "default", ...props }, ref) => (
    <ButtonPrimitive ref={ref} data-slot="neumorphic-button" data-size={size}
      className={cn(neumorphicButtonVariants({ size }), className)} {...props}>
      <span className="neumorphic-button-border">
        <span className="neumorphic-button-content">{children}</span>
      </span>
    </ButtonPrimitive>
  ),
)
NeumorphicButton.displayName = "NeumorphicButton"
export { NeumorphicButton, neumorphicButtonVariants }
