import { useState } from "react"
import { TextureOverlay, type TextureType } from "../ui/texture-overlay"
import { CustomizeCard, CustomizeCardHeader, CustomizeCardTitle, CustomizeCardContent } from "../ui/customize-card"
import cardStyles from "../ui/customize-card.css"
import previewStyles from "./texture-overlay-preview.css"
import { PreviewSelect } from "./preview-select"
import { TextureOpacityControl } from "./texture-controls"

const textures: { value: Exclude<TextureType, "none">; label: string }[] = [
  { value: "dots", label: "Dots" },
  { value: "grid", label: "Grid" },
  { value: "noise", label: "Noise" },
  { value: "crosshatch", label: "Crosshatch" },
  { value: "diagonal", label: "Diagonal" },
  { value: "scatteredDots", label: "Scattered dots" },
  { value: "halftone", label: "Halftone" },
  { value: "triangular", label: "Triangular" },
  { value: "chevron", label: "Chevron" },
  { value: "paperGrain", label: "Paper grain" },
  { value: "horizontalLines", label: "Horizontal lines" },
  { value: "verticalLines", label: "Vertical lines" },
]

export default function TextureOverlayPreview({ compact = false }: { compact?: boolean }) {
  const [texture, setTexture] = useState<TextureType>("grid")
  const [opacity, setOpacity] = useState(0.5)
  const [surface, setSurface] = useState("paper")

  if (compact) return <div className="demo compact texture-overlay-demo">
    <style>{previewStyles}</style>
    <div className="texture-preview-mosaic" aria-label="CSS texture patterns">
      {(["dots", "grid", "diagonal", "crosshatch", "halftone", "paperGrain"] as const).map((value, index) => <div className="texture-preview-tile" data-surface={index % 3 === 1 ? "sage" : "paper"} key={value}>
        <TextureOverlay texture={value} opacity={0.7} />
      </div>)}
      <span className="texture-preview-mosaic-label">Texture studies <span>01—12</span></span>
    </div>
  </div>

  return <div className="demo texture-overlay-demo">
    <style>{cardStyles + previewStyles}</style>
    <div className="texture-preview-stage" data-surface={surface}>
      <TextureOverlay texture={texture} opacity={opacity} />
      <span className="texture-preview-caption">{textures.find(item => item.value === texture)?.label ?? "None"}</span>
      <span className="texture-preview-count">{String(Math.max(0, textures.findIndex(item => item.value === texture) + 1)).padStart(2, "0")} / 12</span>
      <div className="texture-preview-copy">
        <span>THE QUIET DETAILS</span>
        <h3>A little texture.<br />A lot of character.</h3>
        <p>A simple surface, with something more.</p>
      </div>
    </div>

    <CustomizeCard className="texture-preview-customize" role="region" aria-label="Customize Texture Overlay">
      <CustomizeCardHeader><CustomizeCardTitle>Customize</CustomizeCardTitle></CustomizeCardHeader>
      <CustomizeCardContent>
        <div className="texture-controls-grid">
          <div className="texture-control"><span>Pattern</span>
            <PreviewSelect aria-label="Texture pattern" value={texture} onValueChange={value => setTexture(value as TextureType)} options={[...textures, { value: "none", label: "None" }]} />
          </div>
          <div className="texture-control"><span>Surface</span>
            <PreviewSelect aria-label="Surface color" value={surface} onValueChange={setSurface} options={[{ value: "paper", label: "Paper" }, { value: "sage", label: "Sage" }, { value: "blue", label: "Blue" }]} />
          </div>
          <TextureOpacityControl value={opacity} onValueChange={setOpacity} />
        </div>

    <div className="texture-preview-gallery-heading"><span>Pattern library</span><span>12 CSS textures</span></div>
    <div className="texture-preview-gallery" aria-label="All texture patterns">
      {textures.map(item => <button type="button" className="texture-preview-swatch" data-surface={surface} aria-pressed={texture === item.value} aria-label={`Use ${item.label.toLowerCase()} pattern`} onClick={() => setTexture(item.value)} key={item.value}>
        <TextureOverlay texture={item.value} opacity={0.7} />
        <span>{item.label}</span>
      </button>)}
    </div>
      </CustomizeCardContent>
    </CustomizeCard>
    <pre className="texture-preview-usage"><code>{`<TextureOverlay texture="${texture}" opacity={${opacity}} />`}</code></pre>
  </div>
}
