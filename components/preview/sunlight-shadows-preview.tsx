import { useState } from "react"
import { SunlightShadows } from "../ui/sunlight-shadows"
import { PreviewCustomize, PreviewRange, PreviewToggle } from "./preview-customize"
import styles from "./evergarden-background-preview.css"

export default function SunlightShadowsPreview({ compact = false }: { compact?: boolean }) {
  const [enabled, setEnabled] = useState(true)
  const [animated, setAnimated] = useState(true)
  const [opacity, setOpacity] = useState(.1)

  return <div className={`demo evergarden-background-demo ${compact ? "compact" : ""}`}>
    <style>{styles}</style>
    <SunlightShadows className="evergarden-background-surface evergarden-background-surface--sunlight"
      enabled={enabled} animated={animated && !compact} opacity={opacity}>
      <h3>Sunlight<br />Shadows</h3>
    </SunlightShadows>
    {!compact && <PreviewCustomize name="Sunlight Shadows">
      <PreviewToggle label="树影" checked={enabled} onChange={setEnabled} />
      <PreviewToggle label="摆动" checked={animated} onChange={setAnimated} />
      <PreviewRange label="树影强度" value={opacity} onChange={setOpacity} min={0} max={1} step={.01}
        format={value => `${Math.round(value * 100)}%`} />
    </PreviewCustomize>}
  </div>
}
