import { useState, type ComponentType, type ComponentProps } from "react"
import { CustomizeCard, CustomizeCardHeader, CustomizeCardTitle, CustomizeCardContent } from "../ui/customize-card"
import { TextureOpacityControl } from "./texture-controls"
import cardStyles from "../ui/customize-card.css"
import styles from "./paper-preview.css"

export function PaperPreview({ compact, Surface, dark = false, laper = false }: { compact: boolean; Surface: ComponentType<ComponentProps<"div"> & { opacity?: number }>; dark?: boolean; laper?: boolean }) {
  const [opacity, setOpacity] = useState(laper ? .35 : dark ? .18 : 1)
  return <div className={`demo paper-demo ${compact ? "compact" : ""}`}>
    <style>{styles + (!compact ? cardStyles : "")}</style>
    <Surface opacity={opacity} className="paper-preview-sheet">
      <div className="paper-preview-heading"><span>6OWEN — PAPER STUDIES</span><span>{laper ? "03" : dark ? "02" : "01"}</span></div>
      <div className="paper-preview-main"><span className="paper-preview-edition">{dark ? "AFTER HOURS" : "A MOMENT OF QUIET"}</span>
        <h3>{dark ? <>Ideas after<br />midnight.</> : <>A space for<br />little ideas.</>}</h3>
        <p>{dark ? "Leave a thought. Let it glow." : "A soft surface for the things worth keeping."}</p>
      </div>
      <div className="paper-preview-footer"><span>{laper ? "Laper paper texture" : dark ? "Rough black paper" : "SVG paper texture"}</span><span>✳</span></div>
    </Surface>
    {!compact && <CustomizeCard className="mt-4">
      <CustomizeCardHeader><CustomizeCardTitle>Customize</CustomizeCardTitle></CustomizeCardHeader>
      <CustomizeCardContent><TextureOpacityControl value={opacity} onValueChange={setOpacity} /></CustomizeCardContent>
    </CustomizeCard>}
  </div>
}
