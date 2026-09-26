import { useState } from "react"
import { ZedNoise } from "../ui/zed-noise"
import { CustomizeCard, CustomizeCardHeader, CustomizeCardTitle, CustomizeCardContent } from "../ui/customize-card"
import { TextureOpacityControl } from "./texture-controls"
import cardStyles from "../ui/customize-card.css"
import previewStyles from "./zed-noise-preview.css"

export default function ZedNoisePreview({ compact = false }: { compact?: boolean }) {
  const [opacity, setOpacity] = useState(0.03)
  const [darkOpacity, setDarkOpacity] = useState(0.012)
  const original = opacity === 0.03 && darkOpacity === 0.012
  const boosted = opacity === 0.2 && darkOpacity === 0.2

  function reset() {
    setOpacity(0.03)
    setDarkOpacity(0.012)
  }

  if (compact) return <div className="demo compact zed-noise-demo">
    <style>{previewStyles}</style>
    <div className="zed-noise-mini">
      <div className="zed-noise-mini__tile zed-noise-mini__tile--original">
        <ZedNoise opacity={0.03} darkOpacity={0.03} />
        <span>Original<br /><strong>3%</strong></span>
      </div>
      <div className="zed-noise-mini__tile zed-noise-mini__tile--grain">
        <ZedNoise opacity={0.2} darkOpacity={0.2} />
        <span>Grain study<br /><strong>20%</strong></span>
      </div>
      <div className="zed-noise-mini__caption"><span>Quiet by design.</span><span>ZED NOISE</span></div>
    </div>
  </div>

  return <div className="demo zed-noise-demo">
    <style>{cardStyles + previewStyles}</style>
    <div className="zed-noise-preview-stage">
      <ZedNoise opacity={opacity} darkOpacity={darkOpacity} />
      <div className="zed-noise-preview-caption"><span>ZED NOISE</span><span>{original ? "ORIGINAL FINISH" : boosted ? "GRAIN STUDY · 20%" : "CUSTOM FINISH"}</span></div>
      <div className="zed-noise-preview-copy">
        <span>A SURFACE WITH FEELING</span>
        <h3>Quiet by design.</h3>
        <p>The smallest detail.<br />A little more depth.</p>
      </div>
      <div className="zed-noise-preview-footer"><span>Fine, repeating grain</span><span>Light {(opacity * 100).toFixed(1)}% · Dark {(darkOpacity * 100).toFixed(1)}%</span></div>
    </div>
    <CustomizeCard className="zed-noise-preview-customize" role="region" aria-label="Customize Zed Noise">
      <CustomizeCardHeader><CustomizeCardTitle>Customize</CustomizeCardTitle></CustomizeCardHeader>
      <CustomizeCardContent>
        <div className="zed-noise-preview-controls">
          <TextureOpacityControl value={opacity} onValueChange={setOpacity} label="Light opacity" step={0.001} />
          <TextureOpacityControl value={darkOpacity} onValueChange={setDarkOpacity} label="Dark opacity" step={0.001} />
        </div>
        <div className="zed-noise-preview-presets">
          <span>The original grain is intentionally subtle.</span>
          <div>
            <button type="button" aria-pressed={original} onClick={reset}>Original</button>
            <button type="button" aria-pressed={boosted} onClick={() => { setOpacity(0.2); setDarkOpacity(0.2) }}>Show grain · 20%</button>
          </div>
        </div>
      </CustomizeCardContent>
    </CustomizeCard>
  </div>
}
