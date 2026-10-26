import { useState } from "react"
import { Sound } from "../ui/sound"
import { PreviewCustomize, PreviewRange } from "./preview-customize"
import styles from "./sound-preview.css"

export default function SoundPreview({ compact = false }: { compact?: boolean }) {
  const [morph, setMorph] = useState(50)
  const [corner, setCorner] = useState(16)
  return <div className={`demo sound-demo${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <div className="sound-preview-stage" onClick={event => event.stopPropagation()}><Sound morph={morph} corner={corner} /></div>
    {!compact && <>
      <p className="sound-preview-hint">Open the player. Try the playback and like controls.</p>
      <PreviewCustomize name="Now Playing">
        <PreviewRange label="Morph" value={morph} min={0} max={100} step={1} onChange={setMorph} />
        <PreviewRange label="Corner" value={corner} min={0} max={32} step={1} suffix="px" onChange={setCorner} />
      </PreviewCustomize>
    </>}
  </div>
}
