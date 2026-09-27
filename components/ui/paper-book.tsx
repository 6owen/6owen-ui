"use client"

import * as React from "react"
import { Button } from "@base-ui/react/button"
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from "motion/react"
import { cn } from "../lib/utils"
import { bookAssets } from "./paper-craft/book-assets"
import "./paper-book.css"

export type PaperBookVariant = "highlighted" | "side" | "writing"
export interface PaperBookProps extends Omit<React.ComponentPropsWithoutRef<"div">, "title" | "children"> {
  variant?: PaperBookVariant
  title?: string
  cover?: string
  insideCover?: string
  paper?: string
  /** Individual page faces, paired front/back. The first page usually contains the contents. */
  pages?: React.ReactNode[]
  frontCoverContent?: React.ReactNode
  backCoverContent?: React.ReactNode
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}
const EASE = [.22, .75, .25, 1] as const
const COVER_DURATION = .85
const BookContext = React.createContext<((page: number) => void) | null>(null)
const titles: Record<PaperBookVariant, string> = { highlighted: "Highlighted Projects", side: "Side Projects", writing: "Speech & Writing" }
type BookPhase = "closed" | "opening" | "open" | "rewinding" | "closing"

/** Directory destinations are physical page numbers (the first page is 1). */
export function PaperBookContents({ entries }: { entries: { title: string; page: number }[] }) {
  const request = React.useContext(BookContext)
  return <nav className="paper-book-contents" aria-label="Table of contents"><h2>Table of Contents</h2>
    {entries.map(({ title, page }, index) => <Button key={index} onClick={() => request?.(Math.floor(page / 2))}>
      <span>{title}</span><i aria-hidden="true" /><span>{page}</span>
    </Button>)}
  </nav>
}

function Page({ children, back = false, active, number, background, paper, shade }: {
  children?: React.ReactNode; back?: boolean; active: boolean; number?: number; background?: string; paper: string; shade?: MotionValue<number>
}) {
  return <div className={cn("paper-book-face", back && "paper-book-face-back")}
    style={background ? { backgroundImage: `url("${background}")` } : undefined} inert={!active} aria-hidden={!active}>
    <div className="paper-book-paper" style={{ backgroundImage: `url("${paper}")` }}>
      <div className="paper-book-page-content">{children}</div>
      {number != null && <span className="paper-book-page-number">{number}</span>}
    </div>
    {shade && <motion.div className="paper-book-turn-shade" style={{ opacity: shade }} aria-hidden="true" />}
  </div>
}

function Sheet({ index, current, count, opened, paper, children, request, reduced, rewinding, onStart, onSettled }: {
  index: number; current: number; count: number; opened: boolean; paper: string;
  children: [React.ReactNode, React.ReactNode]; request: (page: number) => void; reduced: boolean; rewinding: boolean;
  onStart: (index: number) => void; onSettled: (index: number) => void
}) {
  const flipped = index <= current
  const angle = useMotionValue(flipped ? -180 : 0)
  const shade = useTransform(angle, [-180, -90, 0], [0, .18, 0])
  const half = React.useRef(flipped)
  const [pastSpine, setPastSpine] = React.useState(flipped)
  const [turning, setTurning] = React.useState(false)
  // Reorder sheets only when crossing the spine, not by rendering React every frame.
  useMotionValueEvent(angle, "change", value => {
    const next = value <= -90
    if (half.current !== next) { half.current = next; setPastSpine(next) }
  })
  const passed = flipped ? pastSpine : !pastSpine
  const zIndex = turning && !passed ? 100 + (flipped ? count - index + 1 : index)
    : flipped ? index + 1 : 2 * count - index + 1
  return <motion.div className="paper-book-sheet" initial={false}
    animate={{ rotateY: flipped ? -180 : 0, x: 1.5 * (index - current - (flipped ? 0 : 1)) }}
    transition={{ duration: reduced ? 0 : rewinding ? .38 : .62, ease: EASE }} style={{ zIndex, rotateY: angle }}
    onAnimationStart={() => { setTurning(true); onStart(index) }}
    onAnimationComplete={() => { setTurning(false); onSettled(index) }}
    onClick={event => {
      if ((event.target as Element).closest("a,button,input,textarea,select,[contenteditable]")) return
      request(flipped ? index - 1 : index)
    }}>
    <Page back paper={paper} shade={shade} active={opened && index === current} number={index * 2}>{children[1]}</Page>
    <Page paper={paper} shade={shade} active={opened && index === current + 1} number={index * 2 - 1}>{children[0]}</Page>
  </motion.div>
}

/** A stable spread, continuous cover motion and animation-driven closing sequence. */
export function PaperBook({ variant = "highlighted", title = titles[variant], cover, insideCover, paper,
  pages = [], frontCoverContent, backCoverContent, defaultOpen = false, onOpenChange,
  className, onKeyDown, ...props }: PaperBookProps) {
  const assets = bookAssets[variant]
  const paperImage = paper ?? bookAssets.paper
  const inside = insideCover ?? assets.inside
  const [phase, setPhase] = React.useState<BookPhase>(defaultOpen ? "open" : "closed")
  const phaseRef = React.useRef(phase)
  phaseRef.current = phase
  const open = phase !== "closed"
  const expanded = open && phase !== "closing"
  const closing = phase === "rewinding" || phase === "closing"
  const coverMoving = phase === "opening" || phase === "closing"
  const [current, setCurrent] = React.useState(0)
  const [target, setTarget] = React.useState(0)
  const turningSheets = React.useRef(new Set<number>())
  const [settled, markSettled] = React.useReducer(value => value + 1, 0)
  const coverAngle = useMotionValue(defaultOpen ? -180 : 0)
  const coverShade = useTransform(coverAngle, [-180, -90, 0], [0, .22, 0])
  const root = React.useRef<HTMLDivElement>(null)
  const trigger = React.useRef<HTMLButtonElement>(null)
  const controls = React.useRef<HTMLButtonElement>(null)
  const wasOpen = React.useRef(false)
  const [width, setWidth] = React.useState(480)
  const mobileReader = open && width < 560
  const reduced = !!useReducedMotion()
  const count = Math.ceil(pages.length / 2)
  const clamp = React.useCallback((page: number) => Math.max(0, Math.min(count, Math.round(Number.isFinite(page) ? page : 0))), [count])
  const request = React.useCallback((page: number) => {
    if (phase !== "open") return
    const tree = root.current?.getRootNode() as Document | ShadowRoot | undefined
    if (tree?.activeElement?.closest(".paper-book-face")) controls.current?.focus({ preventScroll: true })
    setTarget(clamp(page))
    if (mobileReader) root.current?.querySelector(`[data-book-page="${page <= 0 ? 1 : clamp(page) * 2}"]`)
      ?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" })
  }, [phase, clamp, mobileReader, reduced])
  React.useLayoutEffect(() => {
    const element = root.current
    if (!element) return
    const measure = () => setWidth(element.clientWidth || 480)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  React.useEffect(() => {
    setCurrent(clamp); setTarget(clamp)
    for (const index of turningSheets.current) if (index > count) turningSheets.current.delete(index)
  }, [clamp, count])
  React.useEffect(() => {
    if (current === target) return
    const timer = window.setTimeout(() => setCurrent(page => page + Math.sign(target - page)), reduced ? 0 : Math.abs(target - current) > 1 ? 60 : 0)
    return () => window.clearTimeout(timer)
  }, [current, target, reduced])
  React.useEffect(() => {
    if (phase === "rewinding" && current === 0 && target === 0 && turningSheets.current.size === 0) setPhase("closing")
  }, [phase, current, target, settled, count])
  const sheetStarted = React.useCallback((index: number) => { turningSheets.current.add(index) }, [])
  const sheetSettled = React.useCallback((index: number) => {
    turningSheets.current.delete(index)
    if (phaseRef.current === "rewinding") markSettled()
  }, [])
  function finishClosing() { setPhase("closed"); onOpenChange?.(false) }
  function openBook() {
    if (phase !== "closed") return
    setPhase(reduced || width < 560 ? "open" : "opening")
    onOpenChange?.(true)
  }
  function closeBook() {
    if (!open || closing) return
    setTarget(0)
    if (reduced || mobileReader) { setCurrent(0); finishClosing(); return }
    // At the contents, start closing immediately; otherwise follow real sheet completion.
    setPhase(current === 0 && target === 0 && turningSheets.current.size === 0 ? "closing" : "rewinding")
  }
  function coverSettled() {
    if (phaseRef.current === "opening" && coverAngle.get() <= -179.9) setPhase("open")
    if (phaseRef.current === "closing" && Math.abs(coverAngle.get()) < .1) finishClosing()
  }
  React.useEffect(() => {
    if (open && !wasOpen.current) controls.current?.focus({ preventScroll: true })
    else if (!open && wasOpen.current) trigger.current?.focus({ preventScroll: true })
    wasOpen.current = open
  }, [open])
  // Opening no longer changes scale or viewport height. Both states fit the same spread.
  const scale = Math.min(1, width / (width < 560 ? 480 : 960))
  const visibleSpread = Math.min(current, count)
  return <BookContext.Provider value={request}>
    <div ref={root} className={cn("paper-book", className)} data-open={open} data-phase={phase} data-mobile-reader={mobileReader} data-spread={visibleSpread}
      {...props} onKeyDown={event => {
        onKeyDown?.(event)
        if (event.defaultPrevented || !open || (event.target as Element).closest("input,textarea,select,[contenteditable]")) return
        if (event.key === "ArrowRight") { event.preventDefault(); request(target + 1) }
        if (event.key === "ArrowLeft") { event.preventDefault(); request(target - 1) }
        if (event.key === "Home") { event.preventDefault(); request(0) }
        if (event.key === "End") { event.preventDefault(); request(count) }
        if (event.key === "Escape") { event.preventDefault(); closeBook() }
      }}>
      {mobileReader && <motion.div className="paper-book-mobile-pages" initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .25 }} style={{ backgroundImage: `url("${inside}")` }}>
        {frontCoverContent && <section className="paper-book-mobile-page" style={{ backgroundImage: `url("${paperImage}")` }}>{frontCoverContent}</section>}
        {pages.map((content, index) => <section className="paper-book-mobile-page" data-book-page={index + 1} key={index}
          style={{ backgroundImage: `url("${paperImage}")` }} aria-label={`Page ${index + 1}`}>
          {content}<span className="paper-book-page-number">{index + 1}</span>
        </section>)}
        {backCoverContent && <section className="paper-book-mobile-page" style={{ backgroundImage: `url("${paperImage}")` }}>{backCoverContent}</section>}
      </motion.div>}
      <div className="paper-book-viewport" hidden={mobileReader} inert={mobileReader} aria-hidden={mobileReader || undefined} style={{ height: 640 * scale }}>
        <motion.div className="paper-book-volume" initial={false} style={{ scale }}
          animate={{ x: expanded ? 240 * scale : 0 }} transition={{ duration: reduced ? 0 : COVER_DURATION, ease: EASE }}>
          <div className="paper-book-back-cover"><Page active={open && current === count} background={inside} paper={paperImage}>{backCoverContent}</Page></div>
          {Array.from({ length: count }, (_, index) => <Sheet key={index} index={index + 1} current={visibleSpread}
            count={count} opened={phase === "open"} paper={paperImage} request={request} reduced={reduced} rewinding={phase === "rewinding"}
            onStart={sheetStarted} onSettled={sheetSettled}>
            {[pages[index * 2], pages[index * 2 + 1]]}
          </Sheet>)}
          <motion.div className="paper-book-cover" initial={false} animate={{ rotateY: expanded ? -180 : 0 }}
            transition={{ duration: reduced ? 0 : COVER_DURATION, ease: EASE }}
            onAnimationComplete={coverSettled} style={{ rotateY: coverAngle, zIndex: coverMoving || !open ? 200 : 1 }}>
            <Page back active={phase === "open" && current === 0} background={inside} paper={paperImage} shade={coverShade}>{frontCoverContent}</Page>
            <Button ref={trigger} className="paper-book-cover-button" onClick={openBook} inert={open} aria-hidden={open} aria-label={`Open ${title}`}>
              <img src={cover ?? assets.cover} alt={title} draggable={false} />
              <motion.span className="paper-book-turn-shade" style={{ opacity: coverShade }} aria-hidden="true" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
      <div className="paper-book-controls" role="group" aria-label={`${title} navigation`} inert={!open} aria-hidden={!open}>
        <Button onClick={() => request(target - 1)} disabled={phase !== "open" || target === 0} aria-label="Previous spread">←</Button>
        <Button onClick={() => request(0)} disabled={phase !== "open" || (!mobileReader && target === 0)}>Contents</Button>
        {!mobileReader && <span role="status" aria-live="polite">{visibleSpread === 0 ? "Cover · 1" : `${visibleSpread * 2} · ${visibleSpread === count ? "Back cover" : visibleSpread * 2 + 1}`}</span>}
        <Button onClick={() => request(target + 1)} disabled={phase !== "open" || target === count} aria-label="Next spread">→</Button>
        <Button ref={controls} onClick={closeBook} disabled={closing} aria-label={`Close ${title}`}>Close ×</Button>
      </div>
    </div>
  </BookContext.Provider>
}
