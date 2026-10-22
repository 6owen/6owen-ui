import { useState } from "react"
import { PadMockup } from "../ui/pad-mockup"
import { PreviewChoice, PreviewCustomize, PreviewRange } from "./preview-customize"
import styles from "./pad-mockup-preview.css"

const image = "assets/zoom-gallery/lake-full.webp"
const contentOptions = [
  { value: "image", label: "Image" },
  { value: "empty", label: "Empty" },
] as const

export default function PadMockupPreview({ compact = false }: { compact?: boolean }) {
  const [width, setWidth] = useState(720)
  const [content, setContent] = useState("image")

  return <div className={`demo pad-mockup-preview${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <div className="pad-mockup-preview-stage" onClick={event => { if (!compact) event.stopPropagation() }}>
      <PadMockup
        style={{ width: compact ? 248 : width, maxWidth: "100%" }}
        src={compact || content === "image" ? image : undefined}
        alt="Mountain lake viewed from a wooden boat"
      />
    </div>
    {!compact && <PreviewCustomize name="Pad Mockup">
      <PreviewRange label="Pad width" value={width} min={480} max={900} step={20} suffix="px" onChange={setWidth} />
      <PreviewChoice label="Content" value={content} options={contentOptions} onChange={setContent} />
    </PreviewCustomize>}
  </div>
}
