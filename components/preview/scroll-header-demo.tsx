import type { MouseEvent } from "react"

export const headerDemoStyles = `
.header-demo { width:100%; min-width:0; }
.header-demo-page { height:480px; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; border:1px solid #ffffff14; border-radius:14px; color:#f5f5f5; background:#0b1011; font-family:Inter,system-ui,sans-serif; }
.header-demo-page:focus-visible { outline:2px solid #fff312; outline-offset:3px; }
.header-demo-nav { height:64px; padding:0 28px; display:flex; align-items:center; justify-content:space-between; gap:20px; }
.header-demo-brand { display:flex; align-items:center; gap:9px; flex-shrink:0; color:inherit; font-size:17px; font-weight:650; letter-spacing:-.6px; text-decoration:none; }
.header-demo-brand svg { width:22px; height:22px; color:#fff312; }
.header-demo-nav nav { display:flex; gap:22px; }
.header-demo-nav nav a { color:#b1b6b6; font-size:12px; text-decoration:none; transition:color .15s; }
.header-demo-nav nav a:hover { color:#fff312; }
.header-demo a:focus-visible { outline:2px solid #fff312; outline-offset:5px; border-radius:2px; }
.header-demo-hero { min-height:300px; padding:58px 30px 42px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; }
.header-demo-eyebrow { margin:0 0 18px; font-size:10px; letter-spacing:.16em; text-transform:uppercase; color:#fff312; }
.header-demo-hero h2 { margin:0; font-size:clamp(30px,4vw,48px); font-weight:500; letter-spacing:-.05em; line-height:1.1; }
.header-demo-hero p:last-child { max-width:330px; margin:20px 0 0; color:#939d9d; font-size:13px; line-height:1.8; }
.header-demo-section { min-height:280px; margin:0 28px; padding:42px 0; border-top:1px solid #ffffff15; display:flex; flex-direction:column; justify-content:center; }
.header-demo-section small { color:#fff312; font-size:10px; letter-spacing:.12em; }
.header-demo-section h3 { margin:14px 0 10px; font-size:25px; font-weight:450; letter-spacing:-.035em; }
.header-demo-section p { max-width:370px; color:#939d9d; font-size:13px; line-height:1.8; margin:0; }
.header-demo-footer { display:flex; align-items:center; justify-content:space-between; gap:16px; padding:20px 28px; border-top:1px solid #ffffff15; color:#939d9d; font-size:10px; }
.header-demo-footer a { color:inherit; text-decoration:none; }
.header-demo-fade { border:1px solid #ffffff14; border-radius:14px; color:#f5f5f5; background:#0b1011; overflow:hidden; }
.header-demo-fade .header-demo-section:last-child { min-height:230px; }
.header-demo.compact .header-demo-page, .header-demo.compact .header-demo-fade { height:260px!important; border-radius:10px; }
.header-demo.compact .header-demo-nav { height:48px; padding-inline:18px; gap:12px; }
.header-demo.compact .header-demo-nav nav { gap:14px; }
.header-demo.compact .header-demo-nav nav a { font-size:10px; }
.header-demo.compact .header-demo-brand { font-size:15px; }
.header-demo.compact .header-demo-brand svg { width:18px; height:18px; }
.header-demo.compact .header-demo-hero { min-height:212px; padding:25px 18px; }
.header-demo.compact .header-demo-hero h2 { font-size:30px; }
.header-demo.compact .header-demo-hero p:last-child { font-size:11px; margin-top:12px; }
.header-demo.compact .header-demo-eyebrow { font-size:8px; margin-bottom:12px; }
.header-demo.compact .header-demo-footer { padding:12px 18px; font-size:9px; }
@media(max-width:400px) { .header-demo-nav { padding-inline:18px; gap:12px; } .header-demo-nav nav { gap:14px; } .header-demo-footer { padding-inline:18px; } }
@media(prefers-reduced-motion:reduce) { .header-demo a { transition:none; } }
`

function navigate(event: MouseEvent<HTMLAnchorElement>) {
  // Keep demo anchors inside their own page, including in a Shadow DOM preview.
  event.preventDefault()
  const link = event.currentTarget
  const page = link.closest(".header-demo-page, .header-demo-fade")
  const target = page?.querySelector<HTMLElement>(`[data-section="${link.hash.slice(1)}"]`)
  const scroller = page?.querySelector<HTMLElement>(".scroll-fade-header-main") ?? page
  if (!target || !(scroller instanceof HTMLElement)) return
  scroller.scrollTo({ top: target.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - 72 })
}

export function HeaderDemoNav() {
  return <div className="header-demo-nav">
    <a className="header-demo-brand" href="#home" onClick={navigate}>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3 18 6-12h5L8 18H3Zm9 0 6-12h3l-6 12h-3Z" fill="currentColor" /></svg>
      Forma
    </a>
    <nav aria-label="Demo navigation">
      <a href="#work" onClick={navigate}>Work</a>
      <a href="#about" onClick={navigate}>About</a>
      <a href="#contact" onClick={navigate}>Contact</a>
    </nav>
  </div>
}

export function HeaderDemoContent({ variant, compact }: { variant: "hide" | "fade"; compact: boolean }) {
  return <>
    <section className="header-demo-hero" data-section="home">
      <p className="header-demo-eyebrow">Independent design studio</p>
      <h2>A little less.<br />A little better.</h2>
      <p>{variant === "hide" ? <>Scroll down to hide the header.<br />Scroll up to bring it back.</> : <>A space for the details.<br />Scroll to see the edges gently fade.</>}</p>
    </section>
    <section className="header-demo-section" data-section="work"><small>01 / SELECTED WORK</small><h3>Made with intention.</h3><p>Thoughtful identities, useful products, and digital places that feel like somewhere.</p></section>
    <section className="header-demo-section" data-section="about"><small>02 / OUR APPROACH</small><h3>Room to focus.</h3><p>Clear ideas. Considered details. A quieter way to make something worth spending time with.</p></section>
    {!compact && <section className="header-demo-section"><small>03 / THE DETAILS</small><h3>Every part belongs.</h3><p>From the first impression to the very last interaction, the small things make the whole thing.</p></section>}
    <section className="header-demo-section" data-section="contact"><small>LET’S MAKE SOMETHING</small><h3>Good things start here.</h3><p>A new idea, a fresh perspective, a small step forward.</p></section>
  </>
}

export function HeaderDemoFooter() {
  return <div className="header-demo-footer"><span>© Forma Studio 2026</span><a href="#home" onClick={navigate}>Back to top ↑</a></div>
}
