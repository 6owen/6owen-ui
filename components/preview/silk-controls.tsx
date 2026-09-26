import { useId, type CSSProperties } from 'react'
import { cn } from '../lib/utils'
import { CustomizeCard, CustomizeCardHeader, CustomizeCardTitle, CustomizeCardContent } from '../ui/customize-card'
import cardStyles from '../ui/customize-card.css'
import controlStyles from './silk-controls.css'
import { PreviewSelect } from './preview-select'

export const original = {
  speed: 5, scale: 1, color: '#7b7481', highlightColor: '#ffffff',
  noiseIntensity: 1.5, rotation: 0,
}
export const workAgent = { ...original, color: '#cacecb', noiseIntensity: 0.4 }
export type Settings = typeof original

const sliders = [
  { key: 'speed', label: 'Speed', min: 0, max: 10, step: 0.1 },
  { key: 'scale', label: 'Scale', min: 0.5, max: 3, step: 0.1 },
  { key: 'noiseIntensity', label: 'Noise', min: 0, max: 3, step: 0.1 },
  { key: 'rotation', label: 'Rotation', min: 0, max: 6.28, step: 0.01 },
] as const

interface SilkControlsProps {
  settings: Settings
  onSettingsChange: (settings: Settings) => void
  paused: boolean
  onPausedChange: (paused: boolean) => void
  compact?: boolean
  className?: string
}

export function SilkControls({ settings, onSettingsChange, paused, onPausedChange, compact = false, className }: SilkControlsProps) {
  const presetId = useId()
  function set<K extends keyof Settings>(key: K, value: Settings[K]) {
    onSettingsChange({ ...settings, [key]: value })
  }
  const matches = (preset: Settings) => (Object.keys(preset) as (keyof Settings)[])
    .every(key => settings[key] === preset[key])
  const preset = matches(workAgent) ? 'work-agent' : matches(original) ? 'original' : 'custom'

  return <CustomizeCard className={cn('silk-controls', className)} role="region" aria-label="Customize Silk">
    <style>{cardStyles + controlStyles}</style>
    <CustomizeCardHeader><CustomizeCardTitle>Customize</CustomizeCardTitle></CustomizeCardHeader>
    <CustomizeCardContent className="silk-control-grid">
          {!compact && <><label htmlFor={presetId} className="silk-control silk-select-control">
            <span>Preset</span>
            <PreviewSelect id={presetId} aria-label="Preset" value={preset} onValueChange={value => onSettingsChange(value === 'original' ? original : workAgent)} options={[
              { value: 'work-agent', label: 'Work Agent' },
              { value: 'original', label: 'Original' },
              { value: 'custom', label: 'Custom', disabled: true },
            ]} />
          </label>
          {([{ key: 'color', label: 'Shadow' }, { key: 'highlightColor', label: 'Highlight' }] as const).map(({ key, label }) => <label className="silk-control silk-color-control" key={key}>
            <span>{label}</span>
            <span className="silk-color-values">
              <input aria-label={`${label} color`} type="color" value={settings[key]} onChange={e => set(key, e.target.value)} />
              <output className="silk-color-hex">{settings[key]}</output>
            </span>
          </label>)}
          </>}
          {sliders.filter(({ key }) => !compact || key === 'speed' || key === 'noiseIntensity').map(({ key, label, ...range }) => <label className="silk-control silk-range-control" key={key} style={{ '--silk-progress': `${(settings[key] - range.min) / (range.max - range.min) * 100}%` } as CSSProperties}>
            <span className="silk-range-ticks" aria-hidden="true" />
            <span className="silk-range-fill" aria-hidden="true" />
            <span className="silk-control-label">{label}</span>
            <output className="silk-control-value">{settings[key]}{key === 'rotation' && <span className="silk-unit">rad</span>}</output>
            <input type="range" aria-label={label} {...range} value={settings[key]} onChange={e => set(key, Number(e.target.value))} />
          </label>)}
          {!compact && <label className="silk-control silk-switch-control">
            <span>Pause</span>
            <input type="checkbox" role="switch" aria-label="Pause animation" checked={paused} onChange={e => onPausedChange(e.target.checked)} />
            <span className="silk-switch-track" aria-hidden="true" />
          </label>}
    </CustomizeCardContent>
  </CustomizeCard>
}
