"use client"

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { StudioDivider } from "./materials"
import { studioStills } from "./media"
import "./middle.css"

const rooms = [
  { name: "Screenplay", label: "Script room", color: "#389a8d", description: "A formatted shooting draft with its characters, locations and scene notes in the margins." },
  { name: "Cinema", label: "Cinema room", color: "#a4774d", description: "Keep a shot list, picture references and a first cut alongside the script." },
  { name: "Novel", label: "Novel room", color: "#788bb7", description: "Arrange chapters and carry character details from one draft to the next." },
  { name: "Interactive", label: "Interactive room", color: "#8074ad", description: "Follow the choices in a branching scene and check where the story rejoins." },
] as const

const photo = (index: number) => studioStills[index % studioStills.length]
const roomStyle = (index: number) => ({ "--room-color": rooms[index].color }) as CSSProperties

function Section({ id, children }: { id: string; children: ReactNode }) {
  return <>
    <section id={id} className="studio-mid-section studio-material-seam">
      <div className="studio-mid-rail studio-material-rail">{children}</div>
    </section>
    <StudioDivider empty={id === "studio-modules"} />
  </>
}

function WindowDemo({ index }: { index: number }) {
  const room = rooms[index]
  const lists = [
    ["Blue hour", "Platform four", "Last crossing"],
    ["Wide master", "Insert shot", "Reverse angle"],
    ["Arrival", "The promise", "Paper boats"],
    ["The signal", "Stay aboard", "Step ashore"],
  ]
  return <div className="studio-mid-window" data-room={room.name} style={roomStyle(index)}>
    <div className="studio-mid-windowbar"><span aria-hidden="true"><i /><i /><i /></span>Studio / {room.label}<i /></div>
    <div className="studio-mid-workspace">
      <div className="studio-mid-dock" aria-hidden="true"><b>◈</b><span>▦</span><span>⌕</span><span>☷</span><span>✧</span></div>
      <div className="studio-mid-scenes"><b>THE LAST FERRY</b><small>{["Scenes", "Shots", "Chapters", "Story map"][index]}</small>{lists[index].map((name, n) => <div data-current={n === 0} key={name}><i>{String(n+1).padStart(2, "0")}</i>{name}</div>)}</div>
      <div className="studio-mid-canvas">
        {index === 0 ? <div className="studio-mid-script"><span>SHOOTING DRAFT</span><b>EXT. FERRY TERMINAL — DAWN</b><p>A bell rings over the water. Mara turns her ticket over. Someone has written a time on the back.</p><strong>MARA</strong><p className="studio-mid-dialogue">We still have one crossing.</p></div>
        : index === 1 ? <div className="studio-mid-monitor"><img alt="" src={photo(2)} loading="lazy" /><span>CAM A · 24 FPS</span><div>{[1,2,3,4].map(n => <img key={n} alt="" src={photo(n)} loading="lazy" />)}</div></div>
        : index === 2 ? <div className="studio-mid-novel"><span>CHAPTER ONE</span><em>Arrival</em><p>The last ferry was painted the colour of a winter morning. At the end of the pier, a woman held a letter against the wind.</p><p>She knew the route by heart.</p></div>
        : <div className="studio-mid-branch"><b>The signal</b><i /><div><b>Stay aboard</b><b>Step ashore</b></div><i /><b>Morning tide</b></div>}
      </div>
      <div className="studio-mid-inspector"><b>Scene details</b><small>LOCATION</small><span>North pier</span><small>CAST</small><span>Mara</span><small>STATUS</small><span>In progress</span></div>
    </div>
  </div>
}

function StudioOverview() {
  const [active, setActive] = useState(0)
  const panels = useRef<(HTMLElement | null)[]>([])
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(entries => {
      const visible = entries.find(entry => entry.isIntersecting)
      if (visible) setActive(panels.current.indexOf(visible.target as HTMLElement))
    }, { rootMargin: "-20% 0px -52% 0px" })
    panels.current.forEach(panel => { if (panel) observer.observe(panel) })
    return () => observer.disconnect()
  }, [])
  return <Section id="studio-overview">
    <div className="studio-mid-split">
      <div><small className="studio-mid-kicker">Studio 2.0</small><h2>Inside the studio.</h2></div>
      <div><p>Follow a production through four connected workspaces, from the first line on the page to the last shot on the board.</p><a className="studio-mid-key" href="#screenplay">Open the writing desk ↗</a> <a className="studio-mid-link" href="#workflow">Explore the workflow ↗</a></div>
    </div>
    <div className="studio-mid-tour">
      <aside className="studio-mid-nav"><nav aria-label="Studio walkthrough">{rooms.map((room, i) => <button key={room.name} type="button" style={roomStyle(i)} aria-pressed={i === active} onClick={() => { setActive(i); panels.current[i]?.scrollIntoView({ block: "start" }) }}><i aria-hidden="true">{["≡","▸","≣","⑂"][i]}</i>{room.name}</button>)}</nav><span>{String(active + 1).padStart(2, "0")} / 04</span></aside>
      <div className="studio-mid-panels">{rooms.map((room, i) => <article ref={el => { panels.current[i] = el }} key={room.name}><WindowDemo index={i} /><h3>{room.label} <i style={roomStyle(i)} /></h3><p>{room.description}</p></article>)}</div>
    </div>
  </Section>
}

function Workflow() {
  const [active, setActive] = useState(0)
  return <Section id="workflow">
    <div className="studio-mid-split"><div><small className="studio-mid-kicker">Workflow</small><h2>One story in four forms.</h2></div><div><p>Draft a scene, choose its framing, expand it into prose, or give the reader a decision.</p><a className="studio-mid-link" href="#script-doctor">See the script tools ↗</a></div></div>
    <div className="studio-mid-accordion">{rooms.map((room, i) => <button key={room.name} type="button" className="studio-mid-leaf" aria-label={room.name} aria-expanded={i === active} onFocus={() => setActive(i)} onPointerEnter={event => { if (event.pointerType === "mouse") setActive(i) }} onClick={() => setActive(i)}><img src={photo(i)} loading="lazy" alt="" /><span className="studio-mid-num">0{i+1}</span><strong>{room.name}</strong>{active === i && <span className="studio-mid-leaf-copy">{room.description}</span>}</button>)}</div>
  </Section>
}

const reviewers = [
  { label: "Story editor", issue: "The crossing begins before Mara has decided to leave.", action: "Move the unanswered call to the pier scene." },
  { label: "Dialogue editor", issue: "Both travellers repeat the time of the last ferry.", action: "Keep the announcement and cut the second line." },
  { label: "Continuity editor", issue: "The ticket changes hands between two adjacent shots.", action: "Add a handoff to the wide master." },
]

function DiagnosticCard({ index, title, copy, children, wide = false }: { index: number; title: string; copy: string; children: ReactNode; wide?: boolean }) {
  return <article className={'studio-mid-diagnostic' + (wide ? ' studio-mid-wide' : '')}><small>0{index}</small><h3>{title}</h3><p>{copy}</p><div className="studio-mid-demo">{children}</div></article>
}

function ScriptDoctor() {
  const [focus, setFocus] = useState(0)
  const [shift, setShift] = useState(false)
  const [arc, setArc] = useState(false)
  const [reviewer, setReviewer] = useState(0)
  const [report, setReport] = useState<number | null>(null)
  const [applied, setApplied] = useState(false)
  return <Section id="script-doctor">
    <div className="studio-mid-intro studio-mid-intro-action"><div><h2>Script doctor.</h2><p>A second read for scene order, character intention and continuity. Try the notes on a sample draft.</p></div><a className="studio-mid-key" href="#reader-report">Open the report ↗</a></div>
    <div className="studio-mid-doctor-grid">
      <DiagnosticCard index={1} title="A fresh pair of eyes" copy="Choose a reader to see the question they bring to a scene.">
        <div className="studio-mid-reader-list">{reviewers.map((r, i) => <button type="button" key={r.label} aria-pressed={focus === i} onClick={() => setFocus(i)}><img src={photo(i+1)} loading="lazy" alt="" />{r.label.split(" ")[0]}</button>)}</div><small aria-live="polite">{reviewers[focus].issue}</small>
      </DiagnosticCard>
      <DiagnosticCard index={2} title="The scene board" copy="Move a reveal across the midpoint and see how the second act changes.">
        <button className="studio-mid-board" type="button" aria-label="Move the reveal" aria-pressed={shift} onClick={() => setShift(!shift)}>{["Act I","Act II","Act III"].map((a,i) => <span key={a}><b>{a}</b><em>SC {i * 5 + 1}</em>{i === (shift ? 2 : 1) && <em className="studio-mid-hot">Reveal</em>}</span>)}</button>
      </DiagnosticCard>
      <DiagnosticCard index={3} title="Character pressure" copy="Compare the two leads from their first encounter to the final beat.">
        <button type="button" className="studio-mid-arc" aria-label="Switch character arc" aria-pressed={arc} onClick={() => setArc(!arc)}><span>{arc ? "Jonas" : "Mara"} / emotional arc</span><svg viewBox="0 0 220 76" aria-hidden="true" preserveAspectRatio="none"><path d={arc ? "M0 52 Q28 68 40 46 T80 26 T119 50 T163 39 T220 10" : "M0 69 Q28 60 45 39 T81 57 T120 28 T163 24 T193 7 T220 19"} /></svg><small>Open &nbsp; → &nbsp; Midpoint &nbsp; → &nbsp; End</small></button>
      </DiagnosticCard>
      <DiagnosticCard index={4} title="The reader’s report" copy="Select an editorial pass and run it against the sample scene." wide>
        <div className="studio-mid-report" id="reader-report"><div>{reviewers.map((r, i) => <button type="button" key={r.label} aria-pressed={i === reviewer} onClick={() => { setReviewer(i); setReport(null) }}>{r.label}</button>)}</div><div className="studio-mid-report-result" aria-live="polite"><small>{report === null ? "Scene 04 / North pier" : "Reader’s note / Scene 04"}</small><p>{report === null ? "Review the boarding sequence." : reviewers[report].action}</p><button type="button" className="studio-mid-control" onClick={() => setReport(reviewer)}>Run pass ↗</button></div></div>
      </DiagnosticCard>
      <DiagnosticCard index={5} title="Revision notes" copy="Apply a scene note to the working draft and undo it at any time."><div className="studio-mid-note" data-applied={applied}><span>{applied ? "Revision applied" : "Pending revision"}</span><b>Scene 04</b><p>Bring the unanswered call forward.</p><div className="studio-mid-perforation" aria-hidden="true" /><button type="button" className="studio-mid-control" onClick={() => setApplied(!applied)}>{applied ? "Undo change" : "Apply note"}</button></div></DiagnosticCard>
    </div>
  </Section>
}

const formats = ["FDX", "PDF", "TXT", "ZIP", "JSON"]
const perspectives = [
  ["Screenplay", "EXT. PIER — DAWN", "Mara pockets the ticket. A second horn sounds."],
  ["Novel", "Chapter four", "The second horn caught her halfway down the pier."],
  ["Interactive", "A choice at the pier", "Board the ferry · Return the letter"],
]

function FormatChips() {
  return <div className="studio-mid-formats">{formats.map(f => <span key={f}>{f}</span>)}</div>
}

function Ecosystem() {
  const [view, setView] = useState(0)
  return <Section id="features">
    <div className="studio-mid-intro"><small className="studio-mid-kicker">Production toolkit</small><h2>Built for the whole writing room.</h2></div>
    <div className="studio-mid-ecosystem">
      <article className="studio-mid-eco studio-mid-eco-film"><h3>From sequence to shot list</h3><p>Collect the frames that define a scene and keep their order visible as the edit takes shape.</p><div className="studio-mid-contactsheet">{[1,2,3,4].map((n) => <figure key={n}><img src={photo(n)} alt="" loading="lazy" /><figcaption>A{String(n).padStart(3,"0")}</figcaption></figure>)}</div></article>
      <article className="studio-mid-eco studio-mid-eco-index"><h3>A living scene index</h3><p>Look up the people, places and objects in the draft.</p><dl><div><dt>Character</dt><dd>Mara Holt</dd></div><div><dt>Location</dt><dd>North pier</dd></div><div><dt>Prop</dt><dd>Blue envelope</dd></div></dl></article>
      <article className="studio-mid-eco studio-mid-eco-languages"><h3>Notes in every language</h3><p>Keep dialogue and translations side by side.</p><div lang="en">English · Español<br />Français · 日本語<br />Deutsch · Italiano</div></article>
      <article className="studio-mid-eco studio-mid-eco-format"><h3>One scene, three readings</h3><div className="studio-mid-tabs">{perspectives.map(([name], i) => <button type="button" key={name} aria-pressed={view === i} onClick={() => setView(i)}>{name}</button>)}</div><div className="studio-mid-pagelet" aria-live="polite"><b>{perspectives[view][1]}</b><p>{perspectives[view][2]}</p></div></article>
      <article className="studio-mid-eco studio-mid-eco-deliver"><h3>Ready for handoff</h3><p>Keep a reading PDF, a script file and a shot bundle in one delivery.</p><FormatChips /></article>
      <article className="studio-mid-eco studio-mid-eco-desktop"><h3>The desktop desk</h3><p>Lay out the outline, draft and reference board on one screen.</p><div aria-hidden="true">⌘ &nbsp; ↵ &nbsp; ⇧</div></article>
      <article className="studio-mid-eco studio-mid-eco-notes"><h3>Notes from the room</h3><p>Keep feedback attached to the moment it describes.</p><blockquote>“Let the ferry horn interrupt this line.”<footer>June · Editor · Scene 04</footer></blockquote></article>
    </div>
  </Section>
}

function Modules() {
  return <Section id="studio-modules">
    <div className="studio-mid-centered"><h2>Under the surface.</h2><p>The working parts of a production desk, from a line edit to a camera setup.</p></div>
    <div className="studio-mid-modules">
      <article><div className="studio-mid-panel"><small>// draft-history</small><div className="studio-mid-log">{["Scene added", "Dialogue revised", "Draft saved"].map((s, i) => <div key={s}><span>08:4{i}</span> {s} <i>✓</i></div>)}</div></div><p><b>Draft history.</b> Pick up from the last saved scene with the previous edits in view.</p></article>
      <article><div className="studio-mid-panel"><small>// scene-context</small><div className="studio-mid-context"><code>scene.04 / reading scope</code><span>Characters <b>Mara, Jonas</b></span><span>Location <b>North pier</b></span><span>Focus <b>Dialogue</b></span></div></div><p><b>Scene context.</b> Carry only the cast and notes that belong to the active scene.</p></article>
      <article><div className="studio-mid-panel studio-mid-lens"><img src={photo(3)} alt="Sample camera framing" loading="lazy" /><small>// camera-test</small><i aria-hidden="true" /><b>35 MM &nbsp; / &nbsp; F2.8</b></div><p><b>Framing studies.</b> Keep lens notes attached to the stills that inspired the shot.</p></article>
      <article><div className="studio-mid-panel"><small>// delivery-package</small><div className="studio-mid-bundle"><b>North pier / picture lock</b><span>Scene breakdown</span><span>Reference frames</span><span>Reading draft</span></div></div><p><b>Production delivery.</b> Gather the script, reference images and shot order into a project handoff.</p></article>
    </div>
  </Section>
}

export function StudioFeatures() {
  return <div className="studio-middle"><StudioOverview /><Workflow /><ScriptDoctor /><Ecosystem /><Modules /></div>
}
