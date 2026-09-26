import { useState } from "react"
import { CrommaButton, type CrommaButtonProps } from "../ui/cromma-button"

const variants = ["primary", "ink", "info", "warning", "danger", "secondary", "ghost", "outline", "selected", "icon", "dashed"] as const
function Arrow() { return <svg data-icon="inline-end" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 8h10M8 3l5 5-5 5" /></svg> }
export default function CrommaButtonPreview({ compact = false }: { compact?: boolean }) {
  const [size, setSize] = useState<CrommaButtonProps["size"]>("medium")
  const [disabled, setDisabled] = useState(false)
  const [pressed, setPressed] = useState(false)
  return <div className={compact ? "demo compact" : "demo"}>
    <div className="controls">
      <label>Size <select aria-label="Button size" value={size || "medium"} onChange={e => setSize(e.target.value as CrommaButtonProps["size"])}><option>small</option><option>medium</option><option>large</option></select></label>
      <label><input type="checkbox" checked={disabled} onChange={e => setDisabled(e.target.checked)} /> Disabled</label>
    </div>
    <div className="variants">{variants.map(variant => <div className="sample" key={variant}>
      <CrommaButton variant={variant} size={size} disabled={disabled} aria-label={variant === "icon" ? "Continue" : undefined} onClick={() => setPressed(p => !p)}>{variant === "icon" ? <Arrow /> : variant.charAt(0).toUpperCase() + variant.slice(1)}</CrommaButton>
      <code>{variant}</code>
    </div>)}</div>
    <div className="tag-example"><CrommaButton variant="secondary" size={size} disabled={disabled} aria-pressed={pressed} onClick={() => setPressed(p => !p)}>把这张图改成表</CrommaButton><span>secondary · aria-pressed</span></div>
  </div>
}
