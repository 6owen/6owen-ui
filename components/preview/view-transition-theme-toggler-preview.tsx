import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { ViewTransitionThemeToggler, type TransitionVariant } from "../ui/view-transition-theme-toggler"
import { PreviewCustomize, PreviewRange, PreviewToggle } from "./preview-customize"
import togglerStyles from "../ui/view-transition-theme-toggler.css"
import styles from "./view-transition-theme-toggler-preview.css"

const shapes: TransitionVariant[] = ["circle", "square", "triangle", "diamond", "rectangle", "hexagon", "star", "diagonal"]

function ThemeScene({ duration, scale, fromCenter }: { duration: number; scale: number; fromCenter: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const [dark, setDark] = useState(false)
  useEffect(() => {
    const root = ref.current!.ownerDocument.documentElement
    const sync = () => setDark(root.classList.contains("dark"))
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(root, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [])

  return <>
    <a className="bear-link" href="https://codepen.io/jh3y/pen/GRaWZrw" target="_blank" rel="noreferrer noopener" aria-label="Original effect by Jhey">
      <svg viewBox="0 0 969 955" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="161.191" cy="320.191" r="133.191" stroke="currentColor" strokeWidth="20" />
        <circle cx="806.809" cy="320.191" r="133.191" stroke="currentColor" strokeWidth="20" />
        <circle cx="695.019" cy="587.733" r="31.4016" fill="currentColor" />
        <circle cx="272.981" cy="587.733" r="31.4016" fill="currentColor" />
        <path d="M564.388 712.083C564.388 743.994 526.035 779.911 483.372 779.911C440.709 779.911 402.356 743.994 402.356 712.083C402.356 680.173 440.709 664.353 483.372 664.353C526.035 664.353 564.388 680.173 564.388 712.083Z" fill="currentColor" />
        <rect x="310.42" y="448.31" width="343.468" height="51.4986" fill="#FF1E1E" />
        <path fillRule="evenodd" clipRule="evenodd" d="M745.643 288.24C815.368 344.185 854.539 432.623 854.539 511.741H614.938V454.652C614.938 433.113 597.477 415.652 575.938 415.652H388.37C366.831 415.652 349.37 433.113 349.37 454.652V511.741L110.949 511.741C110.949 432.623 150.12 344.185 219.845 288.24C289.57 232.295 384.138 200.865 482.744 200.865C581.35 200.865 675.918 232.295 745.643 288.24Z" fill="currentColor" />
      </svg>
    </a>
    <ViewTransitionThemeToggler className="main-theme-toggle" variant="blueprint" duration={duration} scale={scale} theme={dark ? "dark" : "light"} onThemeChange={next => setDark(next === "dark")} />
    <main ref={ref}>
      <header>
        <h1>Now with {dark ? "Light" : "Dark"} Mode.</h1>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" aria-hidden="true">
          <path d="M17.418.016c.036.004.071.005.107.011.979.13 1.738.959 1.738 1.973v9.704a2 2 0 0 1-4 0V6.385c-4.224 4.317-6.945 9.85-7.78 15.943-1.029 7.506.929 14.955 5.508 20.987A28.2 28.2 0 0 0 27.42 53.316c1.111-8.229 5.362-16.031 12.483-21.437 10.258-7.788 18.323-6.538 22.112-3.101 3.889 3.527 4.116 9.518.581 15.262-1.712 2.782-4.223 5.44-7.464 7.9-6.883 5.225-15.387 7.457-23.949 6.285l-.055-.007a28.202 28.202 0 0 0 5.754 16.57c4.579 6.031 11.232 9.919 18.734 10.946 7.503 1.027 14.956-.929 20.987-5.507l.001-.001c2.845-2.159 5.024-4.451 6.476-6.811a2 2 0 0 1 3.406 2.096c-1.712 2.783-4.223 5.441-7.464 7.901l-.004.003c-6.882 5.223-15.385 7.453-23.944 6.281-8.561-1.172-16.153-5.608-21.377-12.49-4.491-5.915-6.659-12.896-6.57-19.798-6.889-1.848-12.939-5.9-17.321-11.673-4.316-5.685-6.59-12.477-6.59-19.492 0-1.478.101-2.967.305-4.456C4.447 15.02 7.419 8.865 12.019 4h-4.46a2 2 0 0 1 0-4h9.704c.053 0 .103.012.155.016zm35.295 48.738c2.845-2.16 5.024-4.451 6.476-6.81 1.283-2.085 1.925-4.122 1.925-5.911 0-1.721-.595-3.212-1.787-4.293-2.864-2.598-9.233-2.577-17.008 3.324-6.339 4.812-10.082 11.791-10.983 19.128 7.31 1.103 15.039-.627 21.377-5.438z" transform="matrix(2.81 0 0 2.81 1.407 1.407)" />
        </svg>
      </header>
      <p>A different perspective, with a familiar feel. Switch the theme and watch the page fold back to reveal the blueprint beneath.</p>
      <p>The same space, on the other side. Pick the light that suits your day and keep making things.</p>
      <div className="theme-shapes" role="group" aria-label="Theme transition shapes">
        {shapes.map(variant => <ViewTransitionThemeToggler key={variant} variant={variant} duration={duration} fromCenter={fromCenter}
          theme={dark ? "dark" : "light"} onThemeChange={next => setDark(next === "dark")} aria-label={`Toggle theme with ${variant}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            {variant === "circle" ? <circle cx="12" cy="12" r="8" /> :
              variant === "square" ? <rect x="4" y="4" width="16" height="16" /> :
              variant === "rectangle" ? <rect x="2" y="6" width="20" height="12" /> :
              variant === "diagonal" ? <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M4 20 20 4" /><path d="M4 4h16L4 20Z" fill="currentColor" fillOpacity=".15" stroke="none" /></> :
              <polygon points={variant === "triangle" ? "12,3 22,21 2,21" : variant === "diamond" ? "12,2 22,12 12,22 2,12" : variant === "hexagon" ? "7,3 17,3 22,12 17,21 7,21 2,12" : "12,2 15,9 22,9 17,14 19,22 12,17 5,22 7,14 2,9 9,9"} />}
          </svg>
          <span>{variant[0].toUpperCase() + variant.slice(1)}</span>
        </ViewTransitionThemeToggler>)}
      </div>
    </main>
  </>
}

export default function ViewTransitionThemeTogglerPreview({ compact = false }: { compact?: boolean }) {
  const [duration, setDuration] = useState(700)
  const [scale, setScale] = useState(0.5)
  const [fromCenter, setFromCenter] = useState(false)
  const [frameDocument, setFrameDocument] = useState<Document | null>(null)
  const wrapper = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!frameDocument || !wrapper.current) return
    const mount = wrapper.current.parentElement!
    const sync = () => {
      const dark = !!mount.closest(".dark")
      frameDocument.documentElement.classList.toggle("dark", dark)
      frameDocument.documentElement.dataset.theme = dark ? "dark" : "light"
    }
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(mount, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [frameDocument])

  const frameHTML = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${togglerStyles}
* { box-sizing: border-box; }
html { color-scheme: light; }
html.dark { color-scheme: dark; }
body { margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center; background: Canvas; color: CanvasText; font: 14px/1.6 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
body::before { content: ''; position: fixed; inset: 0; pointer-events: none; background: radial-gradient(4px 4px at 50% 50%, color-mix(in lch, CanvasText, transparent 85%) 2px, transparent 2px) 50% 50% / 30px 30px; mask: linear-gradient(-25deg, transparent 30%, white); }
main { position: relative; width: 560px; max-width: calc(100% - 100px); padding: 80px 0 40px; }
header { position: relative; }
.theme-shapes { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px; margin-top: 24px; }
.theme-shapes .view-transition-theme-toggler { display: flex; flex-direction: column; align-items: center; justify-content: center; flex-shrink: 0; gap: 6px; width: 60px; height: 68px; border: 1px solid color-mix(in srgb, CanvasText 15%, transparent); border-radius: 10px; font: inherit; font-size: 10px; line-height: 1.2; text-align: center; }
.theme-shapes svg { display: block; flex-shrink: 0; }
h1 { margin: 0 0 24px; font-size: clamp(32px, 7vw + 1rem, 64px); line-height: 1.05; letter-spacing: -.045em; text-wrap: balance; }
header svg { position: absolute; width: 42px; height: auto; right: 100%; top: 0; transform-origin: 100% 100%; rotate: 25deg; translate: -5% -25%; fill: CanvasText; }
p { margin: 16px 0 0; max-width: 60ch; opacity: .75; }
.main-theme-toggle { position: fixed; top: 16px; right: 16px; z-index: 1; }
.bear-link { position: fixed; top: 16px; left: 16px; width: 48px; height: 48px; display: grid; place-items: center; color: CanvasText; opacity: .8; z-index: 1; }
.bear-link:hover { opacity: 1; }
.bear-link svg { width: 75%; }
${compact ? "main { max-width: calc(100% - 72px); padding: 64px 0 24px; } h1 { font-size: 34px; margin: 0; } header svg { width: 28px; } p { display: none; } .bear-link, .main-theme-toggle { top: 8px; } .theme-shapes { gap: 5px; margin-top: 16px; } .theme-shapes .view-transition-theme-toggler { width: 30px; height: 32px; border-radius: 6px; } .theme-shapes span { display: none; } .theme-shapes svg { width: 18px; height: 18px; }" : ""}
</style></head><body></body></html>`

  return <div ref={wrapper} className={`demo view-transition-theme-demo${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <iframe title="View transition theme toggler preview" className="view-transition-theme-frame" srcDoc={frameHTML}
      onLoad={event => setFrameDocument(event.currentTarget.contentDocument)} />
    {frameDocument && createPortal(<ThemeScene duration={duration} scale={scale} fromCenter={fromCenter} />, frameDocument.body)}
    {!compact && <PreviewCustomize name="View Transition Theme Toggler">
      <PreviewRange label="Duration" value={duration} min={0} max={2500} step={100} suffix="ms" onChange={setDuration} />
      <PreviewRange label="Scale" value={scale} min={0.2} max={0.8} step={0.05} format={value => `${Math.round(value * 100)}%`} onChange={setScale} />
      <PreviewToggle label="Shapes from center" checked={fromCenter} onChange={setFromCenter} />
    </PreviewCustomize>}
  </div>
}
