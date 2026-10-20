import { useMemo, useRef, useState } from "react"
import { StickerForge, type StickerForgeHandle, type StickerMaterialType, type StickerOptions, type StickerSource } from "../ui/sticker-forge"
import { PreviewChoice, PreviewCustomize, PreviewRange, PreviewToggle } from "./preview-customize"
import previewStyles from "./sticker-forge-preview.css"

const badge: StickerSource = {
  type: "svg",
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 300">
    <path d="M42 24H318Q338 24 338 44V256Q338 276 318 276H42Q22 276 22 256V44Q22 24 42 24Z" fill="#3163ef"/>
    <path d="M42 24H318Q338 24 338 44V256Q338 276 318 276H42Q22 276 22 256V44Q22 24 42 24Z" fill="none" stroke="#fff" stroke-width="3"/>
    <g fill="#fff" font-family="Arial Black,Arial,sans-serif" font-weight="900" text-anchor="middle">
      <text x="180" y="130" font-size="82" letter-spacing="-6">PEEL</text>
      <text x="180" y="214" font-size="82" letter-spacing="-6">ME.</text>
    </g>
    <path d="M293 43L298 56L312 59L300 67L299 81L289 71L275 74L281 61L274 49L288 51Z" fill="#e0ed95"/>
    <text x="180" y="251" fill="#d9e2ff" font-family="Arial,sans-serif" font-size="12" letter-spacing="3" text-anchor="middle">6OWEN.UI · MADE TO PLAY</text>
  </svg>`,
}
const finishes = [
  { value: "original", label: "Original" }, { value: "holographic", label: "Holographic" },
  { value: "glitter", label: "Glitter" }, { value: "reflective", label: "Reflective" },
]
const defaults = { artwork: "badge", material: "original" as StickerMaterialType, intensity: 0.86, tilt: -8, radius: 0.12, outline: 18, release: "snap" as NonNullable<StickerOptions["peel"]>["release"], residue: true, surfaceShadow: true }

export default function StickerForgePreview({ compact = false }: { compact?: boolean }) {
  const [settings, setSettings] = useState(defaults)
  const [text, setText] = useState("STAY CURIOUS")
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)
  const sticker = useRef<StickerForgeHandle>(null)
  const source = useMemo<StickerSource>(() => settings.artwork === "badge" ? badge : settings.artwork === "image"
    ? { type: "image", src: "./assets/glossy-chat/avatar-robot.svg" }
    : { type: "text", text, color: "#3163ef", fontWeight: 900 }, [settings.artwork, text])
  const options = useMemo<StickerOptions>(() => ({
    material: { type: settings.material, intensity: settings.intensity },
    outline: { width: settings.outline }, tilt: settings.tilt,
    peel: { radius: settings.radius, release: settings.release, residue: settings.residue, surfaceShadow: settings.surfaceShadow },
    sound: { enabled: false }, quality: compact ? "medium" : "high",
  }), [settings, compact])
  function change<K extends keyof typeof defaults>(key: K, value: typeof defaults[K]) {
    setSettings(current => ({ ...current, [key]: value }))
  }

  return <div className={`demo sticker-forge-demo${compact ? " compact" : ""}`}>
    <style>{previewStyles}</style>
    <div className="sticker-forge-preview-stage" onClick={event => { if (!compact) event.stopPropagation() }}>
      <span className="sticker-forge-preview-caption" aria-hidden="true">A little room for play.</span>
      <StickerForge ref={sticker} source={source} options={options} className="sticker-forge-preview-canvas"
        onReady={() => setReady(true)} onError={() => setReady(false)} onPeelChange={setProgress} />
      {!compact && <div className="sticker-forge-preview-hint"><span>Drag an edge to peel. Pull further to release.</span><output aria-label="Peel progress">{Math.round(progress * 100)}%</output></div>}
    </div>
    {!compact && <>
      <div className="sticker-forge-preview-actions">
        <span>Focus the sticker: arrow keys to peel · Space to reset</span>
        <div><button type="button" disabled={!ready} onClick={() => sticker.current?.reset()}>Reset peel</button>
          <button type="button" disabled={!ready} onClick={() => sticker.current?.reappear()}>Replay entrance</button></div>
      </div>
      <PreviewCustomize name="Sticker Forge">
        <PreviewChoice label="Artwork" value={settings.artwork} options={[{ value: "badge", label: "SVG badge" }, { value: "text", label: "Text" }, { value: "image", label: "Image" }]} onChange={value => change("artwork", value)} />
        <PreviewChoice label="Finish" value={settings.material} options={finishes} onChange={value => change("material", value as StickerMaterialType)} />
        <PreviewChoice label="Release" value={settings.release!} options={[{ value: "snap", label: "Snap" }, { value: "reset", label: "Reset" }, { value: "stay", label: "Stay" }]} onChange={value => change("release", value as typeof settings.release)} />
        {settings.artwork === "text" && <label className="sticker-forge-preview-text">Text<input aria-label="Sticker text" maxLength={60} value={text} onChange={event => setText(event.target.value)} /></label>}
        <PreviewRange label="Intensity" value={settings.intensity} min={0} max={1} step={0.01} onChange={value => change("intensity", value)} />
        <PreviewRange label="Tilt" value={settings.tilt} min={-30} max={30} step={1} suffix="°" onChange={value => change("tilt", value)} />
        <PreviewRange label="Curl radius" value={settings.radius} min={0.04} max={0.3} step={0.01} onChange={value => change("radius", value)} />
        <PreviewRange label="Outline" value={settings.outline} min={0} max={32} step={1} suffix="px" onChange={value => change("outline", value)} />
        <PreviewToggle label="Adhesive residue" checked={settings.residue} onChange={value => change("residue", value)} />
        <PreviewToggle label="Surface shadow" checked={settings.surfaceShadow} onChange={value => change("surfaceShadow", value)} />
        <div className="sticker-forge-preview-footer"><span>Text, SVG or your own transparent image.</span><button type="button" onClick={() => { setSettings(defaults); setText("STAY CURIOUS"); sticker.current?.reset() }}>Reset all</button></div>
      </PreviewCustomize>
    </>}
  </div>
}
