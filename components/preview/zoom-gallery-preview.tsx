import { useContext, useState } from "react"
import { ZoomGallery, type ZoomGalleryImage } from "../ui/zoom-gallery"
import { PreviewSelectPortalContext } from "./preview-select-context"
import { PreviewChoice, PreviewCustomize, PreviewRange, PreviewToggle } from "./preview-customize"
import styles from "./zoom-gallery-preview.css"

const photos = [
  { id: "village", title: "Color on the coast", alt: "Colorful houses above the Italian coast", width: 2400, height: 3613 },
  { id: "ocean", title: "At sea level", alt: "A close view of rolling blue ocean waves", width: 2400, height: 1600 },
  { id: "architecture", title: "Lines in the sky", alt: "An angular white museum and its glass facade", width: 2400, height: 1600 },
  { id: "forest", title: "A quiet path", alt: "Sunlight falling through a forest onto a winding path", width: 2400, height: 1598 },
  { id: "lake", title: "Into the mountains", alt: "The bow of a wooden boat on a turquoise mountain lake", width: 2400, height: 1600 },
  { id: "valley", title: "Last light", alt: "Pink evening light on mountains reflected in a blue alpine lake", width: 2400, height: 1600 },
].map(photo => ({ ...photo, src: `./assets/zoom-gallery/${photo.id}-thumb.webp`, fullSrc: `./assets/zoom-gallery/${photo.id}-full.webp` })) satisfies ZoomGalleryImage[]

export default function ZoomGalleryPreview({ compact = false }: { compact?: boolean }) {
  const portalContainer = useContext(PreviewSelectPortalContext)
  const [columns, setColumns] = useState<2 | 3 | 4>(3)
  const [gap, setGap] = useState(12)
  const [tilt, setTilt] = useState(true)
  const [captions, setCaptions] = useState(true)
  return <div className={`demo zoom-gallery-demo${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <ZoomGallery images={compact ? photos.slice(0, 3) : photos} portalContainer={portalContainer}
      columns={compact ? 3 : columns} gap={gap} tilt={tilt} showCaptions={captions} />
    {!compact && <>
      <p className="zoom-gallery-preview-hint">Click a photo to see the original.</p>
      <PreviewCustomize name="Zoom Gallery">
        <PreviewChoice label="Columns" value={String(columns)} options={[2, 3, 4].map(value => ({ value: String(value), label: String(value) }))} onChange={value => setColumns(Number(value) as 2 | 3 | 4)} />
        <PreviewRange label="Gap" value={gap} min={4} max={24} step={1} suffix="px" onChange={setGap} />
        <PreviewToggle label="Print tilt" checked={tilt} onChange={setTilt} />
        <PreviewToggle label="Captions" checked={captions} onChange={setCaptions} />
      </PreviewCustomize>
    </>}
  </div>
}
