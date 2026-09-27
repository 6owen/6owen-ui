"use client"

import * as React from "react"
import { animate, motion, useDragControls, useMotionValue, useReducedMotion } from "motion/react"
import { cn } from "../lib/utils"
import { GridHeroHeader, type GridHeroHeaderProps } from "./grid-hero-header"
import "./grid-hero.css"

const DesktopReset = React.createContext(0)

/** The reference site's frame: outward horizontal rules, downward bottom rules, and four dots. */
function GridFrameCorner({ position }: { position: "top-left" | "top-right" | "bottom-left" | "bottom-right" }) {
  const top = position.startsWith("top")
  const left = position.endsWith("left")
  return <>
    <div className={cn("grid-frame-rule-horizontal", top ? "grid-frame-top" : "grid-frame-bottom", left ? "grid-frame-out-left" : "grid-frame-out-right")} />
    {!top && <div className={cn("grid-frame-rule-vertical", left ? "grid-frame-left" : "grid-frame-right")} />}
    <div className={cn("grid-frame-dot", top ? "grid-frame-dot-top" : "grid-frame-dot-bottom", left ? "grid-frame-dot-left" : "grid-frame-dot-right")}>
      <div className="grid-frame-dot-center" />
    </div>
  </>
}

export interface GridHeroProps extends React.ComponentPropsWithoutRef<"section"> {
  header?: Omit<GridHeroHeaderProps, "onPanLeft" | "onPanRight" | "onOrganize">
  height?: number | string
  desktopLabel?: string
  onOrganize?: () => void
}

/** Original framed cutting mat. Compose your own cards inside the desktop. */
export function GridHero({ header, height = 680, desktopLabel = "Portfolio desktop", onOrganize,
  children, className, style, ...props }: GridHeroProps) {
  const desktop = React.useRef<HTMLDivElement>(null)
  const [reset, setReset] = React.useState(0)
  const reducedMotion = useReducedMotion()
  const behavior = reducedMotion ? "instant" : "smooth"
  function pan(direction: number) {
    const element = desktop.current
    if (element) element.scrollBy({ left: direction * element.clientWidth * .7, behavior })
  }
  function organize() {
    setReset(value => value + 1)
    desktop.current?.scrollTo({ left: 0, top: 0, behavior })
    onOrganize?.()
  }
  return <section className={cn("grid-hero", className)} style={{ height, ...style }} {...props}>
    <GridHeroHeader {...header} onPanLeft={() => pan(-1)} onPanRight={() => pan(1)} onOrganize={organize} />
    <div className="grid-hero-mat-wrap" aria-hidden="true">
      <div className="grid-hero-mat">
        <div>
          {(["top-left", "top-right", "bottom-left", "bottom-right"] as const).map(position =>
            <GridFrameCorner key={position} position={position} />)}
        </div>
      </div>
    </div>
    <div className="grid-hero-desktop" ref={desktop} role="region" aria-label={desktopLabel} tabIndex={0}>
      <DesktopReset.Provider value={reset}><div className="grid-hero-items">{children}</div></DesktopReset.Provider>
    </div>
  </section>
}

export interface GridHeroItemProps {
  children: React.ReactNode
  label: string
  width: number
  height: number
  scale?: number
  offsetY?: number
  draggable?: boolean
  className?: string
}

/** Mouse/pen dragging and keyboard movement, reset by the header's Organize action. */
export function GridHeroItem({ children, label, width, height, scale = 1, offsetY = 0,
  draggable = true, className }: GridHeroItemProps) {
  const reset = React.useContext(DesktopReset)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const controls = useDragControls()
  const reducedMotion = useReducedMotion()
  const instructions = React.useId()
  React.useEffect(() => {
    // Initial motion values are already zero; do not schedule a reset over early input.
    if (reset === 0) return
    const options = { duration: reducedMotion ? 0 : .3 }
    const horizontal = animate(x, 0, options)
    const vertical = animate(y, 0, options)
    return () => { horizontal.stop(); vertical.stop() }
  }, [reset, reducedMotion, x, y])
  function move(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!draggable || event.target !== event.currentTarget) return
    const step = event.shiftKey ? 40 : 10
    const offsets: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
    const offset = offsets[event.key]
    if (offset) { event.preventDefault(); x.set(x.get() + offset[0]); y.set(y.get() + offset[1]) }
    if (event.key === "Home" || event.key === "Escape") { event.preventDefault(); x.set(0); y.set(0) }
  }
  return <motion.div className={cn("grid-hero-item", className)} role="group" aria-label={label} data-draggable={draggable}
    tabIndex={draggable ? 0 : undefined} aria-describedby={draggable ? instructions : undefined}
    style={{ width: width * scale, height: height * scale, marginTop: offsetY * scale, x, y }}
    drag={draggable} dragControls={controls} dragListener={false} dragMomentum={false} onKeyDown={move}
    onPointerDown={event => {
      if (!draggable || event.pointerType === "touch" || event.button !== 0) return
      if ((event.target as Element).closest("a, button, input, textarea, select, [role=button]")) return
      controls.start(event)
    }}>
    <div className="grid-hero-item-content" style={{ width, height, transform: `scale(${scale})` }}>{children}</div>
    {draggable && <span id={instructions} className="grid-hero-sr-only">Drag to move. When focused, use arrow keys to move and Home or Escape to reset.</span>}
  </motion.div>
}
