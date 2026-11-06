import { useState } from "react"
import { CoverflowCDShelf } from "../ui/coverflow-cd-shelf"
import { records } from "./shelf-data"
import { PreviewCustomize, PreviewRange, PreviewToggle } from "./preview-customize"

export default function CoverflowCDShelfPreview({ compact = false }: { compact?: boolean }) {
  const [size, setSize] = useState(200)
  const [duration, setDuration] = useState(250)
  const [reflection, setReflection] = useState(true)
  return <div className={compact ? "demo compact" : "demo"}>
    <CoverflowCDShelf items={records} coverSize={compact ? 120 : size} duration={duration} reflection={reflection} />
    {!compact && <>
      <p style={{ textAlign: "center", fontSize: 12, opacity: 0.6, margin: "20px 0" }}>拖动、滚轮或左右方向键切换 · 点击封面居中 · 点击歌名打开 Apple Music</p>
      <PreviewCustomize name="Coverflow CD Shelf">
        <PreviewRange label="Cover size" value={size} min={140} max={280} step={10} suffix="px" onChange={setSize} />
        <PreviewRange label="Settle" value={duration} min={0} max={800} step={50} suffix="ms" onChange={setDuration} />
        <PreviewToggle label="Reflection" checked={reflection} onChange={setReflection} />
      </PreviewCustomize>
    </>}
  </div>
}
