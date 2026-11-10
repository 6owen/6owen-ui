import { useState } from "react"
import { ScrollFadeHeader } from "../ui/scroll-fade-header"
import { PreviewCustomize, PreviewRange, PreviewToggle } from "./preview-customize"
import { HeaderDemoContent, HeaderDemoFooter, HeaderDemoNav, headerDemoStyles } from "./scroll-header-demo"

export default function ScrollFadeHeaderPreview({ compact = false }: { compact?: boolean }) {
  const [fade, setFade] = useState(true)
  const [fadeSize, setFadeSize] = useState(40)
  return <div className={`header-demo ${compact ? "compact" : ""}`}>
    <style>{headerDemoStyles}</style>
    <ScrollFadeHeader className="header-demo-fade" height={compact ? 260 : 480} fade={fade} fadeSize={fadeSize} header={<HeaderDemoNav />} footer={<HeaderDemoFooter />} mainLabel="Scroll Fade Header demo content">
      <HeaderDemoContent variant="fade" compact={compact} />
    </ScrollFadeHeader>
    {!compact && <PreviewCustomize name="Scroll Fade Header">
      <PreviewToggle label="Edge fade" checked={fade} onChange={setFade} />
      <PreviewRange label="Fade size" value={fadeSize} min={8} max={80} step={4} suffix="px" onChange={setFadeSize} />
    </PreviewCustomize>}
  </div>
}
