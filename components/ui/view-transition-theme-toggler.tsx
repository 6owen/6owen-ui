"use client"

// Reveal shapes adapted from Magic UI; blueprint flip and SVG adapted from Jhey.
// See view-transition-theme-toggler.LICENSE.md (MIT).
import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from "react"
import { flushSync } from "react-dom"
import "./view-transition-theme-toggler.css"

export type TransitionVariant = "blueprint" | "circle" | "square" | "triangle" | "diamond" | "hexagon" | "rectangle" | "star" | "diagonal"
export type ViewTransitionTheme = "light" | "dark"

export interface ViewTransitionThemeTogglerProps extends ComponentPropsWithoutRef<"button"> {
  duration?: number
  /** Smallest page scale for the blueprint variant. */
  scale?: number
  variant?: TransitionVariant
  /** Shape reveals expand from the viewport center. Blueprint and diagonal ignore this. */
  fromCenter?: boolean
  /** Pair with onThemeChange when using a theme provider such as next-themes. */
  theme?: ViewTransitionTheme
  onThemeChange?: (theme: ViewTransitionTheme) => void
}

function polygonCollapsed(point: string, vertexCount: number): string {
  const pairs = Array.from({ length: vertexCount }, () => point).join(", ")
  return `polygon(${pairs})`
}

// All coordinates are percentages of the snapshot reference box: Chrome 150
// renders absolute px clip-path coordinates on ::view-transition-new(root)
// unscaled on fractional display scales (e.g. Windows 150%) for the first
// transition after load, so px values land at the wrong position (#989).
function getThemeTransitionClipPaths(
  variant: TransitionVariant,
  cx: number,
  cy: number,
  maxRadius: number,
  viewportWidth: number,
  viewportHeight: number
): [string, string] {
  const toX = (x: number) => `${(x / viewportWidth) * 100}%`
  const toY = (y: number) => `${(y / viewportHeight) * 100}%`
  const point = (x: number, y: number) => `${toX(x)} ${toY(y)}`
  // circle() percentage radii resolve against hypot(w, h) / sqrt(2) of the reference box.
  const toRadius = (r: number) =>
    `${(r / (Math.hypot(viewportWidth, viewportHeight) / Math.SQRT2)) * 100}%`

  switch (variant) {
    case "circle":
      return [
        `circle(0% at ${point(cx, cy)})`,
        `circle(${toRadius(maxRadius)} at ${point(cx, cy)})`,
      ]
    case "square": {
      const halfW = Math.max(cx, viewportWidth - cx)
      const halfH = Math.max(cy, viewportHeight - cy)
      const halfSide = Math.max(halfW, halfH) * 1.05
      const end = [
        point(cx - halfSide, cy - halfSide),
        point(cx + halfSide, cy - halfSide),
        point(cx + halfSide, cy + halfSide),
        point(cx - halfSide, cy + halfSide),
      ].join(", ")
      return [polygonCollapsed(point(cx, cy), 4), `polygon(${end})`]
    }
    case "triangle": {
      const scale = maxRadius * 2.2
      const dx = (Math.sqrt(3) / 2) * scale
      const verts = [
        point(cx, cy - scale),
        point(cx + dx, cy + 0.5 * scale),
        point(cx - dx, cy + 0.5 * scale),
      ].join(", ")
      return [polygonCollapsed(point(cx, cy), 3), `polygon(${verts})`]
    }
    case "diamond": {
      // Slightly larger than the view-transition circle radius so axis-aligned coverage matches the circle reveal.
      const R = maxRadius * Math.SQRT2
      const end = [
        point(cx, cy - R),
        point(cx + R, cy),
        point(cx, cy + R),
        point(cx - R, cy),
      ].join(", ")
      return [polygonCollapsed(point(cx, cy), 4), `polygon(${end})`]
    }
    case "hexagon": {
      const R = maxRadius * Math.SQRT2
      const verts: string[] = []
      for (let i = 0; i < 6; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 3
        verts.push(point(cx + R * Math.cos(a), cy + R * Math.sin(a)))
      }
      return [
        polygonCollapsed(point(cx, cy), 6),
        `polygon(${verts.join(", ")})`,
      ]
    }
    case "rectangle": {
      const halfW = Math.max(cx, viewportWidth - cx)
      const halfH = Math.max(cy, viewportHeight - cy)
      const end = [
        point(cx - halfW, cy - halfH),
        point(cx + halfW, cy - halfH),
        point(cx + halfW, cy + halfH),
        point(cx - halfW, cy + halfH),
      ].join(", ")
      return [polygonCollapsed(point(cx, cy), 4), `polygon(${end})`]
    }
    case "star": {
      // Small overscan so the last frames never leave a 1px seam before the transition group ends.
      const innerRatio = 0.42
      const R = (maxRadius / innerRatio) * 1.03
      const starPolygon = (radius: number) => {
        const verts: string[] = []
        for (let i = 0; i < 5; i++) {
          const outerA = -Math.PI / 2 + (i * 2 * Math.PI) / 5
          verts.push(
            point(
              cx + radius * Math.cos(outerA),
              cy + radius * Math.sin(outerA)
            )
          )
          const innerA = outerA + Math.PI / 5
          verts.push(
            point(
              cx + radius * innerRatio * Math.cos(innerA),
              cy + radius * innerRatio * Math.sin(innerA)
            )
          )
        }
        return `polygon(${verts.join(", ")})`
      }
      const startR = Math.max(2, R * 0.025)
      return [starPolygon(startR), starPolygon(R)]
    }
    default:
      return [
        `circle(0% at ${point(cx, cy)})`,
        `circle(${toRadius(maxRadius)} at ${point(cx, cy)})`,
      ]
  }
}

export function ViewTransitionThemeToggler({
  duration, scale = 0.5, variant = "circle", fromCenter = false, theme, onThemeChange,
  className = "", children, onClick, disabled, type = "button", ...props
}: ViewTransitionThemeTogglerProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const cancelTransition = useRef<(() => void) | null>(null)
  const [internalTheme, setInternalTheme] = useState<ViewTransitionTheme>("light")
  const isControlled = theme !== undefined
  const isDark = (theme ?? internalTheme) === "dark"

  useEffect(() => {
    if (isControlled) return
    const doc = buttonRef.current?.ownerDocument
    const win = doc?.defaultView
    if (!doc || !win) return
    const sync = () => setInternalTheme(doc.documentElement.classList.contains("dark") ? "dark" : "light")
    sync()
    const observer = new win.MutationObserver(sync)
    observer.observe(doc.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [isControlled])

  useEffect(() => () => cancelTransition.current?.(), [])

  function toggleTheme() {
    const button = buttonRef.current
    const doc = button?.ownerDocument
    const win = doc?.defaultView
    if (!button || !doc || !win || cancelTransition.current || doc.documentElement.hasAttribute("data-view-transition-theme")) return
    const root = doc.documentElement
    const nextTheme: ViewTransitionTheme = (isControlled ? theme === "dark" : root.classList.contains("dark")) ? "light" : "dark"
    let applied = false
    let cancelled = false
    const applyTheme = () => {
      if (applied || cancelled) return
      applied = true
      // Set the explicit value before the new snapshot, including controlled providers.
      root.classList.toggle("dark", nextTheme === "dark")
      root.dataset.theme = nextTheme
      if (!isControlled) {
        setInternalTheme(nextTheme)
        try { win.localStorage.setItem("theme", nextTheme) } catch { /* Storage can be unavailable in embedded/private contexts. */ }
      }
      onThemeChange?.(nextTheme)
    }
    const cssAnimation = variant === "blueprint" || variant === "diagonal"
    const defaultDuration = variant === "blueprint" ? 1000 : variant === "diagonal" ? 700 : 400
    const animationDuration = duration !== undefined && Number.isFinite(duration) ? Math.max(0, duration) : defaultDuration
    if (!doc.startViewTransition || (!cssAnimation && !root.animate) || animationDuration === 0 || win.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyTheme()
      return
    }

    const width = win.innerWidth, height = win.innerHeight
    const bounds = button.getBoundingClientRect()
    const x = fromCenter ? width / 2 : bounds.left + bounds.width / 2
    const y = fromCenter ? height / 2 : bounds.top + bounds.height / 2
    const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
    const clipPath = getThemeTransitionClipPaths(variant, x, y, radius, width, height)
    let transition: ViewTransition | undefined
    let animation: Animation | undefined
    const cleanup = () => {
      // Only this instance's transition owns these temporary styles.
      if (cancelTransition.current !== cancel) return
      animation?.cancel()
      root.removeAttribute("data-view-transition-theme")
      root.style.removeProperty("--view-transition-theme-duration")
      root.style.removeProperty("--view-transition-theme-clip-from")
      root.style.removeProperty("--view-transition-theme-scale")
      cancelTransition.current = null
    }
    const cancel = () => { cancelled = true; transition?.skipTransition(); cleanup() }
    cancelTransition.current = cancel
    root.setAttribute("data-view-transition-theme", variant)
    root.style.setProperty("--view-transition-theme-duration", `${animationDuration}ms`)
    root.style.setProperty("--view-transition-theme-clip-from", clipPath[0])
    root.style.setProperty("--view-transition-theme-scale", String(Number.isFinite(scale) ? Math.min(1, Math.max(0.1, scale)) : 0.5))
    try {
      transition = doc.startViewTransition(() => flushSync(applyTheme))
      void transition.finished.then(cleanup, cleanup)
      void transition.ready.then(() => {
        if (cssAnimation || cancelled || cancelTransition.current !== cancel) return
        animation = root.animate({ clipPath }, {
          duration: animationDuration, easing: variant === "star" ? "linear" : "ease-in-out",
          fill: "forwards", pseudoElement: "::view-transition-new(root)",
        })
      }).catch(() => transition?.skipTransition())
    } catch {
      cleanup()
      applyTheme()
    }
  }

  return <button {...props} ref={buttonRef} type={type} disabled={disabled}
    className={`view-transition-theme-toggler ${className}`} data-slot="view-transition-theme-toggler" data-variant={variant}
    aria-label={props["aria-label"] ?? "Toggle theme"} aria-pressed={isDark}
    onClick={event => {
      onClick?.(event)
      if (!event.defaultPrevented && !disabled && props["aria-disabled"] !== true && props["aria-disabled"] !== "true") toggleTheme()
    }}>
    {children ?? <svg fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
      <path data-icon="sun" d="M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM7.5 12a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM18.894 6.166a.75.75 0 0 0-1.06-1.06l-1.591 1.59a.75.75 0 1 0 1.06 1.061l1.591-1.59ZM21.75 12a.75.75 0 0 1-.75.75h-2.25a.75.75 0 0 1 0-1.5H21a.75.75 0 0 1 .75.75ZM17.834 18.894a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 0 0-1.061 1.06l1.59 1.591ZM12 18a.75.75 0 0 1 .75.75V21a.75.75 0 0 1-1.5 0v-2.25A.75.75 0 0 1 12 18ZM7.758 17.303a.75.75 0 0 0-1.061-1.06l-1.591 1.59a.75.75 0 0 0 1.06 1.061l1.591-1.59ZM6 12a.75.75 0 0 1-.75.75H3a.75.75 0 0 1 0-1.5h2.25A.75.75 0 0 1 6 12ZM6.697 7.757a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 0 0-1.061 1.06l1.59 1.591Z" />
      <path data-icon="moon" fillRule="evenodd" d="M9.528 1.718a.75.75 0 0 1 .162.819A8.97 8.97 0 0 0 9 6a9 9 0 0 0 9 9 8.97 8.97 0 0 0 3.463-.69.75.75 0 0 1 .981.98 10.503 10.503 0 0 1-9.694 6.46c-5.799 0-10.5-4.7-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 0 1 .818.162Z" clipRule="evenodd" />
    </svg>}
  </button>
}
