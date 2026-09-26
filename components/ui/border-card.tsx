"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cn } from "../lib/utils"
import "./border-card.css"

/*
MIT License

Copyright (c) 2023 Jordan-Gilliam

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
// Surface, button shadow and cutout paths adapted from Cult UI Popover Form.
// https://github.com/nolly-studio/cult-ui/blob/main/apps/www/registry/default/ui/popover-form.tsx
// The card owns appearance only; compose with Base UI for overlay behavior.

const cutoutFill = "M0 2C0.656613 2 1.30679 2.10346 1.91341 2.30448C2.52005 2.5055 3.07124 2.80014 3.53554 3.17157C3.99982 3.54301 4.36812 3.98396 4.6194 4.46927C4.87067 4.95457 5 5.47471 5 6C5 6.52529 4.87067 7.04543 4.6194 7.53073C4.36812 8.01604 3.99982 8.45699 3.53554 8.82843C3.07124 9.19986 2.52005 9.4945 1.91341 9.69552C1.30679 9.89654 0.656613 10 0 10V6V2Z"
const cutoutStroke = "M1 12V10C2.06087 10 3.07828 9.57857 3.82843 8.82843C4.57857 8.07828 5 7.06087 5 6C5 4.93913 4.57857 3.92172 3.82843 3.17157C3.07828 2.42143 2.06087 2 1 2V0"

function Cutout({ top = false, className }: { top?: boolean; className?: string }) {
  return <svg className={className} width={top ? 22 : 6} height={top ? 11 : 12} viewBox={top ? "0 0 12 6" : "0 0 6 12"} fill="none" aria-hidden="true" focusable="false">
    <g transform={top ? "translate(12 0) rotate(90)" : undefined}>
      <path d={cutoutFill} fill="var(--border-card-frame)" />
      <path d={cutoutStroke} stroke="var(--border-card-border)" strokeWidth={top ? 0.6 : 1} strokeLinejoin="round" />
    </g>
  </svg>
}

export interface BorderCardProps extends React.ComponentPropsWithoutRef<"div"> {
  /** The centered notch is decorative until a control is supplied in topAction. */
  topDetail?: boolean
  /** For example, a Dialog.Close or Popover.Close rendered as BorderCardHandle. */
  topAction?: React.ReactNode
}

export const BorderCard = React.forwardRef<HTMLDivElement, BorderCardProps>(
  ({ className, children, topDetail = false, topAction, ...props }, ref) => <div
    ref={ref} data-slot="border-card" className={cn("border-card relative w-full p-1", className)} {...props}
  >
    <div data-slot="border-card-surface" className="border-card-surface relative flex min-w-0 flex-col">
      {children}
    </div>
    {(topDetail || topAction) && <div className="border-card-top-detail">
      <Cutout top />
      {topAction ?? <svg className="border-card-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 10 4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
    </div>}
  </div>
)
BorderCard.displayName = "BorderCard"

export const BorderCardHeader = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="border-card-header" className={cn("border-card-header flex flex-col gap-1.5 p-3", className)} {...props} />
)
BorderCardHeader.displayName = "BorderCardHeader"

export const BorderCardTitle = React.forwardRef<HTMLHeadingElement, React.ComponentPropsWithoutRef<"h3">>(
  ({ className, ...props }, ref) => <h3 ref={ref} data-slot="border-card-title" className={cn("border-card-title text-sm font-medium", className)} {...props} />
)
BorderCardTitle.displayName = "BorderCardTitle"

export const BorderCardDescription = React.forwardRef<HTMLParagraphElement, React.ComponentPropsWithoutRef<"p">>(
  ({ className, ...props }, ref) => <p ref={ref} data-slot="border-card-description" className={cn("border-card-description text-sm", className)} {...props} />
)
BorderCardDescription.displayName = "BorderCardDescription"

export const BorderCardContent = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="border-card-content" className={cn("border-card-content min-w-0 p-3", className)} {...props} />
)
BorderCardContent.displayName = "BorderCardContent"

export interface BorderCardFooterProps extends React.ComponentPropsWithoutRef<"div"> {
  separator?: boolean
  cutouts?: boolean
}

export const BorderCardFooter = React.forwardRef<HTMLDivElement, BorderCardFooterProps>(
  ({ className, children, separator = true, cutouts = true, ...props }, ref) => <div
    ref={ref} data-slot="border-card-footer" className={cn("border-card-footer relative flex min-h-12 items-center gap-3 px-2.5 py-3", className)} {...props}
  >
    {separator && <div className="border-card-divider" aria-hidden="true" />}
    {cutouts && <>
      <Cutout className="border-card-cutout border-card-cutout-left" />
      <Cutout className="border-card-cutout border-card-cutout-right" />
    </>}
    {children}
  </div>
)
BorderCardFooter.displayName = "BorderCardFooter"

export type BorderCardButtonProps = Omit<ButtonPrimitive.Props, "className"> & { className?: string }

export const BorderCardButton = React.forwardRef<HTMLButtonElement, BorderCardButtonProps>(
  ({ className, type = "button", ...props }, ref) => <ButtonPrimitive ref={ref} type={type} data-slot="border-card-button" className={cn("border-card-button inline-flex h-6 w-26 items-center justify-center rounded-md px-3 text-xs font-semibold", className)} {...props} />
)
BorderCardButton.displayName = "BorderCardButton"

/** Compose with a Base UI Close using render={<BorderCardHandle />}. */
export const BorderCardHandle = React.forwardRef<HTMLButtonElement, BorderCardButtonProps>(
  ({ className, children, type = "button", ...props }, ref) => <ButtonPrimitive ref={ref} type={type} data-slot="border-card-handle" className={cn("border-card-handle", className)} {...props}>
    {children ?? <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 10 4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
  </ButtonPrimitive>
)
BorderCardHandle.displayName = "BorderCardHandle"
