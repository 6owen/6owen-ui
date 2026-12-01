"use client"

import { useId, useRef, useState } from "react"
import {
  ArrowRight, BookOpen, Clapperboard, FileText, GitBranch, LockKeyhole, NotebookPen, ScanLine, X,
} from "lucide-react"
import { StudioDivider, StudioGrille } from "./materials"
import { studioStills } from "./media"
import "./lower.css"

const principles = [
  { name: "Structure", title: "See the shape of the scene", text: "A slug line holds more than a location. Trace the people, props and promises that travel from one scene into the next.", link: "Explore the workflow", href: "#workflow" },
  { name: "Context", title: "Give every note a place", text: "Pin the question to the line that raised it. A director can review the moment with the scene and its surrounding beats in view.", link: "See the script desk", href: "#workspaces" },
  { name: "Authorship", title: "Keep a record of the choices", text: "Keep a line that works. Try a different ending alongside it. Leave the next reader a clear trail from the table read to the shooting draft.", link: "Read the revision guide", guide: 4 },
]

const guides = [
  { title: "Open on an action", type: "Scene craft", intro: "Give the audience something to watch before anyone speaks.", paragraphs: [
    "At the top of a fresh scene, write down what the camera could catch in three seconds. An operator counts coins. A passenger turns a ticket over. A light comes on across the water.",
    "Pick one action that can carry the scene’s question. In The Last Ferry, Mara keeps checking the empty landing. The audience knows she is waiting before she ever names the passenger.",
  ] },
  { title: "Make a useful shot list", type: "Cinema", intro: "Separate the coverage you need from the angles you like.", paragraphs: [
    "Start with the piece of information each shot hands to the next. A wide shot places Mara on the dock. A close shot reveals whose number she has written on the back of the ticket.",
    "For each setup, note the subject, the movement and the cut that follows. Read the list without the dialogue. The sequence should still tell you who is looking and what they have found.",
  ] },
  { title: "Write around the silence", type: "Dialogue", intro: "Let a missing answer change the rhythm at the table.", paragraphs: [
    "Read the scene once with every reply. Then cross out the line that explains the most. Ask another reader to play the silence with a small action.",
    "When the radio room asks for a passenger count, Mara wipes salt off the dial. Keep the pause if it changes what we expect her to say next.",
  ] },
  { title: "Carry a detail across chapters", type: "Novel", intro: "Use an object to connect two distant scenes.", paragraphs: [
    "Choose one small, portable detail. A torn sleeve or a brass key is easier to remember than a paragraph of backstory. Record where the reader first sees it.",
    "Bring it back after something has changed. The harbor key on a hook means business as usual. The same key in Mara’s pocket as the ferry pulls away carries a different weight.",
  ] },
  { title: "Keep the second draft legible", type: "Revision", intro: "Turn a room full of feedback into a single editing pass.", paragraphs: [
    "Gather the notes that ask the same underlying question. If three people wonder why Mara stays on deck, give that question one place in the revision plan.",
    "Record the original line, the proposed change and what the reader should understand afterward. Read only those two versions aloud before touching the rest of the scene.",
  ] },
  { title: "Design a meaningful choice", type: "Interactive", intro: "Make each branch reveal what the character values.", paragraphs: [
    "Start with two actions the character could genuinely take. Signal the harbor or turn back for the missing passenger. Each option costs time, trust or distance.",
    "Write one lasting consequence for each action before drafting the next scene. Even when the paths meet again, the person walking onto the deck should remember the choice.",
  ] },
]

const rooms = [
  { name: "Script room", author: "M. Reed", note: "The ticket is wet before Mara reaches the dock. Move the rain cue to the platform scene.", image: -1 },
  { name: "Sound desk", author: "Echo Unit", note: "Let the engine drop away for two beats. The second radio click finally reads as a reply.", image: -1 },
  { name: "Camera crew", author: "North Pier", note: "Stay wide as the last passenger leaves. Only cut to her hand when the deck is empty.", image: 1 },
  { name: "Table read", author: "S. Vale", note: "We tried the second take without the last line. The look across the rail tells us enough.", image: -1 },
  { name: "Art dept.", author: "Tide House", note: "Keep the green lamp in the radio room. It is the one warm sign of life on the crossing.", image: 2 },
  { name: "Story edit", author: "Page Three", note: "Swap the two opening beats. If we see the key first, the locked door becomes a question.", image: -1 },
  { name: "Assembly", author: "Frame Room", note: "Held the wake for four more frames. The cut back to land feels quieter now.", image: 3 },
  { name: "Continuity", author: "West Bank", note: "Mark the sleeve as damp in the next setup. Only the left cuff touched the water.", image: -1 },
  { name: "Night unit", author: "Dock Nine", note: "The wheelhouse window catches the town lights for one turn. Keep that angle for the dawn pickup.", image: -1 },
  { name: "Read-through", author: "Field Desk", note: "The scene turns the moment she pockets the spare ticket. Give that action its own line.", image: -1 },
]

const surfaces = [
  { title: "Screenplay", icon: FileText, guide: 0 },
  { title: "Cinema", icon: Clapperboard, guide: 1 },
  { title: "Novel", icon: BookOpen, guide: 3 },
  { title: "Interactive", icon: GitBranch, guide: 5 },
]

const navigation = [
  { title: "Studio", links: [["Workspaces", "#workspaces"], ["Workflow", "#workflow"], ["Features", "#features"]] },
  { title: "Craft", links: [["Editorial principles", "#principles"], ["Script room", "#room-notes"], ["Studio in numbers", "#studio-data"]] },
  { title: "Library", links: [["Field guides", "#guides"], ["Resource index", "#resources"], ["Common questions", "#studio-questions"]] },
  { title: "Project", links: [["The Last Ferry", "#workspaces"], ["Production notes", "#room-notes"], ["Start writing", "#start"]] },
]

function PrincipleArt({ index }: { index: number }) {
  return <div aria-hidden="true" className="scl-art" data-plate={index}>
    {index === 0 ? <>
      <span className="scl-art-chip">Scene index</span><LockKeyhole className="scl-art-lock" />
      <span className="scl-art-caption">Linked scenes</span>
    </> : index === 1 ? <>
      <div className="scl-cue-lines">{["EXT. HARBOR STEPS", "MARA / INSERT", "INT. RADIO ROOM", "CUT TO OPEN WATER"].map(line => <span key={line}>{line}</span>)}</div>
      <strong>IN CONTEXT</strong><span className="scl-art-chip">Selected passage</span>
    </> : <>
      <div className="scl-art-ring" /><NotebookPen size={38} strokeWidth={1.3} /><strong>FINAL DRAFT</strong><span className="scl-art-chip">Writer approved</span>
    </>}
  </div>
}

function RoomNotes() {
  const [compose, setCompose] = useState(false)
  const [draft, setDraft] = useState("")
  const [notes, setNotes] = useState<string[]>([])
  const toggle = useRef<HTMLButtonElement>(null)
  const formId = useId()
  return <section id="room-notes" className="studio-material-seam scl-section scl-notes">
    <div className="studio-material-rail scl-rail scl-center">
      <h2>Notes from the writing room</h2>
      <p>Production notes from the fictional crew of <i>The Last Ferry</i>.</p>
      <div className="scl-actions">
        <a className="scl-button scl-primary" href="#workspaces">Open the screenplay <ArrowRight size={15} /></a>
        <button type="button" className="scl-button" ref={toggle} aria-expanded={compose} aria-controls={formId} onClick={() => setCompose(!compose)}>Add a room note</button>
      </div>
      {compose && <form id={formId} className="scl-note-form" onSubmit={event => {
        event.preventDefault()
        if (!draft.trim()) return
        setNotes(prev => [draft.trim(), ...prev])
        setCompose(false)
        setDraft("")
        toggle.current?.focus()
      }}>
        <label>Note to the room<textarea autoFocus required maxLength={260} rows={2} value={draft} onChange={e => setDraft(e.target.value)} placeholder="A scene, a question, a detail to keep…" /></label>
        <div><small>Saved for this preview session</small><button className="scl-button" disabled={!draft.trim()}>Post note</button></div>
      </form>}
      {notes.length > 0 && <ul className="scl-added-notes" aria-live="polite">{notes.map((note, i) => <li key={notes.length - i}><b>Your room note</b><p>{note}</p></li>)}</ul>}
    </div>
    <div className="scl-note-wall">
      {rooms.slice(0, 5).map((lead, index) => <div key={lead.name} className="scl-note-stack">
        {[lead, rooms[index + 5]].map(note => <figure key={note.name} className="studio-material-card scl-note-card">
          <figcaption><span className="scl-avatar" aria-hidden="true">{note.author.charAt(0)}</span><span><b>{note.author}</b><small>{note.name}</small></span></figcaption>
          <blockquote>{note.note}</blockquote>
          {note.image >= 0 && <img src={studioStills[note.image % studioStills.length]} alt="" width={300} height={170} loading="lazy" />}
        </figure>)}
      </div>)}
    </div>
  </section>
}

export function StudioClosing() {
  const [article, setArticle] = useState(0)
  const reader = useRef<HTMLDialogElement>(null)
  const readerTitle = useId()
  const guide = guides[article]
  function openArticle(index: number) {
    setArticle(index)
    reader.current?.showModal()
  }

  return <div className="studio-closing">
    <section id="principles" className="studio-material-seam scl-section"><div className="studio-material-rail scl-rail">
      <div className="scl-center"><h2>A writing desk that keeps<br />the story in your hands.</h2><p>Follow a scene from the first question in the margin to the last choice in the edit.</p></div>
      <div className="scl-principles">{principles.map((p, i) => <article className="scl-principle" key={p.name}>
        <PrincipleArt index={i} /><div><small className="scl-kicker">0{i + 1} / {p.name}</small><h3>{p.title}</h3><p>{p.text}</p>
          {p.href ? <a className="scl-text-link" href={p.href}>{p.link} <ArrowRight size={14} /></a> :
            <button className="scl-text-link" type="button" onClick={() => openArticle(p.guide!)}>{p.link} <ArrowRight size={14} /></button>}
        </div></article>)}</div>
    </div></section>
    <StudioDivider />
    <RoomNotes />
    <StudioDivider />
    <section id="resources" className="studio-material-seam scl-section scl-library"><div className="studio-material-rail scl-rail">
      <div className="scl-center"><h2>One story, four ways in.</h2><p>Choose a workspace for a field guide to its part of the process.</p></div>
      <div className="scl-surfaces">{surfaces.map(({ title, icon: Icon, guide: index }, i) => <button type="button" onClick={() => openArticle(index)} key={title} aria-label={title + " field guide"}><span className="scl-app-icon" data-ink={i}><Icon strokeWidth={2.5} /></span><b>{title}</b><small>Read guide <ArrowRight size={12} /></small></button>)}</div>
      <div id="guides" className="scl-rule-head"><h3>The field guide shelf</h3><p>Working exercises for writers and directors.</p></div>
      <div className="scl-guide-grid">{guides.map((g, i) => <button type="button" className="scl-guide" key={g.title} onClick={() => openArticle(i)}>
        <span className="scl-guide-meta">{g.type}<span>0{i + 1}</span></span><span className="scl-guide-lines" aria-hidden="true" />
        <b>{g.title}</b><span>{g.intro}</span><ArrowRight size={15} className="scl-guide-arrow" />
      </button>)}</div>
      <div className="scl-comparisons">
        <div className="scl-rule-head"><h3>The same scene in three formats</h3><p>Compare how each desk describes Mara’s last crossing.</p></div>
        <div className="scl-format-grid">{[
          { label: "Screenplay", line: "Mara rubs the last name off the list. She folds the ticket and steps aboard.", guide: 0 },
          { label: "Shot list", line: "Close on the wet paper. Follow the fold, then widen as the deck slips away from the pier.", guide: 1 },
          { label: "Novel", line: "By the time she folded the damp ticket, the pier already felt like somewhere she had left.", guide: 3 },
        ].map((sample, i) => <article key={sample.label}>
          <img loading="lazy" width={320} height={150} src={studioStills[i % studioStills.length]} alt="" />
          <div><small className="scl-kicker">{sample.label}</small><p>{sample.line}</p>
            <button type="button" className="scl-text-link" onClick={() => openArticle(sample.guide)}>Read {sample.label.toLowerCase()} guide <ArrowRight size={14} /></button>
          </div>
        </article>)}</div>
      </div>
      <div id="studio-questions" className="scl-faq"><h3>From the help desk</h3>
        {[
          ["Where should I start?", "Open the workspaces near the top of the page. Read the sample scene, then look at how it translates into a set of shots."],
          ["How do I use the field guides?", "Choose a guide and work through its two paragraphs with a scene of your own. The Next guide button moves through the entire shelf."],
          ["Where are my room notes stored?", "New room notes stay in this page until you refresh or leave. They are visible only in your preview."],
        ].map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </div>
    </div></section>
    <StudioDivider empty />
    <section id="studio-data" className="studio-material-seam scl-section scl-data"><div className="studio-material-rail scl-rail scl-center">
      <h2>Inside this studio</h2>
      <dl>{[[surfaces.length, "Creative workspaces"], [guides.length, "Field guides"], [principles.length, "Editorial principles"]].map(([count, label]) => <div key={label}><dt>{label}</dt><dd>{count}</dd></div>)}</dl>
    </div></section>
    <StudioDivider empty />
    <section className="studio-material-seam scl-section"><div className="studio-material-rail scl-rail scl-built">
      <div><h2>Built for the room.</h2><p>A single production moves between the page, the camera and the cutting table. Keep its choices close.</p></div>
      <div className="scl-app-cluster" aria-hidden="true">{surfaces.map(({ title, icon: Icon }, i) => <span key={title} className="scl-app-icon" data-ink={i}><Icon /></span>)}</div>
    </div></section>
    <StudioDivider empty />
    <section id="start" className="studio-material-seam scl-section scl-start"><div className="studio-material-rail scl-rail scl-center">
      <StudioGrille /><h2>Take the first scene.</h2><p>Step into the writing desk for The Last Ferry.</p>
      <div className="scl-actions"><a href="#workspaces" className="scl-button scl-primary">Open workspace <ArrowRight size={15} /></a><a href="#guides" className="scl-button">Browse field guides</a></div>
    </div></section>
    <footer className="scl-navigation" aria-label="Studio footer"><div className="scl-rail">
      <a className="scl-brand" href="#workspaces"><ScanLine size={22} /> Studio</a>
      <nav aria-label="Studio footer">{navigation.map(col => <div key={col.title}><strong>{col.title}</strong>{col.links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}</div>)}</nav>
      <div id="studio-footer" className="scl-colophon"><StudioGrille rectangular /><span>Studio / The Last Ferry</span><StudioGrille rectangular /></div>
    </div></footer>
    <dialog className="scl-reader" ref={reader} aria-labelledby={readerTitle} onClick={e => { if (e.target === reader.current) reader.current.close() }}>
      <article><div className="scl-reader-tools"><small className="scl-kicker">Field guide / {guide.type}</small><button type="button" onClick={() => reader.current?.close()} aria-label="Close guide"><X size={18} /></button></div>
        <h2 id={readerTitle}>{guide.title}</h2><p className="scl-reader-intro">{guide.intro}</p>
        {guide.paragraphs.map(p => <p key={p}>{p}</p>)}
        <div className="scl-reader-foot"><span>{article + 1} / {guides.length}</span><button className="scl-text-link" type="button" onClick={() => setArticle((article + 1) % guides.length)}>Next guide <ArrowRight size={14} /></button></div>
      </article>
    </dialog>
  </div>
}
