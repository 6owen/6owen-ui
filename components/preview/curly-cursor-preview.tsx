import { useState } from "react"
import { CurlyCursor } from "../ui/curly-cursor"
import { Button } from "@base-ui/react/button"

export default function CurlyCursorPreview({ compact = false }: { compact?: boolean }) {
  const [paused, setPaused] = useState(false)
  return <div className={`demo ${compact ? "compact" : ""}`} style={compact ? { padding: 0 } : undefined}>
    <div style={{ position: "relative", overflow: "hidden", height: compact ? 260 : 430, borderRadius: compact ? 0 : 12, background: "#fff", color: "#171717" }}>
      <div style={{ padding: "28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 10, letterSpacing: ".14em" }}>CURLY CURSOR</span>
        {!compact && <Button className="rounded-md border border-neutral-200 px-3 py-1 text-xs" onClick={() => setPaused(value => !value)} aria-pressed={paused}>{paused ? "Resume" : "Pause"}</Button>}
      </div>
      <p style={{ position: "absolute", bottom: 20, left: 28, right: 28, margin: 0, fontSize: compact ? 11 : 13, color: "#737373" }}>Move your pointer. Make a little mess.</p>
      <CurlyCursor scope="container" paused={paused} />
    </div>
  </div>
}
