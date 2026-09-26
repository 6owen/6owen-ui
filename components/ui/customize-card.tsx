import * as React from "react"
import { cn } from "../lib/utils"
import "./customize-card.css"

/** The compact Customize surface used by the library's Silk controls. */
export const CustomizeCard = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="customize-card" className={cn("customize-card w-full rounded-xl border p-1", className)} {...props} />
)
CustomizeCard.displayName = "CustomizeCard"

export const CustomizeCardHeader = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="customize-card-header" className={cn("customize-card-header mb-1 flex flex-col gap-1 px-3 py-2", className)} {...props} />
)
CustomizeCardHeader.displayName = "CustomizeCardHeader"

export const CustomizeCardTitle = React.forwardRef<HTMLHeadingElement, React.ComponentPropsWithoutRef<"h3">>(
  ({ className, ...props }, ref) => <h3 ref={ref} data-slot="customize-card-title" className={cn("customize-card-title text-sm leading-5 font-semibold", className)} {...props} />
)
CustomizeCardTitle.displayName = "CustomizeCardTitle"

export const CustomizeCardDescription = React.forwardRef<HTMLParagraphElement, React.ComponentPropsWithoutRef<"p">>(
  ({ className, ...props }, ref) => <p ref={ref} data-slot="customize-card-description" className={cn("customize-card-description text-xs leading-5", className)} {...props} />
)
CustomizeCardDescription.displayName = "CustomizeCardDescription"

export const CustomizeCardContent = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="customize-card-content" className={cn("customize-card-content min-w-0 rounded-xl border p-3", className)} {...props} />
)
CustomizeCardContent.displayName = "CustomizeCardContent"

export const CustomizeCardFooter = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="customize-card-footer" className={cn("customize-card-footer flex items-center gap-3 px-3 py-2", className)} {...props} />
)
CustomizeCardFooter.displayName = "CustomizeCardFooter"
