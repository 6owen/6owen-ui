import { useState } from "react"
import { PaperTexture, type PaperTextureVariant } from "../ui/paper-texture"
import { PreviewCustomize, PreviewRange } from "./preview-customize"
import styles from "./evergarden-background-preview.css"

const papers = [
  { value: "off", label: "关闭" },
  { value: "rice", label: "宣纸" },
  { value: "cotton", label: "棉纸" },
  { value: "fine", label: "细颗粒" },
] as const

const names = { off: "Paper Texture", rice: "Rice Paper", cotton: "Cotton Paper", fine: "Fine Grain" }

export default function PaperTexturePreview({ compact = false }: { compact?: boolean }) {
  const [variant, setVariant] = useState<PaperTextureVariant>("rice")
  const [opacity, setOpacity] = useState(1)

  return <div className={`demo evergarden-background-demo ${compact ? "compact" : ""}`}>
    <style>{styles}</style>
    <PaperTexture className="evergarden-background-surface evergarden-background-surface--paper"
      variant={variant} opacity={opacity} animated={!compact}>
      <h3>{names[variant]}</h3>
    </PaperTexture>
    {!compact && <PreviewCustomize name="Paper Texture">
      <div className="evergarden-paper-options" role="group" aria-label="纸张纹理">
        {papers.map(paper => <button key={paper.value} type="button" aria-pressed={variant === paper.value}
          onClick={() => setVariant(paper.value)}>{paper.label}</button>)}
      </div>
      <PreviewRange label="纹理强度" value={opacity} onChange={setOpacity} min={0} max={1} step={.01}
        format={value => `${Math.round(value * 100)}%`} />
    </PreviewCustomize>}
  </div>
}
