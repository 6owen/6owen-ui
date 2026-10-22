import { useState } from "react"
import { Safari } from "../ui/safari"
import { PreviewChoice, PreviewCustomize, PreviewRange } from "./preview-customize"
import styles from "./safari-preview.css"

const contentOptions = [
  { value: "frame", label: "Frame" },
  { value: "image", label: "Image" },
] as const

const modeOptions = [
  { value: "default", label: "Default" },
  { value: "simple", label: "Simple" },
] as const

export default function SafariPreview({ compact = false }: { compact?: boolean }) {
  const [width, setWidth] = useState(720)
  const [content, setContent] = useState("frame")
  const [mode, setMode] = useState<"default" | "simple">("default")

  return <div className={`demo safari-preview${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <div className="safari-preview-stage" onClick={event => { if (!compact) event.stopPropagation() }}>
      <div className="safari-preview-size" style={{ width: compact ? 252 : width }}>
        <Safari
          url="google.com"
          mode={compact ? "default" : mode}
          imageSrc={!compact && content === "image" ? "assets/zoom-gallery/ocean-full.webp" : undefined}
        />
      </div>
    </div>
    {!compact && <PreviewCustomize name="Safari">
      <PreviewRange label="Browser width" value={width} min={480} max={920} step={20} suffix="px" onChange={setWidth} />
      <PreviewChoice label="Content" value={content} options={contentOptions} onChange={setContent} />
      <PreviewChoice label="Mode" value={mode} options={modeOptions} onChange={value => setMode(value as "default" | "simple")} />
    </PreviewCustomize>}
  </div>
}
