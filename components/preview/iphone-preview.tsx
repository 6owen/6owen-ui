import { useState } from "react"
import { Iphone } from "../ui/iphone"
import { PreviewChoice, PreviewCustomize, PreviewRange, PreviewToggle } from "./preview-customize"
import styles from "./iphone-preview.css"

const contentOptions = [
  { value: "frame", label: "Frame" },
  { value: "image", label: "Image" },
] as const

export default function IphonePreview({ compact = false }: { compact?: boolean }) {
  const [width, setWidth] = useState(320)
  const [content, setContent] = useState("frame")
  const [showDynamicIsland, setShowDynamicIsland] = useState(false)

  return <div className={`demo iphone-preview${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <div className="iphone-preview-stage" onClick={event => { if (!compact) event.stopPropagation() }}>
      <div className="iphone-preview-size" style={{ width: compact ? 116 : width }}>
        <Iphone
          className=""
          src={!compact && content === "image" ? "assets/zoom-gallery/village-full.webp" : undefined}
          showDynamicIsland={showDynamicIsland}
        />
      </div>
    </div>
    {!compact && <PreviewCustomize name="iPhone">
      <PreviewRange label="Phone width" value={width} min={220} max={400} step={10} suffix="px" onChange={setWidth} />
      <PreviewChoice label="Content" value={content} options={contentOptions} onChange={setContent} />
      <PreviewToggle label="Dynamic Island" checked={showDynamicIsland} onChange={setShowDynamicIsland} />
    </PreviewCustomize>}
  </div>
}
