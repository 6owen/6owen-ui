import { useState } from "react"
import { GlassPhoneMockup } from "../ui/glass-phone-mockup"
import { PreviewCustomize, PreviewRange } from "./preview-customize"
import styles from "./glass-phone-mockup-preview.css"

export default function GlassPhoneMockupPreview({ compact = false }: { compact?: boolean }) {
  const [width, setWidth] = useState(320)
  return <div className={`demo glass-phone-preview${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <div className="glass-phone-preview-stage" onClick={event => { if (!compact) event.stopPropagation() }}>
      <GlassPhoneMockup phoneWidth={compact ? 116 : width} />
    </div>
    {!compact && <>
      <PreviewCustomize name="Glass Phone Mockup">
        <PreviewRange label="Phone width" value={width} min={220} max={400} step={10} suffix="px" onChange={setWidth} />
      </PreviewCustomize>
    </>}
  </div>
}
