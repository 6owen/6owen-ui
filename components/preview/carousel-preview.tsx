import { useState } from "react"
import { Carousel } from "../ui/carousel"
import { PreviewCustomize, PreviewRange } from "./preview-customize"
import styles from "./carousel-preview.css"

export default function CarouselPreview({ compact = false }: { compact?: boolean }) {
  const [float, setFloat] = useState(15)
  const [sink, setSink] = useState(50)
  const [settle, setSettle] = useState(50)
  const [orbit, setOrbit] = useState(138)
  const [depth, setDepth] = useState(100)
  const [corner, setCorner] = useState(20)
  return <div className={`demo carousel-demo${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <div className="carousel-preview-stage" onClick={event => event.stopPropagation()}>
      <Carousel float={float} sink={sink} settle={settle} orbit={orbit} depth={depth} corner={corner} />
    </div>
    {!compact && <>
      <p className="carousel-preview-hint">Drag or use the arrow keys to turn the cards.</p>
      <PreviewCustomize name="Carousel">
        <PreviewRange label="Float" value={float} min={0} max={100} step={1} onChange={setFloat} />
        <PreviewRange label="Sink" value={sink} min={0} max={100} step={1} onChange={setSink} />
        <PreviewRange label="Settle" value={settle} min={0} max={100} step={1} onChange={setSettle} />
        <PreviewRange label="Spread" value={orbit} min={110} max={150} step={1} suffix="px" onChange={setOrbit} />
        <PreviewRange label="Depth" value={depth} min={0} max={150} step={1} onChange={setDepth} />
        <PreviewRange label="Corner" value={corner} min={0} max={40} step={1} suffix="px" onChange={setCorner} />
      </PreviewCustomize>
    </>}
  </div>
}
