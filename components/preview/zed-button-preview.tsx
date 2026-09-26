import { useId, useState } from "react"
import { ZedButton, type ZedButtonProps } from "../ui/zed-button"
import { PreviewSelect } from "./preview-select"

const colorVariants = ["ink", "info", "warning", "danger"] as const

function Download() {
  return <svg data-icon="inline-start" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>
}
function Github() {
  return <svg data-icon="inline-start" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4M9 18c-4.51 2-5-2-7-2" /></svg>
}
function Arrow() {
  return <svg data-icon="inline-end" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
}

export default function ZedButtonPreview({ compact = false }: { compact?: boolean }) {
  const sizeId = useId()
  const [size, setSize] = useState<ZedButtonProps["size"]>("default")
  const [disabled, setDisabled] = useState(false)
  const [shortcuts, setShortcuts] = useState(true)
  const [lastAction, setLastAction] = useState("")
  return <div className={compact ? "demo compact" : "demo"}>
    <div className="controls">
      <label htmlFor={sizeId}>Size <PreviewSelect id={sizeId} aria-label="Zed button size" value={size || "default"} onValueChange={value => setSize(value as ZedButtonProps["size"])} options={["sm", "default"].map(value => ({ value, label: value }))} /></label>
      <label><input type="checkbox" checked={disabled} onChange={e => setDisabled(e.target.checked)} /> Disabled</label>
      <label><input type="checkbox" checked={shortcuts} onChange={e => setShortcuts(e.target.checked)} /> Key hints</label>
    </div>
    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-7">
      <div className="sample"><ZedButton size={size} disabled={disabled} icon={<Download />} shortcut={shortcuts ? "D" : undefined} onClick={() => setLastAction("Download now")}>Download now</ZedButton><code>primary</code></div>
      {colorVariants.map(variant => <div className="sample" key={variant}>
        <ZedButton variant={variant} size={size} disabled={disabled} shortcut={shortcuts ? variant[0].toUpperCase() : undefined} onClick={() => setLastAction(variant)}>{variant.charAt(0).toUpperCase() + variant.slice(1)}</ZedButton>
        <code>{variant}</code>
      </div>)}
      <div className="sample"><ZedButton variant="secondary" size={size} disabled={disabled} icon={<Github />} shortcut={shortcuts ? "C" : undefined} onClick={() => setLastAction("Clone source")}>Clone source</ZedButton><code>secondary</code></div>
      <div className="sample"><ZedButton variant="ghost" size={size} disabled={disabled} icon={<Arrow />} iconPosition="end" onClick={() => setLastAction("View Roadmap")}>View Roadmap</ZedButton><code>ghost</code></div>
    </div>
    <div className="tag-example"><ZedButton variant="ghost" size="sm" disabled={disabled} shortcut={shortcuts ? "S" : undefined} onClick={() => setLastAction("Sign up")}>Sign up</ZedButton><span role="status">{lastAction ? `${lastAction} clicked` : "Click to try · Key hints are visual only"}</span></div>
  </div>
}
