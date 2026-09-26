import { useId } from "react"
import controlStyles from "./texture-controls.css"

interface TextureOpacityControlProps {
  value: number
  onValueChange: (value: number) => void
  label?: string
  step?: number
}

/** Shared appearance for the texture previews' opacity controls. */
export function TextureOpacityControl({ value, onValueChange, label = "Opacity", step = 0.05 }: TextureOpacityControlProps) {
  const id = useId()
  return <>
    <style>{controlStyles}</style>
    <label className="texture-control texture-opacity-control" htmlFor={id}>
      <span>{label}<output htmlFor={id}>{Number((value * 100).toFixed(1))}%</output></span>
      <input id={id} aria-label={label} type="range" min="0" max="1" step={step} value={value} onChange={event => onValueChange(Number(event.target.value))} />
    </label>
  </>
}
