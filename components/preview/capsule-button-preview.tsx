import { useId, useState } from "react"
import { CapsuleButton } from "../ui/capsule-button"
import { PreviewSelect } from "./preview-select"

const variants = ["primary", "ink", "info", "warning", "danger", "secondary", "ghost", "outline", "selected", "icon", "dashed", "glass"] as const
const sizes = ["sm", "md", "lg"] as const
function Arrow() { return <svg data-icon="inline-end" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 8h10M8 3l5 5-5 5" /></svg> }
const styles = `
.capsule-variants-demo .sample-stage { display:flex; align-items:center; justify-content:center; min-height:48px; }
.capsule-variants-demo .sample-glass { padding:0 16px; border-radius:16px; background:#3a5f4a; }
.capsule-variants-demo .button-sizes { display:flex; align-items:center; justify-content:center; flex-wrap:wrap; gap:16px; margin-top:28px; padding-top:24px; border-top:1px solid #8883; }
.capsule-variants-demo .button-status { min-height:18px; font-size:12px; opacity:.55; text-align:center; margin:16px 0 0; }
.capsule-variants-demo.compact .button-sizes, .capsule-variants-demo.compact .button-status { display:none; }
.capsule-variants-demo.compact .sample-stage { min-height:32px; }
@media(max-width:600px) { .capsule-variants-demo:not(.compact) .variants { grid-template-columns:repeat(2,minmax(0,1fr)); } }
`
export default function CapsuleButtonPreview({ compact = false }: { compact?: boolean }) {
  const sizeId = useId()
  const [size, setSize] = useState<typeof sizes[number]>("md")
  const [disabled, setDisabled] = useState(false)
  const [pressed, setPressed] = useState(0)
  return <div className={`demo capsule-variants-demo ${compact ? "compact" : ""}`}>
    <style>{styles}</style>
    <div className="controls">
      <label htmlFor={sizeId}>Size <PreviewSelect id={sizeId} aria-label="Button size" value={size} onValueChange={value => setSize(value as typeof size)} options={sizes.map(value => ({ value, label: value }))} /></label>
      <label><input type="checkbox" checked={disabled} onChange={event => setDisabled(event.target.checked)} />Disabled</label>
    </div>
    <div className="variants">{variants.map(variant => <div className="sample" key={variant}>
      <div className={`sample-stage ${variant === "glass" ? "sample-glass" : ""}`}><CapsuleButton variant={variant} size={size} disabled={disabled} aria-label={variant === "icon" ? "Continue" : undefined} onClick={() => setPressed(value => value + 1)}>
        {variant === "icon" ? <Arrow /> : variant.charAt(0).toUpperCase() + variant.slice(1)}
      </CapsuleButton></div><code>{variant}</code>
    </div>)}</div>
    <div className="button-sizes">{sizes.map(value => <CapsuleButton key={value} variant="secondary" size={value} disabled={disabled} onClick={() => setPressed(count => count + 1)}>{value}<Arrow /></CapsuleButton>)}</div>
    <p className="button-status" role="status">{pressed ? `Pressed ${pressed} times` : "sm · 28px / md · 32px / lg · 40px"}</p>
  </div>
}
