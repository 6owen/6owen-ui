"use client"

// Adapted from Postly's shared gallery and Cali's photo wall. See zoom-gallery/SOURCES.md.
import type { CSSProperties, HTMLAttributes } from "react"
import { ZoomImage } from "./zoom-gallery/zoom-image"
import "./zoom-gallery.css"

export { ZoomImage, type ZoomImageProps } from "./zoom-gallery/zoom-image"

export interface ZoomGalleryImage {
  id: string
  /** Lightweight thumbnail shown in the gallery. */
  src: string
  /** Original image, requested only after activation. */
  fullSrc: string
  /** Intrinsic dimensions of the original image. */
  width: number
  height: number
  alt: string
  title?: string
}

export interface ZoomGalleryProps extends HTMLAttributes<HTMLDivElement> {
  images: readonly ZoomGalleryImage[]
  columns?: 2 | 3 | 4
  gap?: number
  tilt?: boolean
  showCaptions?: boolean
  /** Optional dedicated overlay root, including a root inside Shadow DOM. */
  portalContainer?: HTMLElement | null
}

function photoTilt(id: string) {
  let hash = 0
  for (let index = 0; index < id.length; index++) hash = (hash * 31 + id.charCodeAt(index)) | 0
  return ((Math.abs(hash) % 401) - 200) / 200
}

/** A responsive photo wall: thumbnails in the grid, originals in the lightbox. */
export function ZoomGallery({ images, columns = 3, gap = 12, tilt = true, showCaptions = true,
  portalContainer, className = "", style, "aria-label": label = "Photo gallery", ...props }: ZoomGalleryProps) {
  return <div {...props} className={`zoom-gallery ${className}`} aria-label={label}
    style={{ "--zoom-gallery-columns": columns, "--zoom-gallery-gap": `${Math.max(0, gap)}px`, ...style } as CSSProperties}>
    {images.length ? <div className="zoom-gallery-grid">
      {images.map((image, index) => <figure key={image.id} className="zoom-gallery-print" style={{
        "--zoom-gallery-tilt": `${tilt ? photoTilt(image.id).toFixed(2) : 0}deg`,
        "--zoom-gallery-delay": `${120 + Math.abs(index - (images.length - 1) / 2) * 50}ms`,
      } as CSSProperties}>
        <ZoomImage src={image.src} fullSrc={image.fullSrc} width={image.width} height={image.height}
          alt={image.alt} portalContainer={portalContainer} caption={showCaptions ? <>
            <span>{image.title || image.alt}</span><span>{String(index + 1).padStart(2, "0")} / {images.length}</span>
          </> : undefined} />
      </figure>)}
    </div> : <p className="zoom-gallery-empty">No photos yet.</p>}
  </div>
}
