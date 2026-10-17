import { useState } from "react"
import { GameButton, type GameButtonSize } from "../ui/game-button"
import { PreviewChoice, PreviewCustomize, PreviewToggle } from "./preview-customize"
import styles from "./tactile-preview.css"

const samples = [{ variant: "primary", label: "Refresh" }, { variant: "ink", label: "Board now" }, { variant: "jade", label: "Save" }, { variant: "danger", label: "Delete" }] as const
function RefreshIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17.5 2.474A15 15 0 0 1 18.548 6.2a.48.48 0 0 1-.297.515l-.181.07M6.5 21.527A15 15 0 0 1 5.45 17.8a.48.48 0 0 1 .297-.515l.182-.07M14.5 7.67a15 15 0 0 0 3.57-.884m0 0a8 8 0 0 0-13.912 6.797m15.75-2.79A8 8 0 0 1 5.93 17.215m3.57-.885a15 15 0 0 0-3.57.884" /></svg>
}

export default function GameButtonPreview({ compact = false }: { compact?: boolean }) {
  const [size, setSize] = useState<GameButtonSize>("lg")
  const [disabled, setDisabled] = useState(false)
  const [loading, setLoading] = useState(false)
  const [clicks, setClicks] = useState(0)
  return <div className={`demo tactile-demo${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <div className="tactile-preview-stage">
      <div className="tactile-samples">{(compact ? samples.slice(0, 2) : samples).map(sample => <div className="tactile-sample" key={sample.variant}>
        <GameButton variant={sample.variant} size={size} disabled={disabled} loading={loading} onClick={() => setClicks(value => value + 1)}>
          {sample.variant === "primary" && <RefreshIcon />}{sample.label}
        </GameButton>
        {!compact && <span className="tactile-sample-caption">{sample.variant}</span>}
      </div>)}</div>
      {!compact && <p className="tactile-preview-status" role="status">{clicks ? `Pressed ${clicks} ${clicks === 1 ? "time" : "times"}` : "Press to feel the click."}</p>}
    </div>
    {!compact && <PreviewCustomize name="Game Button">
      <PreviewChoice label="Size" value={size} onChange={value => setSize(value as GameButtonSize)} options={[{ value: "sm", label: "Small · 28" }, { value: "md", label: "Medium · 32" }, { value: "lg", label: "Large · 36" }]} />
      <PreviewToggle label="Disabled" checked={disabled} onChange={setDisabled} />
      <PreviewToggle label="Loading" checked={loading} onChange={setLoading} />
    </PreviewCustomize>}
  </div>
}
