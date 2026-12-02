import { useEffect, useRef, useState, type CSSProperties } from "react"
import { DistortionFooter } from "../ui/distortion-footer"

export default function DistortionFooterPreview({ compact = false }: { compact?: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  useEffect(() => {
    if (!compact || !host.current) return
    const element = host.current
    const resize = () => setScale(element.clientWidth / 1250)
    const observer = new ResizeObserver(resize)
    observer.observe(element); resize()
    return () => observer.disconnect()
  }, [compact])
  return <div ref={host} className={`distortion-footer-preview ${compact ? "compact" : ""}`} style={{ "--distortion-preview-scale": scale } as CSSProperties}>
    <style>{`
      .distortion-footer-preview { width: 100%; background: #fcfcf9; overflow: hidden; }
      .distortion-footer-preview.compact { display: grid; align-content: center; min-height: 260px; }
      .distortion-footer-preview.compact .distortion-footer { width: 1250px; transform: scale(var(--distortion-preview-scale)); transform-origin: top left; }
      .distortion-footer-preview.compact > .distortion-footer { margin-bottom: calc((var(--distortion-preview-scale) - 1) * 372px); }
    `}</style>
    <DistortionFooter />
  </div>
}
