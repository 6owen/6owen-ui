import * as React from "react"
import { cn } from "../lib/utils"
import "./cromma-card.css"

/** The raised surface of Cromma Composer's target menu, without menu behavior. */
export const CrommaCard = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="cromma-card" className={cn("cromma-card w-full rounded-xl border p-1 text-sm", className)} {...props} />
)
CrommaCard.displayName = "CrommaCard"

export const CrommaCardHeader = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="cromma-card-header" className={cn("cromma-card-header flex flex-col gap-1 px-3 pt-3 pb-2", className)} {...props} />
)
CrommaCardHeader.displayName = "CrommaCardHeader"

export const CrommaCardTitle = React.forwardRef<HTMLHeadingElement, React.ComponentPropsWithoutRef<"h3">>(
  ({ className, ...props }, ref) => <h3 ref={ref} data-slot="cromma-card-title" className={cn("cromma-card-title text-sm leading-5 font-medium", className)} {...props} />
)
CrommaCardTitle.displayName = "CrommaCardTitle"

export const CrommaCardDescription = React.forwardRef<HTMLParagraphElement, React.ComponentPropsWithoutRef<"p">>(
  ({ className, ...props }, ref) => <p ref={ref} data-slot="cromma-card-description" className={cn("cromma-card-description text-xs leading-5", className)} {...props} />
)
CrommaCardDescription.displayName = "CrommaCardDescription"

export const CrommaCardContent = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="cromma-card-content" className={cn("cromma-card-content min-w-0 px-3 py-2", className)} {...props} />
)
CrommaCardContent.displayName = "CrommaCardContent"

export const CrommaCardFooter = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="cromma-card-footer" className={cn("cromma-card-footer flex items-center gap-3 p-3 text-xs", className)} {...props} />
)
CrommaCardFooter.displayName = "CrommaCardFooter"
