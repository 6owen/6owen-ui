import { useState } from "react"
import { GlassAvatar } from "../ui/glass-avatar"
import styles from "./glass-avatar-preview.css"

export default function GlassAvatarPreview({ compact = false }: { compact?: boolean }) {
  const [size, setSize] = useState(52)
  return <div className={`glass-avatar-demo${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <div className="glass-avatar-memory-faces" aria-label="People and AI">
      <GlassAvatar size={size} src="assets/avatars/avatar-2.webp" name="Maya" />
      <span aria-hidden="true">↔</span>
      <GlassAvatar size={size} kind="bot" src="assets/glossy-chat/avatar-robot.svg" name="Kuta" />
    </div>
    {!compact && <>
      <div className="glass-avatar-demo-sizes">{[24, 36, 52, 72].map(value => <button type="button" aria-pressed={size === value} key={value} onClick={() => setSize(value)}>{value}</button>)}</div>
      <div className="glass-avatar-demo-fallbacks"><GlassAvatar size={30} name="Maya" /><GlassAvatar size={30} kind="bot" name="Kuta" /><GlassAvatar size={30} name="Loading" loading /></div>
    </>}
  </div>
}
