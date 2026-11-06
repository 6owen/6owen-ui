"use client"

import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { CrommaBubbleSurface } from "./bubble-surface"

type Surface = {
  id: number
  host: HTMLElement
  width: number
  height: number
  side: "incoming" | "outgoing"
}

// The original page measures text before rendering its SVG bubble surfaces.
export function CrommaBubbles() {
  const [surfaces, setSurfaces] = useState<Surface[]>([])
  useEffect(() => {
    const root = document.getElementById("template-main")
    if (!root) return
    let disposed = false
    let id = 0
    let frame = 0
    const entries = new Map<HTMLElement, { id: number; host: HTMLElement }>()
    const update = () => {
      if (disposed) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (disposed) return
        const next: Surface[] = []
        for (const [content, entry] of entries) {
          if (!content.isConnected) {
            resize.unobserve(content)
            entry.host.remove()
            entries.delete(content)
            continue
          }
          const line = content.closest(".conversation-loop-line")
          if (content.offsetWidth && content.offsetHeight)
            next.push({
              ...entry,
              width: content.offsetWidth,
              height: content.offsetHeight,
              side: line?.classList.contains("conversation-loop-line--own")
                ? "outgoing"
                : "incoming",
            })
        }
        setSurfaces((previous) =>
          previous.length === next.length &&
          previous.every(
            (old, i) =>
              old.id === next[i].id &&
              old.host === next[i].host &&
              old.side === next[i].side &&
              old.width === next[i].width &&
              old.height === next[i].height
          )
            ? previous
            : next
        )
      })
    }
    const resize = new ResizeObserver(update)
    const refresh = () => {
      if (disposed) return
      root
        .querySelectorAll<HTMLElement>(".conversation-loop .cromma-bubble-body")
        .forEach((body) => {
          const content = body.parentElement?.parentElement
          if (!content?.parentElement || entries.has(content)) return
          const host = document.createElement("span")
          host.dataset.bubbleSurface = ""
          host.style.display = "contents"
          content.parentElement.prepend(host)
          entries.set(content, { id: ++id, host })
          resize.observe(content)
        })
      update()
    }
    refresh()
    document.addEventListener("cromma:messages", refresh)
    return () => {
      disposed = true
      document.removeEventListener("cromma:messages", refresh)
      resize.disconnect()
      cancelAnimationFrame(frame)
      entries.forEach(({ host }) => host.remove())
      entries.clear()
    }
  }, [])
  return surfaces.map(({ id, host, width, height, side }) =>
    createPortal(
      <CrommaBubbleSurface
        side={side}
        form={{ kind: "capsule", tail: true }}
        width={width}
        height={height}
      />,
      host,
      String(id)
    )
  )
}
