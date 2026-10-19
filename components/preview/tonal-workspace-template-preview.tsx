import { useContext, useEffect, useRef, useState, type CSSProperties } from "react"
import { PreviewSelectPortalContext } from "./preview-select"
import { TonalWorkspaceTemplate } from "../ui/tonal-workspace-template"

export default function TonalWorkspaceTemplatePreview({ compact = false }: { compact?: boolean }) {
  const portalContainer = useContext(PreviewSelectPortalContext)
  const [scale, setScale] = useState(.4)
  const frame = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!compact || !frame.current) return
    const target = frame.current
    const resize = () => setScale(Math.max(.1, Math.min((target.clientWidth - 32) / 1080, 244 / 640)))
    const observer = new ResizeObserver(resize)
    observer.observe(target)
    resize()
    return () => observer.disconnect()
  }, [compact])
  if (compact) return <div ref={frame} className="tonal-preview-compact" inert aria-hidden="true" style={{ "--tonal-preview-scale": scale } as CSSProperties}><div className="tonal-preview-compact-canvas"><TonalWorkspaceTemplate portalContainer={portalContainer} initialPage="dashboard" sidebarWidth={232} detailWidth={300} defaultTheme="dark"/></div></div>
  return <div className="tonal-preview"><TonalWorkspaceTemplate portalContainer={portalContainer} initialPage="dashboard" sidebarWidth={232} detailWidth={300} responsive defaultTheme="dark"/></div>
}
