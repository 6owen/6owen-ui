import { useState } from "react"
import { CrommaAvatar } from "../ui/cromma-avatar"
import styles from "./cromma-avatar-preview.css"

export default function CrommaAvatarPreview({ compact = false }: { compact?: boolean }) {
  const [size, setSize] = useState(52)
  return <div className={`cromma-avatar-demo${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <div className="cromma-avatar-memory-faces" aria-label="People and AI">
      <CrommaAvatar size={size} src="assets/avatars/avatar-2.webp" name="Maya" />
      <span aria-hidden="true">↔</span>
      <CrommaAvatar size={size} kind="bot" src="assets/cromma-network/avatar-robot.svg" name="Kuta" />
    </div>
    {!compact && <>
      <div className="cromma-avatar-demo-sizes">{[24, 36, 52, 72].map(value => <button type="button" aria-pressed={size === value} key={value} onClick={() => setSize(value)}>{value}</button>)}</div>
      <div className="cromma-avatar-demo-fallbacks"><CrommaAvatar size={30} name="Maya" /><CrommaAvatar size={30} kind="bot" name="Kuta" /><CrommaAvatar size={30} name="Loading" loading /></div>
    </>}
  </div>
}
