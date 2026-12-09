"use client"

import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { attributesToProps } from "html-react-parser"
import { Button } from "./ui/button"
import { renderChildren, renderElement, renderMarkup, hasClass } from "./markup"

interface HeaderProps {
  html: string
  path: string
  locale: "zh" | "en"
  rewrite: (href: string) => string
}

export function DeckHeader({ html, path, locale, rewrite }: HeaderProps) {
  const [menu, setMenu] = useState<string | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({})
  const home = locale === "zh" ? "/zh-cn" : "/"
  const isMobile = () => window.matchMedia("(max-width: 1040px)").matches

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setMenu(null)
        setSheetOpen(false)
      }
    }
    document.addEventListener("pointerdown", closeOutside)
    return () => document.removeEventListener("pointerdown", closeOutside)
  }, [])

  function onEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Escape") return
    const trigger = menu ?? (sheetOpen ? "site-nav" : null)
    if (!trigger) return
    event.preventDefault()
    setMenu(null)
    setSheetOpen(false)
    buttons.current[trigger]?.focus()
  }

  return renderMarkup(html, rewrite, (node, options) => {
    const target = node.attribs["aria-controls"]
    if (node.name === "header") {
      return renderElement(node, options, {
        ref: header,
        onKeyDown: onEscape,
        "data-sheet-open": sheetOpen ? "" : undefined,
      })
    }
    if (node.name === "button" && target) {
      const mobile = target === "site-nav"
      return <Button {...attributesToProps(node.attribs, "button")} variant="ghost" type="button"
        data-deck-button="source"
        ref={button => { buttons.current[target] = button }}
        aria-expanded={mobile ? sheetOpen : menu === target}
        onClick={() => {
          if (mobile) setSheetOpen(open => !open)
          else setMenu(value => value === target ? null : target)
        }}>
        {renderChildren(node, options)}
      </Button>
    }
    if (hasClass(node, "deck-site-menu")) {
      const trigger = node.children.find(child => child.type === "tag" && child.name === "button")
      const id = trigger?.type === "tag" ? trigger.attribs["aria-controls"] : undefined
      return renderElement(node, options, {
        "data-open": id && menu === id ? "" : undefined,
        onPointerEnter: (event: PointerEvent) => {
          if (id && event.pointerType === "mouse" && !isMobile()) setMenu(id)
        },
        onPointerLeave: (event: PointerEvent) => {
          if (event.pointerType === "mouse" && !isMobile()) setMenu(value => value === id ? null : value)
        },
      })
    }
    if (node.name === "a" && node.attribs.href) {
      const href = node.attribs.href
      const destination = href.startsWith("#") && path !== home ? home + href : href
      return renderElement(node, options, {
        href: rewrite(destination),
        "aria-current": href === path && path !== home ? "page" : node.attribs["aria-current"],
        onClick: () => { setMenu(null); setSheetOpen(false) },
      })
    }
  })
}
