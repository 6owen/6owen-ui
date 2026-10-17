import { useState } from "react"
import { PortholeAvatar } from "../ui/porthole-avatar"
import { PreviewChoice, PreviewCustomize, PreviewRange, PreviewToggle } from "./preview-customize"
import styles from "./tactile-preview.css"

export default function PortholeAvatarPreview({ compact = false }: { compact?: boolean }) {
  const [size, setSize] = useState(88)
  const [portrait, setPortrait] = useState("avatar-3")
  const [glass, setGlass] = useState(true)
  return <div className={`demo tactile-demo${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <div className="tactile-preview-stage">
      <div className="tactile-samples">
        <div className="tactile-sample"><PortholeAvatar src={`assets/avatars/${portrait}.webp`} name="Alex Rivera" size={size} glass={glass} />{!compact && <span className="tactile-sample-caption">Photo</span>}</div>
        <div className="tactile-sample"><PortholeAvatar alt="Empty porthole" size={size} glass={glass} />{!compact && <span className="tactile-sample-caption">Empty</span>}</div>
        {!compact && <div className="tactile-sample"><PortholeAvatar name="Sam Lee" size={size} glass={glass} /><span className="tactile-sample-caption">Initials</span></div>}
      </div>
    </div>
    {!compact && <PreviewCustomize name="Porthole Avatar">
      <PreviewRange label="Height" value={size} min={44} max={144} step={4} suffix="px" onChange={setSize} />
      <PreviewChoice label="Portrait" value={portrait} onChange={setPortrait} options={[{ value: "avatar-3", label: "Portrait 1" }, { value: "avatar-6", label: "Portrait 2" }]} />
      <PreviewToggle label="Glass" checked={glass} onChange={setGlass} />
    </PreviewCustomize>}
  </div>
}
