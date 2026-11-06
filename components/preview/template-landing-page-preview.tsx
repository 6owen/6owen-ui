import { useEffect, useRef, useState, type CSSProperties } from "react"

export default function TemplateLandingPagePreview({ compact = false }: { compact?: boolean }) {
  const container = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.3)
  useEffect(() => {
    if (!compact || !container.current) return
    const element = container.current
    const resize = () => setScale(Math.max(0.1, element.clientWidth / 1440))
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    resize()
    return () => observer.disconnect()
  }, [compact])

  return (
    <div ref={container} className="template-landing-preview" data-compact={compact}
      inert={compact || undefined} aria-hidden={compact || undefined}
      style={{ "--template-preview-scale": scale } as CSSProperties}>
      <iframe title="Template Landing Page" src="/assets/components/template-landing-page.html"
        loading="lazy" tabIndex={compact ? -1 : undefined} />
    </div>
  )
}
