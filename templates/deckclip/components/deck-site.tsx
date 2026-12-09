"use client"

import { useEffect, useMemo, useState, type FormEvent } from "react"
import { attributesToProps, Element } from "html-react-parser"
import type { DeckPageData } from "./deck-content"
import { DeckHeader } from "./deck-header"
import { DeckClipboard } from "./deck-clipboard"
import { DeckStory } from "./deck-story"
import { hasClass, nodeText, renderChildren, renderElement, renderMarkup, type MarkupOptions } from "./markup"
import { Button } from "./ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog"

const origin = "https://deckclip.app"
const brew = "brew install --cask yuzeguitarist/deck/deckclip"

export function DeckSite({ path, page, chrome, paths, scenes, download, mode = "site" }: DeckPageData) {
  const zh = page.locale === "zh"
  const home = zh ? "/zh-cn" : "/"
  const downloadPath = (zh ? "/zh-cn" : "") + "/download"
  const isHome = path === home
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
      if (url.origin !== origin) return href
      const route = url.pathname.replace(/\/+$/, "") || "/"
      if (route === downloadPath && path === downloadPath && url.searchParams.has("start")) return download
      if (!knownPaths.has(route)) return url.href
      if (mode === "gallery") return "?page=" + encodeURIComponent(route) + url.hash
      return (route === "/" ? "/" : route + "/") + url.search + url.hash
    } catch {
      return href
    }
  }

  useEffect(() => {
    document.documentElement.lang = zh ? "zh-CN" : "en"
    document.title = page.title
    if (window.location.hash) {
      try { document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView() } catch { /* invalid fragment */ }
    }
    function downloadShortcut(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "d" || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return
      if (event.target instanceof HTMLElement && event.target.closest("input,textarea,select,[contenteditable=true],button,[role=dialog]")) return
      const link = document.querySelector<HTMLAnchorElement>("header.VmvQ8G_nav a.VmvQ8G_primary")
      if (link) window.location.assign(link.href)
    }
    document.addEventListener("keydown", downloadShortcut)
    return () => document.removeEventListener("keydown", downloadShortcut)
  }, [page.title, zh])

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
  function renderCopyButton(node: Element, options: MarkupOptions, location = "closing") {
    const codeButton = hasClass(node, "Wc8nAG_copy")
    if (node.name !== "button" || (!node.attribs.title?.startsWith("brew ") && !codeButton)) return
    const value = node.attribs.title || brew
    const key = codeButton ? "code" : location
    return <Button {...attributesToProps(node.attribs, "button")} variant="ghost" data-deck-button="source" type="button"
      aria-live="polite" onClick={() => { void copy(key, value) }}>
      {copied === key ? (zh ? "已复制" : "Copied") : renderChildren(node, options)}
    </Button>
  }

  function renderPage() {
    return renderMarkup(page.main, rewrite, (node, options) => {
      if (isHome && node.name === "section" && node.parent instanceof Element && node.parent.name === "main"
        && node.parent.children.find(child => child instanceof Element) === node) {
        return <DeckClipboard html={node} compactNote={scenes["notes-mobile"]?.[0]} zh={zh} rewrite={rewrite}
          renderAction={(item, parser) => renderCopyButton(item, parser, "hero")} />
      }
      if (isHome && node.parent instanceof Element && (hasClass(node, "R96mYa_story") || hasClass(node, "TSJ0ka_story"))) {
        return <DeckStory html={node} stages={scenes[node.parent.attribs.id] ?? []} rewrite={rewrite} />
      }
      if (node.name === "button" && node.attribs["data-download"]) {
        return <a href={node.attribs["data-download"]} className={node.attribs.class} data-deck-download="">
          {renderChildren(node, options)}
        </a>
      }
      const copyButton = renderCopyButton(node, options)
      if (copyButton) return copyButton
      if (hasClass(node, "AtrvOG_search")) {
        return renderElement(node, options, {
          value: pluginQuery, defaultValue: undefined,
          onChange: (event: React.ChangeEvent<HTMLInputElement>) => setPluginQuery(event.currentTarget.value),
        })
      }
      if (hasClass(node, "AtrvOG_card") && pluginQuery.trim()) {
        if (!(nodeText(node) + " " + node.attribs.href).toLowerCase().includes(pluginQuery.trim().toLowerCase())) return <span hidden />
      }
      if (hasClass(node, "ouH3ya_tab")) {
        const label = nodeText(node).trim()
        const all = label === "All" || label === "全部"
        return renderElement(node, options, {
          "aria-pressed": newsCategory ? newsCategory === label : all,
          onClick: () => setNewsCategory(all ? undefined : label),
        })
      }
      if (newsCategory && node.name === "a" && node.attribs.href?.includes("/newsroom/") && hasClass(node, "ouH3ya_row")) {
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
      if (hasClass(node, "wnKoZW_toggle")) {
        return renderElement(node, options, {
          "aria-expanded": deviceOpen,
          onClick: () => setDeviceOpen(value => !value),
        }, deviceOpen ? nodeText(node) : zh ? "展开设备信息" : "Show device information")
      }
      if (!deviceOpen && hasClass(node, "wnKoZW_deviceFields")) return <span hidden />
    })
  }

  return <div className="c-page deck-template" lang={zh ? "zh-CN" : "en"}>
    {renderMarkup(chrome.rulers, rewrite)}
    <DeckHeader html={chrome.header} path={path} locale={page.locale} rewrite={rewrite} />
    {renderPage()}
    {renderMarkup(page.end, rewrite)}
    {renderMarkup(chrome.footer, rewrite)}
    {failedCopy && <span className="deck-status" role="status">{zh ? "无法访问剪贴板，请手动复制命令。" : "Clipboard unavailable. Copy the command manually."}</span>}
    <Dialog open={officialForm} onOpenChange={setOfficialForm}>
      <DialogContent className="deck-preview-dialog">
        <DialogTitle>{zh ? "在 Deck 官网提交" : "Submit on the official Deck website"}</DialogTitle>
        <DialogDescription>{zh ? "请在官网页面填写并提交。" : "Open the official form to send your response."}</DialogDescription>
        <a href={origin + path} className="VmvQ8G_button VmvQ8G_primary">
          {zh ? "打开官网表单" : "Open official form"}
        </a>
      </DialogContent>
    </Dialog>
  </div>
}
