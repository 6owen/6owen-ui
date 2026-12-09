import { useEffect, useRef, useState } from "react"

const previewUrl = "/assets/components/deckclip-template.html"
const compactWidth = 1200

export default function DeckclipTemplatePreview({ compact = false }: { compact?: boolean }) {
  const viewport = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.24)

  useEffect(() => {
    const element = viewport.current
    if (!compact || !element) return
    function fit() { setScale(element!.clientWidth / compactWidth) }
    const observer = new ResizeObserver(fit)
    observer.observe(element)
    fit()
    return () => observer.disconnect()
  }, [compact])

  return <div className="deckclip-gallery" data-compact={compact}>
    {!compact && <div className="deckclip-gallery-links">
      <a href={previewUrl} target="_blank" rel="noreferrer">Open full site ↗</a>
      <a href={previewUrl + "?page=%2Fzh-cn"} target="_blank" rel="noreferrer">中文版 ↗</a>
    </div>}
    <div className="deckclip-gallery-frame" ref={viewport} inert={compact || undefined} aria-hidden={compact || undefined}>
      <iframe title="Deckclip Website Template" src={previewUrl} loading="lazy" allow="clipboard-write"
        tabIndex={compact ? -1 : undefined}
        style={compact ? { width: compactWidth, transform: "scale(" + scale + ")" } : undefined} />
    </div>
  </div>
}
