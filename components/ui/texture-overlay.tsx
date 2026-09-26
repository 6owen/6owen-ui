import type { CSSProperties } from "react"
import { cn } from "../lib/utils"
import "./texture-overlay.css"

/*
MIT License

Copyright (c) 2023 Jordan-Gilliam

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
// Adapted from Cult UI. The original gradient geometry and default opacity are preserved.
// https://github.com/nolly-studio/cult-ui/blob/main/apps/www/registry/default/ui/texture-overlay.tsx

export type TextureType =
  | "dots"
  | "grid"
  | "noise"
  | "crosshatch"
  | "diagonal"
  | "scatteredDots"
  | "halftone"
  | "triangular"
  | "chevron"
  | "paperGrain"
  | "horizontalLines"
  | "verticalLines"
  | "none"

export interface TextureOverlayProps {
  texture: TextureType
  /** Overlay opacity from 0 to 1. Defaults to the original full-strength pattern. */
  opacity?: number
  className?: string
  /** Use for blend modes, tinting with a filter, or other decorative adjustments. */
  style?: CSSProperties
}

/** A decorative CSS pattern that fills a positioned parent without intercepting input. */
export function TextureOverlay({ texture, opacity = 1, className, style }: TextureOverlayProps) {
  if (texture === "none") return null

  const finalOpacity = Number.isFinite(opacity) ? Math.max(0, Math.min(1, opacity)) : 1

  return <div
    aria-hidden="true"
    data-slot="texture-overlay"
    data-texture={texture}
    className={cn("texture-overlay", className)}
    style={{ ...style, opacity: finalOpacity, pointerEvents: "none" }}
  />
}
