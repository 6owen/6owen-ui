import { useState } from "react"
import { BackgroundImageTexture, type TextureVariant } from "../ui/bg-image-texture"
import previewStyles from "./bg-image-texture-preview.css"
import { CustomizeCard, CustomizeCardHeader, CustomizeCardTitle, CustomizeCardContent } from "../ui/customize-card"
import cardStyles from "../ui/customize-card.css"
import { PreviewSelect } from "./preview-select"
import { TextureOpacityControl } from "./texture-controls"

const textures = [
  { value: "fabric-of-squares", name: "Fabric of squares", note: "Softly woven" },
  { value: "grid-noise", name: "Grid noise", note: "Fine-grain detail" },
  { value: "inflicted", name: "Inflicted", note: "Weathered texture" },
  { value: "debut-light", name: "Debut light", note: "A subtle finish" },
  { value: "groovepaper", name: "Groovepaper", note: "Paper, with character" },
  { value: "none", name: "None", note: "A clean canvas" },
] as const

export default function BackgroundImageTexturePreview({ compact = false }: { compact?: boolean }) {
  const [variant, setVariant] = useState<TextureVariant>("fabric-of-squares")
  const [opacity, setOpacity] = useState(0.75)

  if (compact) {
    return <div className="demo bg-image-texture-demo compact">
      <style>{previewStyles}</style>
      <div className="bg-image-texture-mini">
        <BackgroundImageTexture variant="grid-noise" opacity={1} className="bg-image-texture-mini__sheet bg-image-texture-mini__sheet--back" />
        <BackgroundImageTexture variant="inflicted" opacity={1} className="bg-image-texture-mini__sheet bg-image-texture-mini__sheet--middle" />
        <BackgroundImageTexture variant="fabric-of-squares" opacity={1} className="bg-image-texture-mini__sheet bg-image-texture-mini__sheet--front">
          <span className="bg-image-texture-mini__eyebrow">THE MATERIAL COLLECTION</span>
          <span className="bg-image-texture-mini__title">A little<br />texture.</span>
          <span className="bg-image-texture-mini__footer">05 ORIGINAL TEXTURES <span aria-hidden="true">↗</span></span>
        </BackgroundImageTexture>
      </div>
    </div>
  }

  const selectedIndex = textures.findIndex(texture => texture.value === variant)

  return <div className="demo bg-image-texture-demo">
    <style>{cardStyles + previewStyles}</style>
    <BackgroundImageTexture variant={variant} opacity={opacity} className="bg-image-texture-hero">
      <div className="bg-image-texture-hero__top"><span>THE MATERIAL COLLECTION</span><span>VOL. 01 / 05 TEXTURES</span></div>
      <div className="bg-image-texture-hero__body">
        <div>
          <h2>A little texture.<br /><em>A lot of character.</em></h2>
          <p>Give the everyday a softer edge.<br />Original textures for surfaces that feel considered.</p>
        </div>
        <button type="button" onClick={() => setVariant(textures[(selectedIndex + 1) % textures.length].value)}>Next texture <span aria-hidden="true">↗</span></button>
      </div>
      <div className="bg-image-texture-hero__bottom"><span>{textures[selectedIndex].name}</span><span>Layered beneath your content</span></div>
    </BackgroundImageTexture>
    <CustomizeCard className="bg-image-texture-customize" role="region" aria-label="Customize Background Image Texture">
      <CustomizeCardHeader><CustomizeCardTitle>Customize</CustomizeCardTitle></CustomizeCardHeader>
      <CustomizeCardContent>
        <div className="texture-controls-grid" data-columns="2">
          <div className="texture-control"><span>Texture</span>
            <PreviewSelect aria-label="Image texture" value={variant} onValueChange={value => setVariant(value as TextureVariant)} options={textures.map(texture => ({ value: texture.value, label: texture.name }))} />
          </div>
          <TextureOpacityControl value={opacity} onValueChange={setOpacity} />
        </div>
    <div className="bg-image-texture-gallery-header"><h3>Find your texture</h3><span>Five finishes. One clean canvas.</span></div>
    <div className="bg-image-texture-gallery" aria-label="Texture variants">
      {textures.map((texture, index) => <BackgroundImageTexture
        key={texture.value}
        variant={texture.value}
        opacity={1}
        className={`bg-image-texture-swatch${variant === texture.value ? " is-selected" : ""}`}
      >
        <button type="button" aria-pressed={variant === texture.value} onClick={() => setVariant(texture.value)}>
          <span className="bg-image-texture-swatch__number">0{index + 1}{variant === texture.value && <span aria-hidden="true"> ●</span>}</span>
          <span><strong>{texture.name}</strong><small>{texture.note}</small></span>
        </button>
      </BackgroundImageTexture>)}
    </div>
      </CustomizeCardContent>
    </CustomizeCard>
  </div>
}
