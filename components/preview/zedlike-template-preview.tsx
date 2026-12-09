import { useEffect, useRef, useState } from "react"

const previewUrl = "/assets/components/zedlike-template.html"
const compactWidth = 1200

export default function ZedLikeTemplatePreview({ compact = false }: { compact?: boolean }) {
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

  return <div className="zedlike-gallery" data-compact={compact}>
    <div className="zedlike-gallery-frame" ref={viewport} inert={compact || undefined} aria-hidden={compact || undefined}>
      <iframe title="ZedLike Landing Template" src={previewUrl} loading="lazy" allow="clipboard-write"
        tabIndex={compact ? -1 : undefined}
        style={compact ? { width: compactWidth, transform: "scale(" + scale + ")" } : undefined} />
    </div>
  </div>
}
