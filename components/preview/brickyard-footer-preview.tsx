import { useEffect, useRef, useState, type CSSProperties } from "react"
import { BrickyardFooter } from "../ui/brickyard-footer"

export default function BrickyardFooterPreview({ compact = false }: { compact?: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  useEffect(() => {
    if (!compact || !host.current) return
    const element = host.current
    const resize = () => setScale(element.clientWidth / 1280)
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    resize()
    return () => observer.disconnect()
  }, [compact])
  return <div ref={host} className={`brickyard-preview ${compact ? "compact" : ""}`} style={{ "--brickyard-scale": scale } as CSSProperties}>
    <style>{`
      .brickyard-preview { width: 100%; overflow: hidden; background: white; }
      .brickyard-preview.compact { height: calc(760px * var(--brickyard-scale)); min-height: 220px; }
      .brickyard-preview.compact .brickyard-footer { width: 1280px; transform: scale(var(--brickyard-scale)); transform-origin: top left; }
    `}</style>
    <BrickyardFooter />
  </div>
}
