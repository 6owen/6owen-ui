import { useState } from "react"
import { Compare } from "../ui/image-compare"
import { PreviewCustomize, PreviewRange, PreviewToggle } from "./preview-customize"
import styles from "./image-compare-preview.css"

export default function ImageComparePreview({ compact = false }: { compact?: boolean }) {
  const [labels, setLabels] = useState(true)
  const [corner, setCorner] = useState(20)

  return <div className={`demo image-compare-demo${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <div className="image-compare-preview-stage" onClick={event => event.stopPropagation()}>
      <Compare labels={labels} corner={corner} width={compact ? 180 : 270} height={compact ? 240 : 360}
        aria-label="Compare a mountain lake in black and white and color" />
    </div>
    {!compact && <>
      <p className="image-compare-preview-hint">Drag to compare. Flick to reveal either image.</p>
      <PreviewCustomize name="Image Compare">
        <PreviewToggle label="Labels" checked={labels} onChange={setLabels} />
        <PreviewRange label="Corner" value={corner} min={0} max={28} step={1} suffix="px" onChange={setCorner} />
      </PreviewCustomize>
    </>}
  </div>
}
