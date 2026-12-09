"use client"

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactElement } from "react"
import { Element, type DOMNode } from "html-react-parser"
import { hasClass, nodeText, renderElement, renderMarkup, type MarkupElement, type MarkupOptions } from "./markup"
import { Dialog, DialogContent, DialogTitle } from "./ui/dialog"
import { Button } from "./ui/button"

function allElements(nodes: DOMNode[]): Element[] {
  return nodes.flatMap(node => node instanceof Element ? [node, ...allElements(node.children as DOMNode[])] : [])
}

interface ClipboardProps {
  html: MarkupElement
  compactNote?: string
  zh: boolean
  rewrite: (url: string) => string
  renderAction: (node: MarkupElement, options: MarkupOptions) => ReactElement | undefined
}

export function DeckClipboard({ html, compactNote, zh, rewrite, renderAction }: ClipboardProps) {
  const records = useMemo(() => {
    const nodes = allElements([html])
    return nodes.filter(node => hasClass(node, "Q_tJhq_slot")).map(node => {
      const parts = allElements(node.children as DOMNode[])
      const body = parts.find(el => hasClass(el, "Q_tJhq_body"))
      const value = body && allElements(body.children as DOMNode[]).find(el => el.name === "p" || el.name === "pre")
      const image = body && allElements(body.children as DOMNode[]).find(el => el.name === "img")
      const source = parts.find(el => hasClass(el, "Q_tJhq_who"))
      return {
        id: node.attribs["data-id"],
        text: value ? nodeText(value).trim() : body ? nodeText(body).trim() : "",
        label: source ? nodeText(source).trim() : "",
        image: image?.attribs.src,
        type: parts.some(el => hasClass(el, "Q_tJhq_image")) ? "images"
          : parts.some(el => el.attribs["data-sym"] === "doc") ? "files" : "text",
        important: parts.some(el => hasClass(el, "Q_tJhq_flag")),
      }
    })
  }, [html])
  const [open, setOpen] = useState(true)
  const [filter, setFilter] = useState("all")
  const [query, setQuery] = useState("")
  const [searchOpen, setSearchOpen] = useState(false)
  const [layout, setLayout] = useState({ width: 1200, height: 660, scale: 1, offset: 0, compact: false })
  const [selectedId, setSelectedId] = useState(records[0]?.id)
  const [preview, setPreview] = useState(false)
  const [queue, setQueue] = useState<string[]>([])
  const [note, setNote] = useState<string>()
  const [sidebar, setSidebar] = useState(false)
  const [notesOpen, setNotesOpen] = useState(true)
  const [noteRow, setNoteRow] = useState<number>()
  const [noteTitle, setNoteTitle] = useState("")
  const [status, setStatus] = useState("")
  const root = useRef<HTMLElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const frame = box.current
    if (!frame) return
    function measure() {
      if (!frame) return
      const rect = frame.getBoundingClientRect()
      const compact = window.matchMedia("(max-width: 640px)").matches
      const width = compact ? 520 : 1200
      const height = compact ? 590 : 660
      const available = Math.max(400, window.innerHeight - rect.top - window.scrollY - 16)
      const scale = compact ? rect.width / width : Math.min(rect.width / width, available / height)
      const offset = (rect.width - width * scale) / 2
      setLayout(previous => previous.width === width && previous.scale === scale && previous.offset === offset
        ? previous : { width, height, scale, offset, compact })
    }
    const observer = new ResizeObserver(measure)
    observer.observe(frame)
    window.addEventListener("resize", measure)
    measure()
    return () => { observer.disconnect(); window.removeEventListener("resize", measure) }
  }, [])

  function showSearch() {
    setSearchOpen(true)
    requestAnimationFrame(() => input.current?.focus())
  }
  const visible = records.filter(record =>
    (filter === "all" || filter === record.type || (filter === "important" && record.important)) &&
      (record.label + " " + record.text).toLowerCase().includes(query.trim().toLowerCase()),
  )
  const selected = visible.find(record => record.id === selectedId) ?? visible[0]

  function select(id: string, scroll = false) {
    setSelectedId(id)
    if (scroll) {
      root.current?.querySelector('[data-id="' + CSS.escape(id) + '"]')
        ?.scrollIntoView({ behavior: "instant", block: "nearest", inline: "nearest" })
    }
  }

  function paste() {
    const values = queue.length ? queue.map(id => records.find(record => record.id === id)?.text ?? "") : [selected?.text ?? ""]
    if (values.some(Boolean)) {
      setNote(previous => [previous, ...values].filter(Boolean).join("\n"))
      setNotesOpen(true)
      setQueue([])
      setStatus(zh ? "已粘贴到备忘录演示" : "Pasted into the Notes demo")
    }
  }

  function onKeys(event: KeyboardEvent<HTMLElement>) {
    if ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key.toLowerCase() === "v") {
      event.preventDefault()
      setOpen(value => !value)
      return
    }
    if (event.key === "Escape" && open && !preview) {
      event.preventDefault()
      if (searchOpen) { setSearchOpen(false); setQuery(""); input.current?.blur() }
      else setOpen(false)
      return
    }
    if (!open || !selected || !event.target || !(event.target instanceof HTMLElement)) return
    const inEditor = event.target.closest('[contenteditable="true"]')
    if (inEditor) return
    if (event.key === "/" && event.target !== input.current) {
      event.preventDefault()
      showSearch()
      return
    }
    const position = visible.indexOf(selected)
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      if (event.target === input.current) return
      event.preventDefault()
      const next = visible[position + (event.key === "ArrowRight" ? 1 : -1)]
      if (next) select(next.id, true)
    } else if (event.key === "Enter" && (event.target === input.current || event.target.closest("[data-index]"))) {
      event.preventDefault()
      paste()
    } else if (event.code === "Space" && event.target.closest("[data-index]")) {
      event.preventDefault()
      setPreview(true)
    } else if (event.altKey && event.key.toLowerCase() === "q") {
      event.preventDefault()
      setQueue(previous => previous.includes(selected.id) ? previous.filter(id => id !== selected.id) : [...previous, selected.id])
    } else if ((event.metaKey || event.ctrlKey) && /^[1-9]$/.test(event.key)) {
      const item = visible[Number(event.key) - 1]
      if (item?.text) {
        event.preventDefault()
        setNote(previous => [previous, item.text].filter(Boolean).join("\n"))
        setNotesOpen(true)
      }
    }
  }

  function decorate(node: MarkupElement, options: MarkupOptions) {
    const className = node.attribs.class ?? ""
    if (node.name === "section") return renderElement(node, options, { ref: root, onKeyDown: onKeys })
    if (hasClass(node, "Q_tJhq_box")) return renderElement(node, options, {
      ref: box, className: "Q_tJhq_box",
      style: { height: layout.height * layout.scale },
    })
    if (hasClass(node, "Q_tJhq_scene")) return renderElement(node, options, {
      className: "Q_tJhq_scene" + (layout.compact ? " Q_tJhq_compact" : ""),
      style: { width: layout.width, height: layout.height, transform: "translateX(" + layout.offset + "px) scale(" + layout.scale + ")" },
    })
    if (hasClass(node, "Q_tJhq_search")) return renderElement(node, options, {
      className: "Q_tJhq_search" + (searchOpen ? " Q_tJhq_searching" : ""),
      onClick: showSearch,
    })
    if ("data-deck-panel" in node.attribs) {
      return renderElement(node, options, { className: "Q_tJhq_panel" + (open ? " Q_tJhq_open" : ""), "aria-hidden": !open, inert: !open })
    }
    if ("data-deck-reopen" in node.attribs) {
      return renderElement(node, options, { className: "Q_tJhq_reopen" + (open ? " Q_tJhq_hidden" : ""), tabIndex: open ? -1 : 0, onClick: () => setOpen(true) })
    }
    if (node.name === "input" && node.attribs.placeholder) {
      return renderElement(node, options, {
        ref: input, value: query, defaultValue: undefined, tabIndex: 0,
        onFocus: () => setSearchOpen(true),
        "aria-label": node.attribs.placeholder,
        onChange: (event: React.ChangeEvent<HTMLInputElement>) => setQuery(event.currentTarget.value),
      })
    }
    if (node.attribs["data-filter"]) {
      const value = node.attribs["data-filter"]
      return renderElement(node, options, {
        className: "Q_tJhq_chip" + (value === filter ? " Q_tJhq_chipOn" : ""),
        "aria-selected": value === filter,
        tabIndex: 0,
        onClick: () => setFilter(value),
      })
    }
    if (hasClass(node, "Q_tJhq_slot")) {
      const id = node.attribs["data-id"]
      const record = visible.find(record => record.id === id)
      if (!record) return <span hidden />
      return renderElement(node, options, {
        role: "button", tabIndex: record === selected ? 0 : -1,
        "aria-pressed": record === selected,
        "aria-label": (record.label + " " + record.text).slice(0, 160),
        "data-selected": record === selected ? "" : undefined,
        "data-queued": queue.includes(id) ? "" : undefined,
        onClick: () => select(id),
        onDoubleClick: () => {
          setNote(previous => [previous, record.text].filter(Boolean).join("\n"))
          setNotesOpen(true)
        },
      })
    }
    if (hasClass(node, "Q_tJhq_card")) {
      return renderElement(node, options, { className: className.replace(" Q_tJhq_selected", "") })
    }
    if ("data-notes" in node.attribs && layout.compact && compactNote && !hasClass(node, "QkjN2q_compactWin")) {
      return <>{renderMarkup(compactNote, rewrite, decorate)}</>
    }
    if ("data-notes" in node.attribs) return renderElement(node, options, {
      hidden: !notesOpen,
      className: "QkjN2q_win" + (layout.compact ? " QkjN2q_compactWin" : "") + (sidebar ? " QkjN2q_withSidebar" : ""),
      style: layout.compact
        ? { left: 12, top: 14, width: 496, height: 248, "--tx": "33px", "--ty": "38px" }
        : { left: 220, top: 18, width: 760, height: 312, "--tx": "-175px", "--ty": "34px" },
    })
    if ("data-notes-icon" in node.attribs) return renderElement(node, options, { onClick: () => setNotesOpen(true) })
    if (node.name === "button" && node.attribs["aria-label"] === "Sidebar") return renderElement(node, options, { onClick: () => setSidebar(value => !value) })
    if (node.name === "button" && ["Close", "Minimize"].includes(node.attribs["aria-label"])) return renderElement(node, options, { onClick: () => setNotesOpen(false) })
    if (hasClass(node, "QkjN2q_row")) {
      const siblings = node.parent instanceof Element ? node.parent.children.filter(child => child instanceof Element && hasClass(child, "QkjN2q_row")) : []
      const index = siblings.indexOf(node)
      const title = allElements(node.children as DOMNode[]).find(child => child.name === "b")
      return renderElement(node, options, {
        className: noteRow === undefined ? className : "QkjN2q_row" + (noteRow === index ? " QkjN2q_rowOn" : ""),
        onClick: () => { setNoteRow(index); setNoteTitle(title ? nodeText(title) : ""); setNote("") },
      })
    }
    if (hasClass(node, "QkjN2q_body")) {
      return renderElement(node, options, {
        suppressContentEditableWarning: true,
        className: className + (note !== undefined ? " deck-notes-edited" : ""),
      }, <><strong>{noteTitle || (zh ? "午饭前要发出去的：" : "To send before lunch:")}</strong>{note && <p>{note}</p>}</>)
    }
    return renderAction(node, options)
  }

  return <>
    {renderMarkup(html, rewrite, decorate)}
    <span className="sr-only" role="status">{status}</span>
    <Dialog open={preview} onOpenChange={setPreview}>
      <DialogContent className="deck-preview-dialog">
        <DialogTitle>{zh ? "剪贴板预览" : "Clipboard preview"}</DialogTitle>
        {selected?.image ? <img src={selected.image} alt={selected.label} /> : <p>{selected?.text}</p>}
        <Button type="button" className="VmvQ8G_button VmvQ8G_primary" data-deck-button="source"
          onClick={() => { paste(); setPreview(false) }}>{zh ? "粘贴" : "Paste"}</Button>
      </DialogContent>
    </Dialog>
  </>
}
