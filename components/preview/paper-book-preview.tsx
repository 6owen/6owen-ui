import { useState } from "react"
import { PaperBook, PaperBookContents } from "../ui/paper-book"
import { paperCraftPreviewStyles } from "./paper-craft-preview-styles"

export default function PaperBookPreview({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false)
  return <div className={`paper-craft-demo paper-book-demo ${compact ? "compact" : ""}`} data-reading={open}>
    <style>{paperCraftPreviewStyles}</style>
    <div className="paper-book-gallery" inert={compact}>
      <PaperBook variant="highlighted" onOpenChange={setOpen} pages={[
        <PaperBookContents key="contents" entries={[{ title: "Gru.ai Landing Page", page: 2 }, { title: "About this book", page: 4 }]} />,
        <section key="intro" className="paper-book-project"><p className="paper-book-date">Dec 2025</p><h2>Gru.ai Landing Page</h2><p>A landing page for Gru.ai. Design, development and interaction by the original project author.</p><a href="https://gru.ai" target="_blank" rel="noreferrer">Visit project ↗</a></section>,
        <img key="image" className="paper-book-project-image" src="assets/paper-craft/gru.png" alt="Gru.ai Landing Page" loading="lazy" />,
        <section key="about" className="paper-book-project"><p className="paper-book-date">6OWEN UI</p><h2>A book on the web.</h2><p>The original cover, inner cover and paper texture from the original reference portfolio.</p><p>Replace these pages with your own React content.</p></section>,
      ]} />
    </div>
    {!compact && <p className="paper-book-hint">{open ? "目录跳转 · ← → 切换 · Esc 合上书本" : "点击封面打开书本"}</p>}
  </div>
}
