import { useEffect, useRef, useState } from "react"

const pageUrl = "/assets/components/rex-template.html"
const desktopWidth = 1190

export default function BentoTerminalTemplatePreview({ compact = false }: { compact?: boolean }) {
  const viewport = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(.25)
  useEffect(() => {
    const element = viewport.current
    if (!element || !compact) return
    const resize = () => setScale(element.clientWidth / desktopWidth)
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    resize()
    return () => observer.disconnect()
  }, [compact])

  return <div className="bento-terminal-preview" data-compact={compact} ref={viewport}>
    <div className="bento-terminal-viewport" inert={compact || undefined} aria-hidden={compact || undefined}>
      <iframe title="Rex Landing Template" loading="lazy" src={pageUrl}
        tabIndex={compact ? -1 : undefined} style={compact ? { width: desktopWidth, transform: `scale(${scale})` } : undefined} />
    </div>
  </div>
}
