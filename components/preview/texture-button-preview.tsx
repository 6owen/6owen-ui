import { useId, useState } from "react"
import { TextureButton, type TextureButtonProps } from "../ui/texture-button"
import { PreviewSelect } from "./preview-select"

const variants = ["primary", "accent", "secondary", "destructive", "minimal", "icon"] as const

function Arrow() {
  return <svg data-icon="inline-end" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
}

export default function TextureButtonPreview({ compact = false }: { compact?: boolean }) {
  const sizeId = useId()
  const [size, setSize] = useState<TextureButtonProps["size"]>("default")
  const [disabled, setDisabled] = useState(false)
  const [count, setCount] = useState(0)

  return <div className={compact ? "demo compact" : "demo"}>
    <div className="controls">
      <label htmlFor={sizeId}>Size <PreviewSelect id={sizeId} aria-label="Texture button size" value={size || "default"} onValueChange={value => setSize(value as TextureButtonProps["size"])} options={["sm", "default", "lg", "icon"].map(value => ({ value, label: value }))} /></label>
      <label><input type="checkbox" checked={disabled} onChange={e => setDisabled(e.target.checked)} /> Disabled</label>
    </div>
    <div className="variants">{variants.map(variant => {
      const icon = variant === "icon" || size === "icon"
      const title = variant.charAt(0).toUpperCase() + variant.slice(1)
      return <div className="sample" key={variant}>
        <div><TextureButton variant={variant} size={variant === "icon" ? "icon" : size} disabled={disabled} aria-label={icon ? `${title} action` : undefined} onClick={() => setCount(n => n + 1)}>
          {icon ? <Arrow /> : title}
        </TextureButton></div>
        <code>{variant}</code>
      </div>
    })}</div>
    <div className="tag-example"><div><TextureButton variant="accent" disabled={disabled} onClick={() => setCount(n => n + 1)}>Continue <Arrow /></TextureButton></div><span role="status">{count ? `Clicked ${count} times` : "Click to try"}</span></div>
  </div>
}
