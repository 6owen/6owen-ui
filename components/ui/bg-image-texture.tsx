import * as React from "react"
import "./bg-image-texture.css"

export type TextureVariant =
  | "fabric-of-squares"
  | "grid-noise"
  | "inflicted"
  | "debut-light"
  | "groovepaper"
  | "none"

export interface BackgroundImageTextureProps extends React.ComponentPropsWithoutRef<"div"> {
  /** One of Cult UI's five original tiled PNG textures, or no texture. */
  variant?: TextureVariant
  /** Opacity of the decorative texture only, from 0 to 1. */
  opacity?: number
}

/** Cult UI's image textures, bundled into the stylesheet for portable installation. */
export const BackgroundImageTexture = React.forwardRef<HTMLDivElement, BackgroundImageTextureProps>(
  ({ variant = "fabric-of-squares", opacity = 0.5, className, children, ...props }, ref) => {
    const textureOpacity = Number.isFinite(opacity) ? Math.min(1, Math.max(0, opacity)) : 0.5

    // Keep structural bg-* classes intact; Tailwind merging treats them as color utilities.
    return (
      <div ref={ref} data-slot="bg-image-texture" className={["bg-image-texture", className].filter(Boolean).join(" ")} {...props}>
        {variant !== "none" && (
          <div
            aria-hidden="true"
            className="bg-image-texture__layer"
            data-texture={variant}
            style={{ opacity: textureOpacity }}
          />
        )}
        {children != null && <div className="bg-image-texture__content">{children}</div>}
      </div>
    )
  }
)
BackgroundImageTexture.displayName = "BackgroundImageTexture"
