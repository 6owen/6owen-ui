import type { CSSProperties, ReactNode } from "react"
import { CustomizeCard, CustomizeCardHeader, CustomizeCardTitle, CustomizeCardContent } from "../ui/customize-card"
import { PreviewSelect, type PreviewSelectOption } from "./preview-select"
import cardStyles from "../ui/customize-card.css"
import controlStyles from "./silk-controls.css"

/** Reuse the library's existing Customize surface and Silk control cells. */
export function PreviewCustomize({ name, children }: { name: string; children: ReactNode }) {
  return <CustomizeCard className="silk-controls preview-customize" role="region" aria-label={`Customize ${name}`}>
    <style>{cardStyles + controlStyles}</style>
    <CustomizeCardHeader><CustomizeCardTitle>Customize</CustomizeCardTitle></CustomizeCardHeader>
    <CustomizeCardContent className="silk-control-grid">{children}</CustomizeCardContent>
  </CustomizeCard>
}

export function PreviewRange({ label, value, onChange, min, max, step, suffix = "", format }: {
  label: string; value: number; onChange(value: number): void; min: number; max: number; step: number; suffix?: string; format?: (value: number) => string
}) {
  return <label className="silk-control silk-range-control" style={{ "--silk-progress": `${(value - min) / (max - min) * 100}%` } as CSSProperties}>
    <span className="silk-range-ticks" aria-hidden="true" /><span className="silk-range-fill" aria-hidden="true" />
    <span className="silk-control-label">{label}</span><output className="silk-control-value">{format ? format(value) : value}{suffix && <span className="silk-unit">{suffix}</span>}</output>
    <input type="range" aria-label={label} min={min} max={max} step={step} value={value} onChange={event => onChange(Number(event.target.value))} />
  </label>
}

export function PreviewToggle({ label, checked, onChange }: { label: string; checked: boolean; onChange(value: boolean): void }) {
  return <label className="silk-control silk-switch-control"><span>{label}</span>
    <input type="checkbox" role="switch" aria-label={label} checked={checked} onChange={event => onChange(event.target.checked)} />
    <span className="silk-switch-track" aria-hidden="true" />
  </label>
}

export function PreviewChoice({ label, value, options, onChange }: { label: string; value: string; options: readonly PreviewSelectOption[]; onChange(value: string): void }) {
  return <div className="silk-control silk-select-control"><span>{label}</span><PreviewSelect aria-label={label} value={value} options={options} onValueChange={onChange} /></div>
}
