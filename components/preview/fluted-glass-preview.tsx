import { useId, useState } from "react"
import { FlutedGlass, type FlutedGlassType } from "../ui/fluted-glass"
import { CustomizeCard, CustomizeCardHeader, CustomizeCardTitle, CustomizeCardContent } from "../ui/customize-card"
import { PreviewSelect } from "./preview-select"
import cardStyles from "../ui/customize-card.css"
import controlStyles from "./texture-controls.css"
import previewStyles from "./fluted-glass-preview.css"

const glassTypes = [
  { value: "fluted", label: "Fluted" },
  { value: "cross", label: "Cross" },
  { value: "romb", label: "Diamond" },
  { value: "circle", label: "Rings" },
] as const

function ColorStudy() {
  const id = useId()
  const coralId = `${id}-coral`
  const blueId = `${id}-blue`
  const yellowId = `${id}-yellow`
  const titleId = `${id}-title`

  return <svg className="fluted-glass-preview-art" viewBox="0 0 720 440" preserveAspectRatio="xMidYMid slice" role="img" aria-labelledby={titleId}>
    <title id={titleId}>A coral flower, blue sphere and golden orb with crisp edges outside the glass</title>
    <defs>
      <linearGradient id={coralId} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#ffb193" /><stop offset=".5" stopColor="#f58479" /><stop offset="1" stopColor="#d65c72" />
      </linearGradient>
      <radialGradient id={blueId} cx=".3" cy=".22" r=".86">
        <stop stopColor="#bedde4" /><stop offset=".45" stopColor="#689ebe" /><stop offset="1" stopColor="#315674" />
      </radialGradient>
      <radialGradient id={yellowId} cx=".3" cy=".25" r=".85">
        <stop stopColor="#fff1c0" /><stop offset=".55" stopColor="#eccb76" /><stop offset="1" stopColor="#c89f48" />
      </radialGradient>
    </defs>
    <ellipse cx="370" cy="362" rx="242" ry="25" fill="var(--glass-study-shadow)" opacity=".24" />
    <path d="M162 345c42-34 84-74 89-117" fill="none" stroke="#7e967c" strokeWidth="15" strokeLinecap="round" />
    <path d="M207 306c-30 2-50-12-51-35 28-9 51 5 51 35Z" fill="#93aa87" />
    <g transform="translate(249 208)" fill={`url(#${coralId})`}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => <ellipse key={angle} cx="0" cy="-55" rx="40" ry="68" transform={`rotate(${angle})`} />)}
      <circle r="37" fill="#e4b459" />
      <circle r="24" fill="#efc670" />
    </g>
    <circle cx="506" cy="257" r="105" fill={`url(#${blueId})`} />
    <path d="M437 246c15-47 56-68 95-49" fill="none" stroke="#d2e8ed" strokeWidth="3" strokeLinecap="round" opacity=".28" />
    <circle cx="455" cy="103" r="48" fill={`url(#${yellowId})`} />
    <circle cx="123" cy="114" r="10" fill="#a8b699" />
    <circle cx="593" cy="128" r="5" fill="#de9879" />
  </svg>
}

export default function FlutedGlassPreview({ compact = false }: { compact?: boolean }) {
  const [type, setType] = useState<FlutedGlassType>("fluted")
  const [angle, setAngle] = useState(90)
  const [showGlass, setShowGlass] = useState(true)
  const id = useId()
  const isCircular = type === "circle"
  const label = glassTypes.find(option => option.value === type)?.label ?? "Fluted"

  const scene = <div className="fluted-glass-preview-stage">
    <ColorStudy />
    {showGlass && <FlutedGlass type={type} angle={angle} className="fluted-glass-preview-panel">
      <span className="fluted-glass-preview-label">{label}</span>
    </FlutedGlass>}
  </div>

  if (compact) return <div className="demo compact fluted-glass-demo">
    <style>{previewStyles}</style>
    {scene}
  </div>

  return <div className="demo fluted-glass-demo">
    <style>{cardStyles + controlStyles + previewStyles}</style>
    {scene}
    <CustomizeCard className="fluted-glass-preview-customize" role="region" aria-label="Customize Fluted Glass">
      <CustomizeCardHeader><CustomizeCardTitle>Customize</CustomizeCardTitle></CustomizeCardHeader>
      <CustomizeCardContent>
        <div className="texture-controls-grid" data-columns="2">
          <div className="texture-control"><span>Pattern</span>
            <PreviewSelect aria-label="Glass pattern" value={type} options={glassTypes} onValueChange={value => {
              const nextType = value as FlutedGlassType
              setType(nextType)
              setAngle(nextType === "romb" ? 45 : 90)
            }} />
          </div>
          <label className="texture-control texture-opacity-control fluted-glass-preview-angle" htmlFor={`${id}-angle`} data-disabled={isCircular || undefined}>
            <span>Angle <output htmlFor={`${id}-angle`}>{isCircular ? "—" : `${angle}°`}</output></span>
            <input id={`${id}-angle`} aria-label="Glass angle" aria-describedby={isCircular ? `${id}-angle-note` : undefined} type="range" min="0" max="180" step="1" value={angle} disabled={isCircular} onChange={event => setAngle(Number(event.target.value))} />
          </label>
        </div>
        {isCircular && <p id={`${id}-angle-note`} className="fluted-glass-preview-note">Rings are circular, so angle does not apply.</p>}
        <div className="fluted-glass-preview-footer">
          <label className="fluted-glass-preview-toggle"><input type="checkbox" checked={showGlass} onChange={event => setShowGlass(event.target.checked)} />Show glass</label>
          <button type="button" onClick={() => { setType("fluted"); setAngle(90); setShowGlass(true) }}>Reset</button>
        </div>
      </CustomizeCardContent>
    </CustomizeCard>
  </div>
}
