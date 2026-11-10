import { useRef, useState } from "react"
import { ScrollHideHeader } from "../ui/scroll-hide-header"
import { PreviewCustomize, PreviewRange } from "./preview-customize"
import { HeaderDemoContent, HeaderDemoFooter, HeaderDemoNav, headerDemoStyles } from "./scroll-header-demo"

export default function ScrollHideHeaderPreview({ compact = false }: { compact?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [hideAfter, setHideAfter] = useState(150)
  return <div className={`header-demo ${compact ? "compact" : ""}`}>
    <style>{headerDemoStyles}</style>
    <div className="header-demo-page header-demo-hide" ref={containerRef} tabIndex={0} role="region" aria-label="Scroll Hide Header demo">
      <ScrollHideHeader position="sticky" containerRef={containerRef} hideAfter={hideAfter}>
        <HeaderDemoNav />
      </ScrollHideHeader>
      <main><HeaderDemoContent variant="hide" compact={compact} /></main>
      <footer><HeaderDemoFooter /></footer>
    </div>
    {!compact && <PreviewCustomize name="Scroll Hide Header">
      <PreviewRange label="Hide after" value={hideAfter} min={0} max={300} step={10} suffix="px" onChange={setHideAfter} />
    </PreviewCustomize>}
  </div>
}
