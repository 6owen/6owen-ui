"use client"

import * as React from "react"
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cn } from "../lib/utils"
import "./texture-card.css"

/*
MIT License

Copyright (c) 2023 Jordan-Gilliam

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
// Original TextureCardStyled surface from Cult UI, with scoped theme tokens.
// https://github.com/nolly-studio/cult-ui/blob/main/apps/www/registry/default/ui/texture-card.tsx

export const TextureCard = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, children, ...props }, ref) => <div ref={ref} data-slot="texture-card" className={cn("texture-card w-full", className)} {...props}>
    <div className="texture-card-rim texture-card-rim-1">
      <div className="texture-card-rim texture-card-rim-2">
        <div className="texture-card-rim texture-card-rim-3">
          <div data-slot="texture-card-surface" className="texture-card-surface min-w-0">
            {children}
          </div>
        </div>
      </div>
    </div>
  </div>
)
TextureCard.displayName = "TextureCard"

/** Upstream demo name; both exports use the same original 24px surface. */
export const TextureCardStyled = TextureCard

export const TextureCardHeader = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="texture-card-header" className={cn("texture-card-header flex flex-col gap-1.5 px-6 py-4 first:pt-6 last:pb-6", className)} {...props} />
)
TextureCardHeader.displayName = "TextureCardHeader"

export const TextureCardTitle = React.forwardRef<HTMLHeadingElement, React.ComponentPropsWithoutRef<"h3">>(
  ({ className, ...props }, ref) => <h3 ref={ref} data-slot="texture-card-title" className={cn("texture-card-title text-lg leading-tight font-semibold", className)} {...props} />
)
TextureCardTitle.displayName = "TextureCardTitle"

export const TextureCardDescription = React.forwardRef<HTMLParagraphElement, React.ComponentPropsWithoutRef<"p">>(
  ({ className, ...props }, ref) => <p ref={ref} data-slot="texture-card-description" className={cn("texture-card-description text-sm leading-6", className)} {...props} />
)
TextureCardDescription.displayName = "TextureCardDescription"

export const TextureCardContent = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="texture-card-content" className={cn("texture-card-content min-w-0 px-6 py-4", className)} {...props} />
)
TextureCardContent.displayName = "TextureCardContent"

export const TextureCardFooter = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} data-slot="texture-card-footer" className={cn("texture-card-footer flex items-center justify-between gap-2 px-6 py-4", className)} {...props} />
)
TextureCardFooter.displayName = "TextureCardFooter"

export type TextureSeparatorProps = Omit<SeparatorPrimitive.Props, "className"> & { className?: string }

export const TextureSeparator = React.forwardRef<HTMLDivElement, TextureSeparatorProps>(
  ({ className, ...props }, ref) => <SeparatorPrimitive ref={ref} data-slot="texture-separator" className={cn("texture-separator", className)} {...props} />
)
TextureSeparator.displayName = "TextureSeparator"

export default TextureCard
