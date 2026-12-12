import { useLayoutEffect, useRef } from 'react'

interface Template {
  id: string
  title: string
  background: string
  height: string
  thumbnail: { width: number; height?: number; crop: number; minScale?: number }
  clipboard?: boolean
}

export function createTemplatePreview({ id, title, background, height, thumbnail, clipboard }: Template) {
  return function TemplatePreview({ compact = false }: { compact?: boolean }) {
    const frame = useRef<HTMLIFrameElement>(null)
    useLayoutEffect(() => {
      const page = frame.current
      const viewport = page?.parentElement
      if (!compact || !page || !viewport) return
      const fit = () => {
        const scale = Math.max(thumbnail.minScale ?? 0, viewport.clientWidth / thumbnail.width)
        // Single-screen templates need the entire viewport, including bottom controls.
        if (!thumbnail.height && scale) page.style.height = `${viewport.clientHeight / scale}px`
        page.style.transform = `scale(${scale})`
      }
      fit()
      const observer = new ResizeObserver(fit)
      observer.observe(viewport)
      return () => {
        observer.disconnect()
        page.style.removeProperty('transform')
        if (!thumbnail.height) page.style.removeProperty('height')
      }
    }, [compact])

    return (
      <div className="template-frame" data-compact={compact} inert={compact || undefined}
        aria-hidden={compact || undefined} style={{ background, height: compact ? thumbnail.crop : height }}>
        <iframe ref={frame} title={title} loading="lazy" src={`/assets/components/${id}.html`}
          tabIndex={compact ? -1 : undefined} allow={clipboard ? 'clipboard-write' : undefined}
          style={compact ? { width: thumbnail.width, height: thumbnail.height } : undefined} />
      </div>
    )
  }
}
