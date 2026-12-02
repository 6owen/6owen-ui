"use client"

import * as React from "react"
import type { BrickyardScene, BrickyardState } from "./brickyard-footer/scene.js"
import "./brickyard-footer.css"

export interface BrickyardFooterLink extends Omit<React.ComponentPropsWithoutRef<"a">, "children"> {
  label: string
  href: string
}
export interface BrickyardFooterGroup {
  title: string
  links: readonly BrickyardFooterLink[]
}
export interface BrickyardFooterProps extends React.ComponentPropsWithoutRef<"footer"> {
  brandName?: string
  /** Keep the wordmark as a home link while the die remains a separate build button. */
  brandHref?: string
  tagline?: React.ReactNode
  /** Up to four groups: two on the left and two on the right. */
  groups?: readonly BrickyardFooterGroup[]
  paused?: boolean
}

const group = (title: string, labels: string[]): BrickyardFooterGroup => ({ title, links: labels.map(label => ({ label, href: "#" })) })
export const brickyardFooterGroups: readonly BrickyardFooterGroup[] = [
  group("Studio", ["About", "Process", "Journal", "Careers"]),
  group("Work", ["Projects", "Playground", "Experiments", "Case studies"]),
  group("Elsewhere", ["Instagram", "X / Twitter", "GitHub", "Dribbble"]),
  group("Say hello", ["Email", "Book a call", "Start a project", "Press"]),
]

const messages: Record<BrickyardState, string> = {
  loading: "Loading the brick playground.", dropping: "Bricks are falling into place.",
  ready: "Drag the bricks, or roll the die to build.", rolling: "Rolling the die.",
  building: "The simulated crew is building a mosaic.", built: "Mosaic complete. Roll again to build another.",
  static: "A stationary brick scene is shown for reduced motion.", fallback: "The interactive scene is unavailable. Footer links remain available.",
}

export const BrickyardFooter = React.forwardRef<HTMLElement, BrickyardFooterProps>(
  ({ brandName = "Brickyard", brandHref, tagline, groups = brickyardFooterGroups, paused = false, className, children, ...props }, forwardedRef) => {
    const footer = React.useRef<HTMLElement>(null)
    const scene = React.useRef<BrickyardScene | null>(null)
    const latestPaused = React.useRef(paused)
    latestPaused.current = paused
    const [state, setState] = React.useState<BrickyardState>("loading")
    React.useImperativeHandle(forwardedRef, () => footer.current!, [])

    React.useEffect(() => {
      const element = footer.current!
      let cancelled = false, started = false
      const initialize = async () => {
        if (started || cancelled) return
        started = true
        try {
          const { createBrickyardScene } = await import("./brickyard-footer/scene.js")
          if (cancelled) return
          scene.current = createBrickyardScene(element, {
            paused: latestPaused.current,
            onState: value => { if (!cancelled) setState(value) },
            onError: () => { if (!cancelled) setState("fallback") },
          })
        } catch {
          if (!cancelled) setState("fallback")
        }
      }
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); void initialize() }
      })
      observer.observe(element)
      return () => {
        cancelled = true
        observer.disconnect()
        scene.current?.dispose()
        scene.current = null
      }
    }, [])
    React.useEffect(() => { scene.current?.setPaused(paused) }, [paused])

    function columns(items: readonly BrickyardFooterGroup[], side: "left" | "right") {
      return <nav className={`brickyard-cols brickyard-cols-${side}`} aria-label={`${brandName} ${side === "left" ? "studio" : "contact"} links`}>
        {items.map((item, index) => <div className="brickyard-col" key={`${item.title}-${index}`}>
          <h4>{item.title}</h4>
          {item.links.map(({ label, ...link }, i) => <a {...link} key={`${label}-${i}`}>{label}</a>)}
        </div>)}
      </nav>
    }
    const canRoll = (state === "ready" || state === "built") && !paused
    return <footer {...props} ref={footer} data-slot="brickyard-footer" data-brickyard-state={state}
      className={["brickyard-footer", className].filter(Boolean).join(" ")}>
      <canvas className="brickyard-scene" data-brickyard-scene aria-hidden="true" />
      <div className="brickyard-ui">
        {columns(groups.slice(0, 2), "left")}
        <div className="brickyard-center">
          <div className="brickyard-lockup">
          <button type="button" className="brickyard-logo" data-brickyard-die disabled={!canRoll}
            aria-label={`Roll the die to build with ${brandName}`} aria-busy={state === "rolling" || state === "building"}>
            <span className="brickyard-die-scene" aria-hidden="true"><canvas data-brickyard-die-canvas /><span className="brickyard-flat-die">⠿</span></span>
            {!brandHref && <span className="brickyard-word">{brandName}</span>}
          </button>
          {brandHref && <a className="brickyard-word" href={brandHref} aria-label={`${brandName} home`}>{brandName}</a>}
          </div>
          {tagline && <p className="brickyard-tagline">{tagline}</p>}
        </div>
        {columns(groups.slice(2, 4), "right")}
      </div>
      <div className="brickyard-cursors" data-brickyard-cursors aria-hidden="true" />
      <p className="brickyard-status" role="status">{messages[state]}</p>
      {children}
    </footer>
  }
)
BrickyardFooter.displayName = "BrickyardFooter"
