import { useId, useState } from "react"
import { CrommaButton, type CrommaButtonProps } from "../ui/cromma-button"
import { PreviewSelect } from "./preview-select"

const variants = ["primary", "ink", "info", "warning", "danger", "secondary", "ghost", "outline", "selected", "icon", "dashed"] as const
function Arrow() { return <svg data-icon="inline-end" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 8h10M8 3l5 5-5 5" /></svg> }
export default function CrommaButtonPreview({ compact = false }: { compact?: boolean }) {
  const sizeId = useId()
  const [size, setSize] = useState<CrommaButtonProps["size"]>("medium")
  const [disabled, setDisabled] = useState(false)
  const [pressed, setPressed] = useState(false)
  return <div className={compact ? "demo compact" : "demo"}>
    <div className="controls">
      <label htmlFor={sizeId}>Size <PreviewSelect id={sizeId} aria-label="Button size" value={size || "medium"} onValueChange={value => setSize(value as CrommaButtonProps["size"])} options={["small", "medium", "large"].map(value => ({ value, label: value }))} /></label>
      <label><input type="checkbox" checked={disabled} onChange={e => setDisabled(e.target.checked)} /> Disabled</label>
    </div>
    <div className="variants">{variants.map(variant => <div className="sample" key={variant}>
      <CrommaButton variant={variant} size={size} disabled={disabled} aria-label={variant === "icon" ? "Continue" : undefined} onClick={() => setPressed(p => !p)}>{variant === "icon" ? <Arrow /> : variant.charAt(0).toUpperCase() + variant.slice(1)}</CrommaButton>
      <code>{variant}</code>
    </div>)}</div>
    <div className="tag-example"><CrommaButton variant="secondary" size={size} disabled={disabled} aria-pressed={pressed} onClick={() => setPressed(p => !p)}>把这张图改成表</CrommaButton><span>secondary · aria-pressed</span></div>
  </div>
}
