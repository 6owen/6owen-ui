import { useState } from "react"
import { Watcher, type EyeTrackerShape, type EyeTrackerEyeStyle } from "../ui/eye-tracker"
import { PreviewChoice, PreviewCustomize, PreviewRange, PreviewToggle } from "./preview-customize"
import styles from "./eye-tracker-preview.css"

export default function EyeTrackerPreview({ compact = false }: { compact?: boolean }) {
  const [shape, setShape] = useState<EyeTrackerShape>("Cube")
  const [eyes, setEyes] = useState<EyeTrackerEyeStyle>("Slant")
  const [follow, setFollow] = useState(60)
  const [bounce, setBounce] = useState(30)
  const [size, setSize] = useState(100)
  const [idle, setIdle] = useState(false)
  return <div className={`demo eye-tracker-demo${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <div className="eye-tracker-preview-stage" data-eye-tracker-scope onClick={event => event.stopPropagation()}>
      <Watcher shape={shape} eyes={eyes} follow={follow} bounce={bounce} size={size} idle={idle} />
      {!compact && <p className="eye-tracker-preview-hint">{idle ? "A little glance, now and then." : "Move around the frame. Give it a poke."}</p>}
    </div>
    {!compact && <PreviewCustomize name="Eye Tracker">
      <PreviewChoice label="Shape" value={shape} options={["Cube", "Pill", "Hexagon"].map(value => ({ value, label: value }))} onChange={value => setShape(value as EyeTrackerShape)} />
      <PreviewChoice label="Eyes" value={eyes} options={["Slant", "Dots", "Squares"].map(value => ({ value, label: value }))} onChange={value => setEyes(value as EyeTrackerEyeStyle)} />
      <PreviewRange label="Follow" value={follow} min={0} max={100} step={1} onChange={setFollow} />
      <PreviewRange label="Bounce" value={bounce} min={0} max={100} step={1} onChange={setBounce} />
      <PreviewRange label="Size" value={size} min={60} max={180} step={1} suffix="px" onChange={setSize} />
      <PreviewToggle label="Idle" checked={idle} onChange={setIdle} />
    </PreviewCustomize>}
  </div>
}
