import { useContext } from "react"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { PreviewSelectPortalContext } from "./preview-select-context"

/** The preview mount supplies a styled, themed portal outside clipped component tiles. */
export { PreviewSelectPortalContext } from "./preview-select-context"

export interface PreviewSelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface PreviewSelectProps {
  value: string
  onValueChange: (value: string) => void
  options: readonly PreviewSelectOption[]
  "aria-label": string
  id?: string
  className?: string
  disabled?: boolean
}

export function PreviewSelect({ value, onValueChange, options, "aria-label": ariaLabel, id, className, disabled }: PreviewSelectProps) {
  const container = useContext(PreviewSelectPortalContext)

  return <Select items={options} value={value} disabled={disabled} modal={false} onValueChange={nextValue => {
    if (nextValue !== null) onValueChange(nextValue)
  }}>
    <SelectTrigger id={id} aria-label={ariaLabel} size="sm" className={className}>
      <SelectValue />
    </SelectTrigger>
    <SelectContent container={container} positionMethod="fixed" alignItemWithTrigger={false}>
      <SelectGroup>
        {options.map(option => <SelectItem key={option.value} value={option.value} disabled={option.disabled}>{option.label}</SelectItem>)}
      </SelectGroup>
    </SelectContent>
  </Select>
}
