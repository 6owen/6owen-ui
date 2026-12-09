"use client"

import { Element } from "html-react-parser"
import { useState, type KeyboardEvent } from "react"
import { hasClass, renderElement, renderMarkup, type MarkupElement } from "./markup"

export function DeckStory({ html, rewrite }: {
  html: MarkupElement
  rewrite: (href: string) => string
}) {
  const [active, setActive] = useState(0)
  let index = 0

  return renderMarkup(html, rewrite, (node, options) => {
    if (hasClass(node, "deck-walkthrough-chapter-row")) {
      const style = String(node.attribs.style ?? "").replace(/^--n:/, "")
      return renderElement(node, options, { style: { "--n": style, "--i": active } })
    }
    if (node.name === "p" && node.parent instanceof Element && hasClass(node.parent, "deck-walkthrough-chapter-now")) {
      const descriptions = node.parent.children.filter(child => child instanceof Element)
      return renderElement(node, options, { "data-on": descriptions[active] === node ? "true" : "false" })
    }
    if (node.name === "button" && node.attribs.role === "tab" && !node.attribs["data-filter"]) {
      const position = index++
      return renderElement(node, options, {
        className: position === active ? "deck-walkthrough-chapter-active" : undefined,
        "aria-selected": position === active,
        tabIndex: position === active ? 0 : -1,
        onClick: () => setActive(position),
        onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => {
          const tabs = Array.from(event.currentTarget.closest('[role="tablist"]')?.querySelectorAll("button") ?? [])
          const last = tabs.length - 1
          const next = {
            ArrowLeft: position === 0 ? last : position - 1,
            ArrowRight: position === last ? 0 : position + 1,
            Home: 0, End: last,
          }[event.key]
          if (next === undefined) return
          event.preventDefault()
          setActive(next)
          tabs[next]?.focus()
        },
      })
    }
  })
}
