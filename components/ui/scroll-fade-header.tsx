"use client"

import { useEffect, useRef, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from "react"
import "./scroll-fade-header.css"

export interface ScrollFadeHeaderProps extends Omit<ComponentPropsWithoutRef<"div">, "children"> {
  header: ReactNode
  children: ReactNode
  footer?: ReactNode
  height?: CSSProperties["height"]
  fade?: boolean
  /** Maximum depth in pixels; also capped at 12% of the main viewport. */
  fadeSize?: number
  /** Scroll distance over which the edge fades in or out, in pixels. */
  revealDistance?: number
  mainLabel?: string
}

/** Landing-page shell using shadcn's scroll-fade on its main scroll viewport. */
export function ScrollFadeHeader({
  header, children, footer, height = 480, fade = true, fadeSize = 40,
  revealDistance = 96, mainLabel = "Page content", className, style, ...props
}: ScrollFadeHeaderProps) {
  const viewportRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const depth = Number.isFinite(fadeSize) ? Math.max(0, fadeSize) : 40
  const distance = Number.isFinite(revealDistance) ? Math.max(1, revealDistance) : 96

  useEffect(() => {
    const viewport = viewportRef.current
    const content = contentRef.current
    // Supporting browsers use the original CSS utility without scroll listeners.
    if (!viewport || !content || globalThis.CSS?.supports?.("animation-timeline: scroll()")) return
    const update = () => {
      const max = Math.max(0, viewport.scrollHeight - viewport.clientHeight)
      const top = Math.max(0, Math.min(max, viewport.scrollTop))
      const size = fade ? Math.min(depth, viewport.clientHeight * 0.12) : 0
      const edge = (remaining: number) => {
        const progress = Math.min(1, remaining / distance)
        return `${size * progress * progress * (3 - 2 * progress)}px`
      }
      viewport.style.setProperty("--scroll-fade-t", edge(top))
      viewport.style.setProperty("--scroll-fade-b", edge(max - top))
    }
    update()
    viewport.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(update)
    observer?.observe(viewport)
    observer?.observe(content)
    return () => {
      viewport.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
      observer?.disconnect()
    }
  }, [fade, depth, distance])

  const variables = { "--scroll-fade-size": `min(12%, ${depth}px)`, "--scroll-fade-reveal": `${distance}px` } as CSSProperties
  return <div {...props} className={["scroll-fade-header", className].filter(Boolean).join(" ")} style={{ height, ...style }}>
    <header className="scroll-fade-header-top">{header}</header>
    <main ref={viewportRef} className={`scroll-fade-header-main scroll-fade${fade ? "" : " scroll-fade-none"}`} style={variables} tabIndex={0} aria-label={mainLabel}>
      <div ref={contentRef} className="scroll-fade-header-content">{children}</div>
    </main>
    {footer != null && <footer className="scroll-fade-header-bottom">{footer}</footer>}
  </div>
}

export default ScrollFadeHeader
