import { useState } from "react"
import { NeumorphicButton } from "../ui/neumorphic-button"

export default function NeumorphicButtonPreview({ compact = false }: { compact?: boolean }) {
  const [count, setCount] = useState(0)
  return <div className={`demo ${compact ? "compact" : ""}`}>
    <div style={{ display: "flex", gap: 36, flexWrap: "wrap", justifyContent: "center", alignItems: "center", padding: "32px 0" }}>
      <NeumorphicButton onClick={() => setCount(value => value + 1)}>Button</NeumorphicButton>
      {!compact && <><NeumorphicButton size="sm" onClick={() => setCount(value => value + 1)}>Small</NeumorphicButton>
        <NeumorphicButton size="sm" disabled>Disabled</NeumorphicButton></>}
    </div>
    {!compact && <p role="status" style={{ textAlign: "center", opacity: .6, margin: "20px 0 0" }}>{count ? `Pressed ${count} times` : "Try pressing the button"}</p>}
  </div>
}
