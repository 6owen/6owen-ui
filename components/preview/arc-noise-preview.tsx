import { useState } from "react"
import { ArcNoise } from "../ui/arc-noise"
import { CustomizeCard, CustomizeCardHeader, CustomizeCardTitle, CustomizeCardContent } from "../ui/customize-card"
import { TextureOpacityControl } from "./texture-controls"
import cardStyles from "../ui/customize-card.css"
import previewStyles from "./arc-noise-preview.css"

export default function ArcNoisePreview({ compact = false }: { compact?: boolean }) {
  const [opacity, setOpacity] = useState(0.1)
  return <div className={`demo arc-noise-demo ${compact ? "compact" : ""}`}>
    <style>{cardStyles + previewStyles}</style>
    <div className="arc-noise-preview-stage">
      <ArcNoise opacity={opacity} />
      <div className="arc-noise-preview-label"><span>ARC NOISE</span><span>220 × 220</span></div>
      <div className="arc-noise-preview-copy"><span>A LITTLE TEXTURE</span><h3>Small details.<br />Softer surfaces.</h3></div>
      <div className="arc-noise-preview-footer"><span>Original image · Repeating grain</span><span>{Math.round(opacity * 100)}%</span></div>
    </div>
    {!compact && <CustomizeCard className="arc-noise-preview-customize" role="region" aria-label="Customize Arc Noise">
      <CustomizeCardHeader><CustomizeCardTitle>Customize</CustomizeCardTitle></CustomizeCardHeader>
      <CustomizeCardContent><TextureOpacityControl value={opacity} onValueChange={setOpacity} step={0.01} /></CustomizeCardContent>
    </CustomizeCard>}
  </div>
}
