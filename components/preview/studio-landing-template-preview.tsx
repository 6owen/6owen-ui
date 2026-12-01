import { useEffect, useRef, useState } from "react"

const pageUrl = "/assets/components/studio-landing-template.html"

export default function StudioLandingTemplatePreview({ compact = false }: { compact?: boolean }) {
  const stage = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.25)

  useEffect(() => {
    const element = stage.current
    if (!compact || !element) return
    function resize() { setScale(element!.clientWidth / 1100) }
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    resize()
    return () => observer.disconnect()
  }, [compact])

  return <div className="studio-template-preview" data-compact={compact} ref={stage}>
    {!compact && <div className="studio-template-preview-tools"><a href={pageUrl} target="_blank" rel="noreferrer">Open full page ↗</a></div>}
    <div className="studio-template-preview-viewport" inert={compact || undefined} aria-hidden={compact || undefined}>
      <iframe title="Studio Landing Template" loading="lazy" src={pageUrl} tabIndex={compact ? -1 : undefined}
        style={compact ? { transform: `scale(${scale})` } : undefined} />
    </div>
  </div>
}
