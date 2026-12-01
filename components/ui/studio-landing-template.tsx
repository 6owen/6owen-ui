"use client"

import { useEffect, useId, useRef, useState } from "react"
import { ChevronDown, Download, Menu, X } from "lucide-react"
import { StudioHero, studioSampleFountain, type StudioDesk } from "./studio-landing-template/hero"
import { StudioFeatures } from "./studio-landing-template/middle"
import { DrawFooter } from "./draw-footer"
import { StudioClosing } from "./studio-landing-template/lower"
import "./studio-landing-template.css"

const destinations = [
  ["Workspaces", "#workspaces"],
  ["Workflow", "#workflow"],
  ["Script Doctor", "#script-doctor"],
  ["Features", "#features"],
  ["Field guides", "#resources"],
] as const

function StudioNavigation({ openDesk }: { openDesk(desk: StudioDesk): void }) {
  const [showProject, setShowProject] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const bar = useRef<HTMLElement>(null)
  const resourceButton = useRef<HTMLButtonElement>(null)
  const mobileButton = useRef<HTMLButtonElement>(null)
  const navId = useId()
  const resourceId = useId()

  function closeMenus() {
    setMenuOpen(false)
    setResourcesOpen(false)
  }

  useEffect(() => {
    if (!resourcesOpen && !menuOpen) return
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !bar.current?.contains(event.target)) closeMenus()
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return
      const trigger = resourcesOpen ? resourceButton : mobileButton
      closeMenus()
      trigger.current?.focus()
    }
    document.addEventListener("pointerdown", dismiss)
    document.addEventListener("keydown", escape)
    return () => {
      document.removeEventListener("pointerdown", dismiss)
      document.removeEventListener("keydown", escape)
    }
  }, [menuOpen, resourcesOpen])

  const fileUrl = `data:text/plain;charset=utf-8,${encodeURIComponent(studioSampleFountain)}`
  const fileLink = <a download="the-last-ferry.fountain" href={fileUrl} onClick={closeMenus}>
    <Download size={13} aria-hidden="true" /> Sample screenplay
  </a>

  return <header className="studio-masthead studio-material-seam" ref={bar}>
    {showProject && <aside className="studio-project-strip" aria-label="Featured screenplay">
      <span className="studio-project-tab">SCREENPLAY</span>
      <span>The Last Ferry</span>
      <button className="studio-read-scene" type="button" onClick={() => openDesk("script")}>Read scene <span aria-hidden="true">↗</span></button>
      <button type="button" aria-label="Dismiss featured screenplay" onClick={() => setShowProject(false)}><X size={12} /></button>
    </aside>}
    <div className="studio-nav-rail studio-material-rail">
      <a href="#studio-top" className="studio-brand" aria-label="Studio home" onClick={closeMenus}>
        <span className="studio-brand-symbol" aria-hidden="true"><i /><i /><i /></span>Studio
      </a>
      <nav aria-label="Main navigation" className="studio-desktop-nav">
        {destinations.slice(0, 4).map(([label, url]) => <a key={url} href={url} onClick={closeMenus}>{label}</a>)}
        <div className="studio-resource-menu">
          <button ref={resourceButton} type="button" aria-expanded={resourcesOpen} aria-controls={resourceId} onClick={() => setResourcesOpen(open => !open)}>Resources <ChevronDown size={12} /></button>
          <div id={resourceId} className="studio-resource-links" hidden={!resourcesOpen}>
            <a href="#resources" onClick={closeMenus}>Field guides</a>
            <a href="#room-notes" onClick={closeMenus}>Writers’ room</a>
            {fileLink}
          </div>
        </div>
      </nav>
      <div className="studio-nav-actions">
        <a className="studio-nav-outline" href={fileUrl} download="the-last-ferry.fountain" aria-label="Download sample screenplay" onClick={closeMenus}><Download size={14} aria-hidden="true" /> Script</a>
        <button type="button" className="studio-nav-secondary" onClick={() => { closeMenus(); openDesk("cinema") }}>Cinema</button>
        <button type="button" className="studio-nav-primary" onClick={() => { closeMenus(); openDesk("script") }}>Start writing</button>
        <button ref={mobileButton} className="studio-nav-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls={navId} aria-expanded={menuOpen} type="button" onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </div>
    <nav id={navId} hidden={!menuOpen} className="studio-mobile-nav" aria-label="Mobile navigation">
      {destinations.map(([label, url]) => <a key={url} href={url} onClick={closeMenus}>{label}</a>)}{fileLink}
    </nav>
  </header>
}

/** Mount on its own landing page route. All workspace interactions and media are local. */
export function StudioLandingTemplate() {
  const [desk, setDesk] = useState<StudioDesk | null>(null)
  return <div className="studio-page" id="studio-top">
    <div className="studio-shell">
      <StudioNavigation openDesk={setDesk} />
      <main><StudioHero desk={desk} onDeskChange={setDesk} /><StudioFeatures /></main>
      <StudioClosing />
    </div>
    <DrawFooter />
  </div>
}
