import { useState } from "react"
import { Seek } from "../ui/seek"
import { PreviewCustomize, PreviewRange } from "./preview-customize"
import styles from "./seek-preview.css"

export default function SeekPreview({ compact = false }: { compact?: boolean }) {
  const [give, setGive] = useState(50)
  const [spring, setSpring] = useState(50)
  const [corner, setCorner] = useState(32)
  const [width, setWidth] = useState(270)
  const [query, setQuery] = useState("")
  return <div className={`demo seek-demo${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <div className="seek-preview-stage" data-seek-scope onClick={event => event.stopPropagation()}>
      <Seek give={give} spring={spring} corner={corner} width={compact ? 240 : width} onSearch={setQuery} />
    </div>
    {!compact && <>
      <p className="seek-preview-hint" role="status">{query ? `Submitted: ${query}` : "Open, type and press Enter. Escape closes the field."}</p>
      <PreviewCustomize name="Search">
        <PreviewRange label="Give" value={give} min={0} max={100} step={1} onChange={setGive} />
        <PreviewRange label="Spring" value={spring} min={0} max={100} step={1} onChange={setSpring} />
        <PreviewRange label="Corner" value={corner} min={0} max={32} step={1} suffix="px" onChange={setCorner} />
        <PreviewRange label="Width" value={width} min={240} max={400} step={1} suffix="px" onChange={setWidth} />
      </PreviewCustomize>
    </>}
  </div>
}
