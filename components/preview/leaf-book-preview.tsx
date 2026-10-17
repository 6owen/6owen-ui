import { useState } from "react"
import { LeafBook, type LeafBookBinding, type LeafBookStaging } from "../ui/leaf-book"
import { PreviewCustomize, PreviewChoice, PreviewRange, PreviewToggle } from "./preview-customize"
import { summerEdition } from "./leaf-book-data"
import styles from "./leaf-book-preview.css"

export default function LeafBookPreview({ compact = false }: { compact?: boolean }) {
  const [binding, setBinding] = useState<LeafBookBinding>("hardcover")
  const [staging, setStaging] = useState<LeafBookStaging>("gallery")
  const [sound, setSound] = useState(false)
  const [volume, setVolume] = useState(.65)
  const [shadowDepth, setShadowDepth] = useState(.45)
  const [shadowBlur, setShadowBlur] = useState(.65)
  return <div className={`demo leaf-book-demo${compact ? " compact" : ""}`} onClick={event => event.stopPropagation()}>
    <style>{styles}</style>
    <LeafBook {...summerEdition} controls={!compact} binding={binding} staging={staging} sound={sound} volume={volume} shadowDepth={shadowDepth} shadowBlur={shadowBlur} />
    {!compact && <PreviewCustomize name="Leaf Book">
      <PreviewChoice label="Binding" value={binding} onChange={value => setBinding(value as LeafBookBinding)} options={[{ value: "hardcover", label: "Hardcover" }, { value: "softcover", label: "Softcover" }, { value: "magazine", label: "Magazine" }]} />
      <PreviewChoice label="Lighting" value={staging} onChange={value => setStaging(value as LeafBookStaging)} options={[{ value: "gallery", label: "Gallery" }, { value: "archive", label: "Archive" }, { value: "night", label: "Night" }]} />
      <PreviewToggle label="Sound" checked={sound} onChange={setSound} />
      <PreviewRange label="Shadow" value={shadowDepth} min={0} max={1} step={.05} onChange={setShadowDepth} />
      <PreviewRange label="Softness" value={shadowBlur} min={0} max={1} step={.05} onChange={setShadowBlur} />
      <PreviewRange label="Volume" value={volume} min={0} max={1} step={.05} onChange={setVolume} />
    </PreviewCustomize>}
  </div>
}
