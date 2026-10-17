import { useEffect, useRef, useState } from "react"
import { Oneko, type OnekoSkin } from "../ui/oneko"
import { getSkinSource, ONEKO_SKINS } from "../ui/oneko/skins"
import { PreviewCustomize, PreviewChoice, PreviewRange, PreviewToggle } from "./preview-customize"
import { demoCode, demoDefaults, type OnekoDemoSettings } from "./oneko-demo-config"
import styles from "./oneko-preview.css"

export default function OnekoPreview({ compact = false }: { compact?: boolean }) {
  const stage = useRef<HTMLDivElement>(null)
  const [settings, setSettings] = useState(demoDefaults)
  const [displayed, setDisplayed] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    // A selected detail stays active while the visitor moves/scrolls anywhere
    // on the page. Only the hidden card store or a hidden tab removes its cat.
    const sync = () => {
      const rect = stage.current?.getBoundingClientRect()
      setDisplayed(!!rect && rect.width > 0 && rect.height > 0)
    }
    const observer = new ResizeObserver(sync)
    observer.observe(stage.current!)
    window.addEventListener("resize", sync)
    sync()
    return () => { observer.disconnect(); window.removeEventListener("resize", sync) }
  }, [])
  useEffect(() => { if (!copied) return; const timer = setTimeout(() => setCopied(false), 1800); return () => clearTimeout(timer) }, [copied])

  const change = <K extends keyof OnekoDemoSettings>(key: K, value: OnekoDemoSettings[K]) => setSettings(previous => ({ ...previous, [key]: value }))
  const active = displayed && (!compact || hovered)
  const rect = stage.current?.getBoundingClientRect()
  const initialPos = rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } : undefined

  return <div className={`demo oneko-demo${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <div ref={stage} className="oneko-preview-stage" onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)}>
      {!active && <span className="oneko-preview-sprite" aria-hidden="true" style={{ backgroundImage: `url(${getSkinSource("classic")})` }} />}
      {!compact && <p className="oneko-preview-hint">Move your pointer anywhere on the page.</p>}
    </div>
    {active && <Oneko {...settings} initialPos={initialPos}
      bubbleText={settings.bubbleText.split("\n").map(text => text.trim()).filter(Boolean)}
      bubbleDisplayFrames={40} bubbleCooldown={60} freerunChance={0}
      pettable treats seasonal={false} persistPosition={false} reducedMotion="rest"
      soundBasePath="assets/oneko/cat-sounds" />}
    {!compact && <PreviewCustomize name="Oneko">
      <PreviewChoice label="Skin" value={settings.skin} options={ONEKO_SKINS.map(skin => ({ value: skin.id, label: skin.name }))} onChange={value => change("skin", value as OnekoSkin)} />
      <PreviewRange label="Size" value={settings.scale} min={1} max={4} step={.5} suffix="×" onChange={value => change("scale", value)} />
      <PreviewRange label="Speed" value={settings.speed} min={1} max={24} step={1} onChange={value => change("speed", value)} />
      <PreviewRange label="Distance" value={settings.followDistance} min={8} max={100} step={4} suffix="px" onChange={value => change("followDistance", value)} />
      <PreviewRange label="Idle delay" value={settings.idleThreshold} min={1000} max={15000} step={500} format={value => String(value / 1000)} suffix="s" onChange={value => change("idleThreshold", value)} />
      <PreviewChoice label="Bubble" value={settings.bubblePlacement} options={[{ value: "auto", label: "Auto" }, { value: "above", label: "Above" }, { value: "below", label: "Below" }]} onChange={value => change("bubblePlacement", value as OnekoDemoSettings["bubblePlacement"])} />
      <PreviewToggle label="Follow cursor" checked={settings.followCursor} onChange={value => change("followCursor", value)} />
      <PreviewToggle label="Sleep" checked={settings.sleepEnabled} onChange={value => change("sleepEnabled", value)} />
      <PreviewToggle label="Pause" checked={settings.paused} onChange={value => change("paused", value)} />
      <PreviewToggle label="Thoughts" checked={settings.bubbleEnabled} onChange={value => change("bubbleEnabled", value)} />
      <PreviewToggle label="Pick up" checked={settings.grabbable} onChange={value => change("grabbable", value)} />
      <PreviewToggle label="Laser" checked={settings.laserPointer} onChange={value => change("laserPointer", value)} />
      <PreviewRange label="Bubble size" value={settings.bubbleScale} min={.5} max={1.5} step={.1} suffix="×" onChange={value => change("bubbleScale", value)} />
      <PreviewToggle label="Sound" checked={settings.meow} onChange={value => change("meow", value)} />
      <PreviewRange label="Volume" value={settings.volume} min={0} max={1} step={.05} onChange={value => change("volume", value)} />
      <label className="oneko-thoughts"><span>Thoughts <small>One per line</small></span><textarea aria-label="Cat thoughts" rows={2} maxLength={1000} value={settings.bubbleText} onChange={event => change("bubbleText", event.target.value)} /></label>
      <div className="oneko-customize-footer"><button type="button" onClick={() => setSettings(demoDefaults)}>Reset</button><button type="button" onClick={async () => { try { await navigator.clipboard.writeText(demoCode(settings)); setCopied(true) } catch { setCopied(false) } }}>{copied ? "Copied" : "Copy JSX"}</button></div>
    </PreviewCustomize>}
  </div>
}
