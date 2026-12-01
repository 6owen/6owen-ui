"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { HeroFilmTrack } from "../hero-film-track"
import { studioStills } from "./media"
import { StudioDivider } from "./materials"
import "./hero.css"

const scenes = [
  { place: "Harbor steps", slug: "EXT. HARBOR STEPS — NIGHT", script: "Rain stipples the black water. Mara waits at the foot of the steps, coat buttoned to her chin.\n\n                    MARA\n          Is this the last crossing?\n\nThe man at the wheel lifts one finger. Somewhere upriver, a ship answers in the fog." },
  { place: "Radio room", slug: "INT. RADIO ROOM — NIGHT", script: "An amber dial throws a narrow pool of light across the chart. The receiver clicks twice.\n\n                    OPERATOR\n          Leave the lamps on.\n\nMara recognizes the voice. She writes down the time." },
  { place: "Open water", slug: "EXT. FERRY DECK — DAWN", script: "The shoreline slips behind a curtain of rain. At the rail, Mara turns the brass key over in her palm.\n\n                    MARA\n          I thought you sold her.\n\nA strip of pale light breaks over the wheelhouse." },
]

const shots = ["Harbor steps", "The receiver", "Open water", "The operator", "Footsteps", "Last crossing"]
const surfaces = [
  { name: "Screenplay", icon: "≡", target: "screenplay" },
  { name: "Novel", icon: "◫", target: "workflow" },
  { name: "AI Cinema", icon: "▷", target: "cinema" },
  { name: "Interactive", icon: "⑂", target: "workflow" },
]
export type StudioDesk = "script" | "cinema"

export const studioSampleFountain = [
  "Title: The Last Ferry",
  ...scenes.map(scene => scene.slug + "\n\n" + scene.script.replace(/^ +/gm, "")),
].join("\n\n") + "\n"
const secondsPerShot = 3
const formatTime = (n: number) => `00:${String(n).padStart(2, "0")}`

function Screenplay({ scene, onScene, drafts, onDraft, preview = false }: {
  scene: number
  onScene(index: number): void
  drafts: readonly string[]
  preview?: boolean
  onDraft(value: string): void
}) {
  const selected = scenes[scene]
  return (
    <div className="st-desk st-editor">
      <div className="st-editor-rail" aria-hidden="true"><i>S</i><span>✎</span><span>▤</span><span>♧</span><span>⌕</span><span>◫</span></div>
      <aside className="st-desk-pane st-scenes">
        <div className="st-pane-title">The Last Ferry</div>
        <small>Project files</small>
        <div className="st-project-file">▧ &nbsp; Feature draft</div>
        <div className="st-project-file">◇ &nbsp; Story outline</div>
        <div className="st-project-file">▦ &nbsp; Storyboard</div>
        <div className="st-section-label">Scenes</div>
        {scenes.map((item, i) =>
          <button type="button" key={item.slug} className="st-scene-item" aria-pressed={scene === i} onClick={() => onScene(i)}>
            <span>{String(i + 1).padStart(2, "0")}</span>{item.place}
          </button>)}
      </aside>
      <div className="st-desk-pane st-manuscript">
        <div className="st-pane-title"><span>Script</span><span>Feature draft</span></div>
        <div className="st-manuscript-window">
          <div className="st-format-bar" aria-hidden="true">{["Scene", "Action", "Character", "Dialogue"].map((label, i) =>
            <span key={label}><b>{["▣", "✎", "♙", "◌"][i]}</b>{label}</span>)}</div>
          <div className="st-manuscript-body">
            <div className="laper-paper-texture" aria-hidden="true" />
            {preview ? <div className="st-script-scroll">{scenes.map((_, offset) => {
              const index = (scene + offset) % scenes.length
              return <div key={index}><div className="st-scene-slug">{scenes[index].slug}</div><pre>{drafts[index]}</pre><div className="st-cut-to">CUT TO:</div></div>
            })}</div> : <>
              <div className="st-scene-slug">{selected.slug}</div>
              <textarea aria-label={`Screenplay for ${selected.place}`} spellCheck={false} value={drafts[scene]} onChange={e => onDraft(e.target.value)} />
              <div className="st-cut-to">CUT TO:</div>
            </>}
          </div>
        </div>
      </div>
      <aside className="st-desk-pane st-inspector">
        <div className="st-pane-title">Writing</div>
        <small>Collaborators</small>
        <div className="st-avatars"><i>M</i><i>J</i><i>K</i></div>
        <small>Format</small>
        <strong>Screenplay</strong>
        <small>Scene {scene + 1} of {scenes.length}</small>
      </aside>
      <aside className="st-script-notes">
        <div className="st-pane-title">Draft notes</div>
        <div className="st-note-thread">
          <small>Continuity · {selected.place}</small>
          <p>Follow the light from shore to ship.</p>
          <div className="st-note-cue">Track the radio signal</div>
          <small>From the script</small>
          <blockquote>{drafts[scene].split("\n")[0]}</blockquote>
        </div>
      </aside>
    </div>
  )
}

function Cinema({ time, playing, onSeek, onPlay }: { time: number; playing: boolean; onSeek(value: number): void; onPlay(): void }) {
  const shot = Math.floor(time / secondsPerShot)
  return (
    <div className="st-desk st-cinema">
      <div className="st-cinema-top"><b>▣ &nbsp; EP 01</b><span>The Last Ferry</span><i>Storyboard</i></div>
      <div className="st-cinema-layout">
        <aside className="st-desk-pane st-assets">
          <div className="st-pane-title">Film assets</div>
          <small>Cast &nbsp; · &nbsp; Sets &nbsp; · &nbsp; Props</small>
          <div className="st-asset-grid">
            {[0, 3, 1, 5].map((index, i) =>
              <button type="button" key={index} aria-label={`View ${shots[index]} shot`} onClick={() => onSeek(index * secondsPerShot)}>
                <img src={studioStills[index]} alt="" /><span>{["Mara", "Operator", "Radio", "Ferry"][i]}</span>
              </button>)}
          </div>
        </aside>
        <div className="st-desk-pane st-monitor">
          <div className="st-pane-title"><span>{shots[shot]}</span><span className="st-monitor-badge">● &nbsp; Take 01</span></div>
          <div className="st-monitor-field">
            <div className="st-monitor-frame">
              <img src={studioStills[shot]} alt={`Storyboard frame — ${shots[shot]}`} />
              <button type="button" className="st-play" aria-label={playing ? "Pause storyboard" : "Play storyboard"} onClick={onPlay}>{playing ? "Ⅱ" : "▶"}</button>
            </div>
            <svg className="st-monitor-lines" viewBox="0 0 360 70" preserveAspectRatio="none" aria-hidden="true">
              <path d="M-8 66 C70 66 96 18 168 18 S249 43 370 12" stroke="#37755c" />
              <path d="M168 18 C221 18 274 54 369 43" stroke="#346274" />
              <path d="M168 18 C209 18 257 23 369 2" stroke="#9b754d" />
              <path d="M168 18 C211 18 247 60 369 61" stroke="#74704a" />
              <circle cx="168" cy="18" r="4" fill="#8da29c" />
            </svg>
            <span className="st-monitor-caption">SH {String(shot + 1).padStart(2, "0")} &nbsp; / &nbsp; {formatTime(time)}</span>
          </div>
        </div>
        <aside className="st-desk-pane st-specs">
          <div className="st-pane-title">Production specs</div>
          <small>Video model</small><strong>Studio preview</strong>
          <small>Resolution</small><strong>1920 × 1080</strong>
          <small>Frame</small><strong>2.39 &nbsp; · &nbsp; Scope</strong>
          <small>Lens</small><strong>40 mm</strong>
        </aside>
      </div>
      <div className="st-timeline">
        <div className="st-scrub"><span>{formatTime(time)}</span><input type="range" aria-label="Storyboard playhead" min={0} max={shots.length * secondsPerShot - 1} value={time} onChange={e => onSeek(Number(e.target.value))} /><span>{formatTime(shots.length * secondsPerShot)}</span></div>
        <div className="st-film-clips">{shots.map((name, i) =>
          <button type="button" key={name} aria-label={`Select shot ${i + 1}: ${name}`} aria-pressed={shot === i} onClick={() => onSeek(i * secondsPerShot)}>
            <img src={studioStills[i]} alt="" /><span>{String(i + 1).padStart(2, "0")} &nbsp; {name}</span>
          </button>)}</div>
      </div>
    </div>
  )
}

function WorkspaceCard({ id, title, action, onOpen, children }: { id: string; title: string; action: string; onOpen(): void; children: ReactNode }) {
  return (
    <article id={id} className="st-workspace-card">
      <div className="st-workspace-heading"><h2>{title}</h2><button type="button" onClick={onOpen}>{action}</button></div>
      <div className="st-workspace-device">
        <div className="st-desk-scale" inert aria-hidden="true">{children}</div>
        <button className="st-workspace-open" type="button" onClick={onOpen} aria-label={`Explore ${title}`} />
      </div>
    </article>
  )
}

export function StudioHero({ desk, onDeskChange }: { desk: StudioDesk | null; onDeskChange(value: StudioDesk | null): void }) {
  const [scene, setScene] = useState(0)
  const [drafts, setDrafts] = useState(scenes.map(item => item.script))
  const [playhead, setPlayhead] = useState(0)
  const [playing, setPlaying] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const element = dialog.current
    if (desk && !element?.open) element?.showModal()
    if (!desk && element?.open) element.close()
  }, [desk])

  useEffect(() => {
    if (!playing || desk !== "cinema") return
    const interval = window.setInterval(() => setPlayhead(t => (t + 1) % (shots.length * secondsPerShot)), 1000)
    return () => window.clearInterval(interval)
  }, [playing, desk])

  function closeWorkspace() {
    setPlaying(false)
    onDeskChange(null)
  }
  const screenplayProps = { scene, drafts, onScene: setScene, onDraft: (value: string) => setDrafts(old => old.map((draft, i) => i === scene ? value : draft)) }
  const cinema = <Cinema time={playhead} playing={playing} onSeek={setPlayhead} onPlay={() => setPlaying(value => !value)} />

  return (
    <>
    <section className="st-hero studio-material-seam">
      <div className="st-hero-rail studio-material-rail">
        <div className="st-hero-kicker"><span>From the first page to the final frame</span></div>
        <h1>The Storyteller’s Studio.</h1>
        <p className="st-hero-intro">
          A creative suite for {surfaces.map((surface, i) =>
            <span key={surface.name}><a href={`#${surface.target}`}><i className={`st-surface-${i}`} aria-hidden="true">{surface.icon}</i>{surface.name}</a>{i < surfaces.length - 1 ? ", " : ""}</span>
          )} — four ways to tell a story.
        </p>
      </div>
      <div className="st-reel"><HeroFilmTrack images={studioStills} keycodeLabel={`KEYKODE · 01A — ${String(studioStills.length).padStart(2, "0")}A`} /></div>
      <div className="st-workspaces" id="workspaces">
        <WorkspaceCard id="screenplay" title="Script Studio" action="Start writing" onOpen={() => onDeskChange("script")}><Screenplay {...screenplayProps} preview /></WorkspaceCard>
        <WorkspaceCard id="cinema" title="AI Cinema Studio" action="Open studio" onOpen={() => onDeskChange("cinema")}>{cinema}</WorkspaceCard>
      </div>
      <dialog className="st-workspace-dialog" ref={dialog} aria-label={desk === "script" ? "Script Studio" : "AI Cinema Studio"} onClose={closeWorkspace} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}>
        {desk && <div className="st-dialog-body">
          <div className="st-dialog-bar"><strong>{desk === "script" ? "Script Studio" : "AI Cinema Studio"}</strong><button type="button" onClick={() => dialog.current?.close()} autoFocus>Close</button></div>
          <div className="st-desk-scale">{desk === "script" ? <Screenplay {...screenplayProps} /> : cinema}</div>
        </div>}
      </dialog>
    </section>
    <StudioDivider />
    </>
  )
}
