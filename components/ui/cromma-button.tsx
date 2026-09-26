"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/utils"
import "./cromma-button.css"

// Variants, dimensions and surface treatments extracted from cromma.ai.
const emphasis = "group relative overflow-hidden bg-(--btn-emphasis-bg) ring ring-(--btn-emphasis-ring) shadow-xs border-0 enabled:hover:scale-[1.01] enabled:active:scale-[.98] ease-[cubic-bezier(.22,.8,.36,1)]"
const crommaButtonVariants = cva(
  "cromma-button isolate inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-2xl transition-[background-color,box-shadow,transform,color,border-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: `${emphasis} text-primary-foreground`,
        ink: `${emphasis} text-background`,
        info: `${emphasis} text-info-foreground`,
        warning: `${emphasis} text-warning-foreground`,
        danger: `${emphasis} text-destructive-foreground`,
        secondary: "cromma-tag border-0 relative overflow-hidden",
        ghost: "bg-transparent shadow-none! border-0 text-foreground hover:bg-accent",
        outline: "bg-transparent text-foreground border border-border hover:border-primary hover:text-primary shadow-none!",
        selected: "bg-sidebar-accent text-foreground border-0 shadow-none!",
        icon: "bg-transparent shadow-none! p-0 size-7 text-foreground hover:text-primary",
        dashed: "bg-transparent text-muted-foreground border border-dashed border-border shadow-none! hover:border-primary/50 hover:text-foreground disabled:hover:border-border disabled:hover:text-muted-foreground",
      },
      size: {
        small: "h-7 gap-1.5 text-[.8125rem] font-medium px-3 [&_svg]:size-3.5",
        medium: "h-8 gap-2 text-[.875rem] font-medium px-4 [&_svg]:size-4",
        large: "h-9 xl:h-10 gap-2 text-[.875rem] font-medium px-4 xl:px-5 [&_svg]:size-4",
      },
      round: { true: "aspect-square rounded-full p-0", false: "" },
    },
    compoundVariants: [
      { variant: ["primary", "ink", "info", "warning", "danger"], size: "small", className: "h-[26px] my-px" },
      { variant: ["primary", "ink", "info", "warning", "danger"], size: "medium", className: "h-[30px] my-px" },
      { variant: ["primary", "ink", "info", "warning", "danger"], size: "large", className: "h-[34px] xl:h-[38px] my-px" },
      { variant: "icon", className: "size-7 p-0" },
    ],
    defaultVariants: { variant: "primary", size: "small", round: false },
  }
)

const tones = {
  primary: ["var(--primary)", 30, 15],
  ink: ["var(--foreground)", 12, 6],
  info: ["var(--info)", 30, 15],
  warning: ["var(--warning)", 30, 15],
  danger: ["var(--destructive)", 30, 15],
} as const

type CrommaButtonProps = Omit<ButtonPrimitive.Props, "className"> &
  VariantProps<typeof crommaButtonVariants> & { className?: string }

function CrommaButton({ className, variant = "primary", size = "small", round = false, style, children, ...props }: CrommaButtonProps) {
  const tone = variant && variant in tones ? tones[variant as keyof typeof tones] : undefined
  const surface = tone ? {
    "--btn-emphasis-ring": `color-mix(in oklch, ${tone[0]}, black 10%)`,
    "--btn-emphasis-bg": `color-mix(in oklch, ${tone[0]}, white ${tone[1]}%)`,
    "--btn-emphasis-from": `color-mix(in oklch, ${tone[0]}, white ${tone[2]}%)`,
    "--btn-emphasis-to": tone[0],
  } as React.CSSProperties : undefined

  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(crommaButtonVariants({ variant, size, round }), className)}
      style={{ ...surface, ...style }}
      {...props}
    >
      {tone && <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] [corner-shape:inherit] bg-linear-to-b from-(--btn-emphasis-from) to-(--btn-emphasis-to) shadow-[inset_0_1px_0_0_var(--btn-emphasis-bg)] transition-colors duration-150 group-hover:from-(--btn-emphasis-bg)" />}
      <span className="relative flex items-center justify-center gap-[inherit]">{children}</span>
    </ButtonPrimitive>
  )
}

export { CrommaButton, crommaButtonVariants, type CrommaButtonProps }
