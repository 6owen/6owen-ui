"use client"

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react"
import { attributesToProps, Element } from "html-react-parser"
import type { DeckPageData } from "./deck-content"
import { DeckClipboard } from "./deck-clipboard"
import { DeckHeader } from "./deck-header"
import { DeckPixelBlast } from "./deck-pixel-blast"
import { revealHomeContent } from "./deck-reveal"
import { DeckStory } from "./deck-story"
import { hasClass, nodeText, renderChildren, renderElement, renderMarkup, type MarkupOptions } from "./markup"
import TechText from "./tech-text"
import { Button } from "./ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog"

const origin = "https://deckclip.app"
const previewHome = "/assets/components/zedlike-template.html"
const brew = "brew install --cask yuzeguitarist/deck/deckclip"

export function DeckSite({ path, page, chrome, paths, mode = "site" }: DeckPageData) {
  const zh = page.locale === "zh"
  const downloadPath = (zh ? "/zh-cn" : "") + "/download"
  const landingPage = mode === "gallery" ? previewHome : "/"
  const frame = useRef<HTMLDivElement>(null)
  const [copied, setCopied] = useState<string>()
  const [failedCopy, setFailedCopy] = useState(false)
  const [pluginQuery, setPluginQuery] = useState("")
  const [newsCategory, setNewsCategory] = useState<string>()
  const [officialForm, setOfficialForm] = useState(false)
  const [deviceOpen, setDeviceOpen] = useState(true)
  const [activeVersion, setActiveVersion] = useState<string>()
  const knownPaths = useMemo(() => new Set(paths), [paths])

  function rewrite(href: string) {
    if (href.startsWith("#") || href.startsWith("/assets/components/deckclip-media/")) return href
    try {
      const url = new URL(href, origin + path)
      if (url.origin !== origin) return landingPage
      const route = url.pathname.replace(/\/+$/, "") || "/"
      if (route === downloadPath && path === downloadPath && url.searchParams.has("start")) return landingPage
      if (!knownPaths.has(route)) return landingPage
      if (mode === "gallery") return "?page=" + encodeURIComponent(route) + url.hash
      return (route === "/" ? "/" : route + "/") + url.search + url.hash
    } catch {
      return landingPage
    }
  }

  useEffect(() => {
    document.documentElement.lang = zh ? "zh-CN" : "en"
    if (mode === "site") document.title = page.title
    if (window.location.hash) {
      try { document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView() } catch { /* invalid fragment */ }
    }
    function downloadShortcut(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "d" || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return
      if (event.target instanceof HTMLElement && event.target.closest("input,textarea,select,[contenteditable=true],button,[role=dialog]")) return
      const link = document.querySelector<HTMLAnchorElement>("header.deck-site-header a.deck-site-primary")
      if (link) window.location.assign(link.href)
    }
    document.addEventListener("keydown", downloadShortcut)
    return () => document.removeEventListener("keydown", downloadShortcut)
  }, [mode, page.title, zh])

  useEffect(() => {
    if (path !== "/" && path !== "/zh-cn") return
    const main = frame.current?.querySelector("main")
    if (main) return revealHomeContent(main)
  }, [path])

  useEffect(() => {
    if (!copied && !failedCopy) return
    const timer = window.setTimeout(() => { setCopied(undefined); setFailedCopy(false) }, 2200)
    return () => window.clearTimeout(timer)
  }, [copied, failedCopy])

  async function copy(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(key)
      setFailedCopy(false)
    } catch {
      setFailedCopy(true)
    }
  }

  let firstVersion = true
  function renderCopyButton(node: Element, options: MarkupOptions) {
    const codeButton = hasClass(node, "deck-subpage-copy")
    if (node.name !== "button" || (!node.attribs.title?.startsWith("brew ") && !codeButton)) return
    const value = node.attribs.title || brew
    const productBar = node.parent instanceof Element && hasClass(node.parent, "deck-site-product-actions")
    const key = codeButton ? "code" : productBar ? "hero" : "closing"
    return <Button {...attributesToProps(node.attribs, "button")} variant="ghost" data-deck-button="source" type="button"
      aria-live="polite" onClick={() => { void copy(key, value) }}>
      {copied === key ? (zh ? "已复制" : "Copied") : renderChildren(node, options)}
    </Button>
  }

  function renderPage() {
    return renderMarkup(page.main, rewrite, (node, options) => {
      if (node.name === "canvas" && hasClass(node, "deck-section-heading-tint")) {
        const props = attributesToProps(node.attribs, "canvas")
        return <DeckPixelBlast className={node.attribs.class} style={props.style}
          cover={node.parent instanceof Element && hasClass(node.parent, "deck-newsroom-cover")} />
      }
      if (hasClass(node, "deck-clipboard-viewport")) {
        return <DeckClipboard html={node} rewrite={rewrite} />
      }
      if (hasClass(node, "deck-walkthrough-story") || hasClass(node, "deck-terminal-story")) {
        return <DeckStory html={node} rewrite={rewrite} />
      }
      if (node.name === "button" && node.attribs["data-download"]) {
        return <a href={rewrite(node.attribs["data-download"])} className={node.attribs.class} data-deck-download="">
          {renderChildren(node, options)}
        </a>
      }
      const copyButton = renderCopyButton(node, options)
      if (copyButton) return copyButton
      if (hasClass(node, "deck-plugins-search")) {
        return renderElement(node, options, {
          value: pluginQuery, defaultValue: undefined,
          onChange: (event: React.ChangeEvent<HTMLInputElement>) => setPluginQuery(event.currentTarget.value),
        })
      }
      if (hasClass(node, "deck-plugins-card") && pluginQuery.trim()) {
        if (!(nodeText(node) + " " + node.attribs.href).toLowerCase().includes(pluginQuery.trim().toLowerCase())) return <span hidden />
      }
      if (hasClass(node, "deck-newsroom-tab")) {
        const label = nodeText(node).trim()
        const all = label === "All" || label === "全部"
        return renderElement(node, options, {
          "aria-pressed": newsCategory ? newsCategory === label : all,
          onClick: () => setNewsCategory(all ? undefined : label),
        })
      }
      if (newsCategory && node.name === "a" && hasClass(node, "deck-newsroom-row")) {
        if (!nodeText(node).includes(newsCategory)) return <span hidden />
      }
      if (node.name === "a" && node.attribs["data-spy"]) {
        const id = node.attribs["data-spy"]
        const current = activeVersion === id || (activeVersion === undefined && firstVersion)
        firstVersion = false
        return renderElement(node, options, {
          href: rewrite(node.attribs.href), "aria-current": current ? "location" : undefined,
          "data-current": current ? "true" : undefined,
          onClick: () => setActiveVersion(id),
        })
      }
      if (node.name === "form") {
        return renderElement(node, options, {
          onSubmit: (event: FormEvent<HTMLFormElement>) => {
            event.preventDefault()
            setOfficialForm(true)
          },
        })
      }
      if (hasClass(node, "deck-feedback-toggle")) {
        return renderElement(node, options, {
          "aria-expanded": deviceOpen,
          onClick: () => setDeviceOpen(value => !value),
        }, deviceOpen ? nodeText(node) : zh ? "展开设备信息" : "Show device information")
      }
      if (!deviceOpen && hasClass(node, "deck-feedback-device-fields")) return <span hidden />
    })
  }

  return <div ref={frame} className="deck-frame deck-template" lang={zh ? "zh-CN" : "en"}>
    {renderMarkup(chrome.rulers, rewrite)}
    <DeckHeader html={chrome.header} path={path} locale={page.locale} rewrite={rewrite} />
    {renderPage()}
    {renderMarkup(page.end, rewrite)}
    {renderMarkup(chrome.footer, rewrite, node => {
      if ("data-deck-footer-wordmark" in node.attribs) {
        return <TechText text="ZedLike" className="deck-footer-wordmark" fontSize={260} fontWeight={400}
          accentColor="#2f8cff" guides />
      }
    })}
    {failedCopy && <span className="deck-status" role="status">{zh ? "无法访问剪贴板，请手动复制命令。" : "Clipboard unavailable. Copy the command manually."}</span>}
    <Dialog open={officialForm} onOpenChange={setOfficialForm}>
      <DialogContent className="deck-preview-dialog">
        <DialogTitle>{zh ? "ZedLike 表单预览" : "ZedLike form preview"}</DialogTitle>
        <DialogDescription>{zh ? "这是表单示例。" : "This is a sample form."}</DialogDescription>
        <a href={landingPage} className="deck-site-button deck-site-primary">
          {zh ? "返回首页" : "Back to homepage"}
        </a>
      </DialogContent>
    </Dialog>
  </div>
}
