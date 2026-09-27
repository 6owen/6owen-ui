"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/utils"
import "./capsule-button.css"

/** Original glass surface, extended with Cromma-style semantic variants. */
export const capsuleButtonVariants = cva("capsule-button inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap rounded-full font-medium no-underline", {
  variants: {
    variant: {
      primary: "capsule-button-primary", ink: "capsule-button-ink", info: "capsule-button-info",
      warning: "capsule-button-warning", danger: "capsule-button-danger", secondary: "capsule-button-secondary",
      ghost: "capsule-button-plain capsule-button-ghost", outline: "capsule-button-plain capsule-button-outline",
      selected: "capsule-button-selected", icon: "capsule-button-plain capsule-button-icon-only",
      dashed: "capsule-button-plain capsule-button-dashed", glass: "capsule-button-glass",
      // Existing consumers keep the original transparent surfaces.
      default: "capsule-button-glass", dark: "capsule-button-ink",
    },
    size: {
      sm: "capsule-button-sm", md: "capsule-button-md", lg: "capsule-button-lg", default: "capsule-button-md",
      "icon-sm": "capsule-button-sm capsule-button-square", icon: "capsule-button-md capsule-button-square",
      "icon-lg": "capsule-button-lg capsule-button-square",
    },
  },
  defaultVariants: { variant: "primary", size: "md" },
})

export type CapsuleButtonProps = Omit<ButtonPrimitive.Props, "className"> &
  VariantProps<typeof capsuleButtonVariants> & { className?: string }

export const CapsuleButton = React.forwardRef<HTMLButtonElement, CapsuleButtonProps>(function CapsuleButton(
  { className, variant = "primary", size = "md", ...props }, ref,
) {
  return <ButtonPrimitive ref={ref} data-slot="capsule-button" data-variant={variant} data-size={size}
    className={cn(capsuleButtonVariants({ variant, size }), className)} {...props} />
})
