import { useState, type ReactNode } from "react"
import { Button } from "@base-ui/react/button"
import styles from "./mouse-tail-preview.css"

export function MouseTailStage({ compact = false, title, caption, className = "", children }: { compact?: boolean; title: string; caption: string; className?: string; children: (paused: boolean) => ReactNode }) {
  const [paused, setPaused] = useState(false)
  return <div className={`demo mouse-tail-demo ${compact ? "compact" : ""} ${className}`}>
    <style>{styles}</style>
    <div className="mouse-tail-preview-stage">
      <div className="mouse-tail-preview-top"><span>{title}</span>{!compact && <Button onClick={() => setPaused(value => !value)} aria-pressed={paused}>{paused ? "Resume" : "Pause"}</Button>}</div>
      <div className="mouse-tail-preview-copy"><span>MAKE YOUR MARK</span><h3>Follow your<br />curiosity.</h3><p>{caption}</p></div>
      <div className="mouse-tail-preview-bottom"><span className="mouse-tail-desktop-hint">Move your pointer across the surface.</span><span className="mouse-tail-touch-hint">Use a mouse or trackpad to explore.</span><span aria-hidden="true">↗</span></div>
      {children(paused)}
    </div>
  </div>
}
