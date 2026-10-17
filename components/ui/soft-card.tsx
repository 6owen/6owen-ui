import * as React from "react"
import { cn } from "../lib/utils"
import "./soft-card.css"

/** The raised surface of Chat Composer's target menu, without menu behavior. */
export const SoftCard = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="soft-card" className={cn("soft-card w-full rounded-xl border p-1 text-sm", className)} {...props} />
)
SoftCard.displayName = "SoftCard"

export const SoftCardHeader = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="soft-card-header" className={cn("soft-card-header flex flex-col gap-1 px-3 pt-3 pb-2", className)} {...props} />
)
SoftCardHeader.displayName = "SoftCardHeader"

export const SoftCardTitle = React.forwardRef<HTMLHeadingElement, React.ComponentPropsWithoutRef<"h3">>(
  ({ className, ...props }, ref) => <h3 ref={ref} data-slot="soft-card-title" className={cn("soft-card-title text-sm leading-5 font-medium", className)} {...props} />
)
SoftCardTitle.displayName = "SoftCardTitle"

export const SoftCardDescription = React.forwardRef<HTMLParagraphElement, React.ComponentPropsWithoutRef<"p">>(
  ({ className, ...props }, ref) => <p ref={ref} data-slot="soft-card-description" className={cn("soft-card-description text-xs leading-5", className)} {...props} />
)
SoftCardDescription.displayName = "SoftCardDescription"

export const SoftCardContent = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="soft-card-content" className={cn("soft-card-content min-w-0 px-3 py-2", className)} {...props} />
)
SoftCardContent.displayName = "SoftCardContent"

export const SoftCardFooter = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="soft-card-footer" className={cn("soft-card-footer flex items-center gap-3 p-3 text-xs", className)} {...props} />
)
SoftCardFooter.displayName = "SoftCardFooter"
