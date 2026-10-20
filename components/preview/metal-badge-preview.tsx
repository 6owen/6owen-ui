import { useRef, useState } from "react"
import { MetalBadge, type MetalBadgeFinish, type MetalBadgeHandle } from "../ui/metal-badge"
import { PreviewChoice, PreviewCustomize, PreviewRange, PreviewToggle } from "./preview-customize"
import { metalBadgeExamples } from "./metal-badge-demo-data"
import styles from "./metal-badge-preview.css"

export default function MetalBadgePreview({ compact = false }: { compact?: boolean }) {
  const [artwork, setArtwork] = useState("seal")
  const [source, setSource] = useState(metalBadgeExamples[0].svg)
  const [draft, setDraft] = useState(source)
  const [finish, setFinish] = useState<MetalBadgeFinish>("original")
  const [roughness, setRoughness] = useState(0.28)
  const [autoRotate, setAutoRotate] = useState(true)
  const badge = useRef<MetalBadgeHandle>(null)
  return <div className={`demo metal-badge-demo${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <div className="metal-badge-preview-stage" onClick={event => { if (!compact) event.stopPropagation() }}>
      <MetalBadge ref={badge} svg={source} finish={finish} roughness={roughness} autoRotate={autoRotate && !compact} title="Studio seal" />
      {!compact && <><span className="metal-badge-preview-label">Cast from a vector.</span><span className="metal-badge-preview-hint">Drag to rotate · Scroll to zoom</span><img className="metal-badge-preview-original" src={`data:image/svg+xml,${encodeURIComponent(source)}`} alt="Original SVG artwork" /></>}
    </div>
    {!compact && <>
      <PreviewCustomize name="Metal Badge">
        <PreviewChoice label="Artwork" value={artwork} options={[...metalBadgeExamples, { value: "custom", label: "Custom SVG" }]} onChange={value => {
          setArtwork(value)
          const example = metalBadgeExamples.find(example => example.value === value)
          if (example) { setSource(example.svg); setDraft(example.svg) }
        }} />
        <PreviewChoice label="Finish" value={finish} options={[{ value: "original", label: "Enamel colors" }, { value: "gold", label: "Gold" }, { value: "silver", label: "Silver" }, { value: "copper", label: "Copper" }]} onChange={value => setFinish(value as MetalBadgeFinish)} />
        <PreviewToggle label="Auto rotate" checked={autoRotate} onChange={setAutoRotate} />
        <PreviewRange label="Roughness" value={roughness} min={0.05} max={0.8} step={0.01} onChange={setRoughness} />
      </PreviewCustomize>
      <div className="metal-badge-preview-editor">
        <label htmlFor="metal-badge-svg-source">SVG source</label>
        <textarea id="metal-badge-svg-source" aria-label="Badge SVG source" spellCheck={false} rows={5} value={draft} onChange={event => { setDraft(event.target.value); setArtwork("custom") }} />
        <div><span>Use filled paths. Outline strokes and text; flatten clipping and masks.</span><div className="metal-badge-preview-buttons"><button type="button" onClick={() => badge.current?.resetView()}>Reset view</button><button type="button" onClick={() => setSource(draft)}>Apply SVG</button></div></div>
      </div>
    </>}
  </div>
}
