"use client"

import { useEffect, useRef, useState } from "react"
import { hasClass, renderElement, renderMarkup, type MarkupElement } from "./markup"

const desktop = { width: 1200, height: 660 }
const mobile = { width: 520, height: 590 }

export function DeckClipboard({ html, rewrite }: {
  html: MarkupElement
  rewrite: (href: string) => string
}) {
  const viewport = useRef<HTMLDivElement>(null)
  const [layout, setLayout] = useState({ ...desktop, scale: 1, offset: 0, compact: false })

  useEffect(() => {
    const frame = viewport.current
    if (!frame) return

    const measure = () => {
      const rect = frame.getBoundingClientRect()
      const compact = window.matchMedia("(max-width: 640px)").matches
      const dimensions = compact ? mobile : desktop
      const available = Math.max(400, window.innerHeight - rect.top - window.scrollY - 16)
      const widthScale = rect.width / dimensions.width
      const scale = compact ? widthScale : Math.min(widthScale, available / dimensions.height)
      const offset = (rect.width - dimensions.width * scale) / 2
      setLayout(previous => previous.compact === compact && previous.scale === scale && previous.offset === offset
        ? previous : { ...dimensions, scale, offset, compact })
    }

    const observer = new ResizeObserver(measure)
    observer.observe(frame)
    window.addEventListener("resize", measure)
    measure()
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [])

  return renderMarkup(html, rewrite, (node, options) => {
    if (node === html) {
      return renderElement(node, options, {
        ref: viewport,
        className: "deck-clipboard-viewport",
        style: { height: layout.height * layout.scale },
      })
    }
    if (hasClass(node, "deck-clipboard-scene")) {
      return renderElement(node, options, {
        className: layout.compact ? "deck-clipboard-scene deck-clipboard-compact" : "deck-clipboard-scene",
        style: {
          width: layout.width,
          height: layout.height,
          transform: `translateX(${layout.offset}px) scale(${layout.scale})`,
        },
      })
    }
  })
}
