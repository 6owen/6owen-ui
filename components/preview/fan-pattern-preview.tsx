import { useState } from "react"
import { FanPattern } from "../ui/fan-pattern"
import { CustomizeCard, CustomizeCardHeader, CustomizeCardTitle, CustomizeCardContent } from "../ui/customize-card"
import { TextureOpacityControl } from "./texture-controls"
import styles from "../ui/customize-card.css"

export default function FanPatternPreview({ compact = false }: { compact?: boolean }) {
  const [opacity, setOpacity] = useState(.6)
  return <div className={`demo ${compact ? "compact" : ""}`} style={compact ? { padding: 0 } : undefined}>
    <style>{styles}</style>
    <FanPattern opacity={opacity} style={{ borderRadius: compact ? 0 : 12, minHeight: compact ? 260 : 400 }}>
      <div style={{ minHeight: compact ? 260 : 400, display: "grid", placeContent: "center", gap: 12, padding: 20, textAlign: "center", color: "white" }}>
        <span style={{ fontSize: 10, letterSpacing: ".22em" }}>PATTERN STUDIES — 01</span>
        <h3 style={{ font: `500 ${compact ? 34 : 48}px/1.1 Georgia,serif`, margin: 0 }}>A gentle rhythm.</h3>
        <span style={{ fontSize: 12, opacity: .8 }}>Repeating fans, endlessly.</span>
      </div>
    </FanPattern>
    {!compact && <CustomizeCard className="mt-4"><CustomizeCardHeader><CustomizeCardTitle>Customize</CustomizeCardTitle></CustomizeCardHeader>
      <CustomizeCardContent><TextureOpacityControl value={opacity} onValueChange={setOpacity} /></CustomizeCardContent>
    </CustomizeCard>}
  </div>
}
