import { useState } from "react"
import { GalleryFolder, type GalleryFolderItem } from "../ui/gallery-folder"
import { PreviewChoice, PreviewCustomize, PreviewToggle } from "./preview-customize"
import styles from "./gallery-folder-preview.css"

const items: GalleryFolderItem[] = [
  { id: "react", src: "./assets/gallery-folder/react.svg", width: 21, height: 18.9 },
  { id: "vue", src: "./assets/gallery-folder/vue.svg", width: 24, height: 24 },
  { id: "claude", src: "./assets/gallery-folder/claude.svg", width: 112, height: 24 },
]
const colors = { blue: "#59b0d8", violet: "#a28bd4", rose: "#df879c", amber: "#d9ac5c" }

export default function GalleryFolderPreview({ compact = false }: { compact?: boolean }) {
  const [color, setColor] = useState<keyof typeof colors>("blue")
  const [expanded, setExpanded] = useState(false)
  const [showPreviews, setShowPreviews] = useState(true)
  const [disabled, setDisabled] = useState(false)
  return <div className={`demo gallery-folder-demo${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <div className="gallery-folder-preview-stage" onClick={event => { if (!compact) event.stopPropagation() }}>
      <GalleryFolder items={compact ? items.slice(0, 2) : items} color={colors[color]} size={compact ? 72 : 96}
        expanded={compact ? undefined : expanded ? true : undefined} showPreviews={showPreviews} disabled={disabled} />
    </div>
    {!compact && <>
      <p className="gallery-folder-preview-hint">Hover or focus to peek inside.</p>
      <PreviewCustomize name="Gallery Folder">
        <PreviewChoice label="Color" value={color} options={Object.keys(colors).map(value => ({ value, label: value[0].toUpperCase() + value.slice(1) }))} onChange={value => setColor(value as keyof typeof colors)} />
        <PreviewToggle label="Keep open" checked={expanded} onChange={setExpanded} />
        <PreviewToggle label="Show stickers" checked={showPreviews} onChange={setShowPreviews} />
        <PreviewToggle label="Disabled" checked={disabled} onChange={setDisabled} />
      </PreviewCustomize>
    </>}
  </div>
}
