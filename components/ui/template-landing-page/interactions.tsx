"use client"

import { useEffect, useState } from "react"
import { CrommaBubbles } from "./bubbles"
import copy from "./copy.json"
import art from "./art.json"

type Scene = keyof typeof copy.apps
type Line = { text: string; own: boolean; card?: string }
type Loop = {
  node: HTMLElement
  track: HTMLElement
  incoming: HTMLElement
  outgoing: HTMLElement
  lines: Line[]
  count: number
  paused: boolean
  visible: boolean
  originalRows: Node[]
  pauseButton: HTMLButtonElement | null
  originalPauseMarkup: string | undefined
  timer?: ReturnType<typeof setTimeout>
}
const makerLines = (scene: Scene): Line[] => [
  { text: copy.apps[scene].ask, own: true },
  { text: copy.network.maker.reply, own: false },
  { text: "", own: false, card: copy.apps[scene].name },
  ...copy.apps[scene].conversation.map((text, index) => ({
    text,
    own: index % 2 === 0,
  })),
  { text: copy.network.maker.edit, own: true },
  { text: copy.network.maker.revised, own: false },
  { text: "", own: false, card: copy.apps[scene].name },
]

export function CrommaInteractions() {
  const [notice, setNotice] = useState(false)
  useEffect(() => {
    const root = document.getElementById("template-main")
    if (!root) return
    let disposed = false
    let noticeTimer: ReturnType<typeof setTimeout> | undefined
    const showNotice = () => {
      setNotice(true)
      clearTimeout(noticeTimer)
      noticeTimer = setTimeout(() => setNotice(false), 3000)
    }
    document.addEventListener("cromma:notice", showNotice)
    const input = root.querySelector<HTMLTextAreaElement>("#cromma-username")
    const send = root.querySelector<HTMLButtonElement>("[data-cromma-send]")
    const syncInput = () => {
      if (!input || !send) return
      input.style.height = "auto"
      input.style.height = `${Math.min(input.scrollHeight, 260)}px`
      const empty = !input.value.trim()
      send.disabled = empty
      send.setAttribute("aria-disabled", String(empty))
      send.classList.toggle("cursor-not-allowed", empty)
      send.classList.toggle("cursor-pointer", !empty)
      send.classList.toggle("opacity-60", empty)
    }
    const submit = () => {
      if (input?.value.trim()) showNotice()
    }
    const onInputKey = (event: KeyboardEvent) => {
      if (
        event.key === "Enter" &&
        !event.shiftKey &&
        !event.isComposing &&
        event.keyCode !== 229
      ) {
        event.preventDefault()
        submit()
      }
    }
    input?.addEventListener("input", syncInput)
    input?.addEventListener("change", syncInput)
    input?.addEventListener("keydown", onInputKey)
    send?.addEventListener("click", submit)
    syncInput()

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const loops: Loop[] = Array.from(
      root.querySelectorAll<HTMLElement>(".conversation-loop")
    ).flatMap((node): Loop[] => {
      const track = node.querySelector<HTMLElement>(".conversation-loop-track")
      if (!track) return []
      const rows = Array.from(
        track.querySelectorAll<HTMLElement>(".conversation-loop-line")
      ).filter((row) => row.querySelector(".cromma-bubble-body"))
      const outgoingRow = rows.find((row) =>
        row.classList.contains("conversation-loop-line--own")
      )
      const incomingRow = rows.find(
        (row) => !row.classList.contains("conversation-loop-line--own")
      )
      if (!outgoingRow || !incomingRow) return []
      const outgoing = outgoingRow.cloneNode(true) as HTMLElement
      const incoming = incomingRow.cloneNode(true) as HTMLElement
      const kind = node.dataset.conversation
      const lines =
        kind === "human"
          ? copy.network.humanChat.map((line) => ({
              text: line.text,
              own: line.from === "me",
            }))
          : kind === "agent"
            ? copy.chat.map((line) => ({
                text: line.text,
                own: line.from === "me",
              }))
            : kind === "maker"
              ? makerLines("florist")
              : []
      if (!lines.length) return []
      const originalRows = Array.from(track.children, (row) => {
        const clone = row.cloneNode(true) as HTMLElement
        clone
          .querySelectorAll("[data-bubble-surface]")
          .forEach((host) => host.remove())
        return clone
      })
      const pauseButton = node.querySelector<HTMLButtonElement>(
        ".conversation-loop-heading button[aria-pressed]"
      )
      return [
        {
          node,
          track,
          incoming,
          outgoing,
          lines,
          count: 2,
          paused: false,
          visible: false,
          originalRows,
          pauseButton,
          originalPauseMarkup: pauseButton?.innerHTML,
        },
      ]
    })
    const schedule = (loop: Loop) => {
      clearTimeout(loop.timer)
      if (
        disposed ||
        !loop.node.isConnected ||
        !loop.lines.length ||
        reduced.matches ||
        loop.paused ||
        !loop.visible ||
        document.hidden
      )
        return
      const delay = Math.min(
        1500,
        650 + loop.lines[(loop.count - 1) % loop.lines.length].text.length * 5
      )
      loop.timer = setTimeout(() => {
        if (
          disposed ||
          !loop.node.isConnected ||
          document.hidden ||
          reduced.matches
        )
          return
        append(loop, loop.lines[loop.count++ % loop.lines.length], true)
        schedule(loop)
      }, delay)
    }
    const append = (loop: Loop, line: Line, animate = false) => {
      const row = (line.own ? loop.outgoing : loop.incoming).cloneNode(
        true
      ) as HTMLElement
      row
        .querySelectorAll("[data-bubble-surface]")
        .forEach((node) => node.remove())
      if (line.card) {
        const inset = document.createElement("div")
        inset.style.paddingTop = "14px"
        const card = document.createElement("div")
        card.className =
          "relative flex min-h-0 flex-col overflow-hidden text-foreground rounded-panel border-(length:--panel-border) border-border bg-background [--edge-tone:var(--background)] network-generated-app"
        // Only the bundled SVG artwork is markup; editable copy is always text.
        card.innerHTML = `${art.app}<div><strong></strong><p></p></div>${art.open}`
        card.querySelector("strong")!.textContent = line.card
        card.querySelector("p")!.textContent = copy.network.example
        inset.append(card)
        row.replaceChildren(inset)
      } else {
        row.querySelector(".cromma-bubble-body")!.textContent = line.text
      }
      loop.track.append(row)
      while (loop.track.children.length > 6)
        loop.track.firstElementChild?.remove()
      if (animate && !reduced.matches)
        row.animate(
          [
            { opacity: 0, transform: "translateY(12px) scale(.98)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 140, easing: "cubic-bezier(.38,.7,.125,1)" }
        )
      document.dispatchEvent(new Event("cromma:messages"))
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const loop = loops.find((loop) => loop.node === entry.target)
        if (loop) {
          loop.visible = entry.isIntersecting
          schedule(loop)
        }
      })
    })
    loops.forEach((loop) => observer.observe(loop.node))
    const resume = () => loops.forEach(schedule)
    document.addEventListener("visibilitychange", resume)
    reduced.addEventListener("change", resume)

    // Original segmented controls need their measured active thumb after hydration.
    const tablists = Array.from(
      root.querySelectorAll<HTMLElement>('[role="tablist"]')
    )
    const originalTabs = tablists.map((list) => ({
      list,
      children: Array.from(list.childNodes, (node) => node.cloneNode(true)),
    }))
    const syncTabs = () =>
      tablists.forEach((list) => {
        const active = list.querySelector<HTMLElement>('[aria-selected="true"]')
        if (!active) return
        let thumb = list.querySelector<HTMLElement>("[data-cromma-thumb]")
        if (!thumb) {
          thumb = document.createElement("span")
          thumb.dataset.crommaThumb = ""
          thumb.className =
            "cromma-pill cromma-pill--ring pointer-events-none absolute rounded-full transition-[left,width] duration-(--motion-base)"
          thumb.setAttribute("aria-hidden", "true")
          list.prepend(thumb)
        }
        const bar = list.getAttribute("aria-orientation") === "horizontal"
        const inset = bar ? 3 : 0
        thumb.style.top = `${inset}px`
        thumb.style.bottom = `${inset}px`
        thumb.style.left = `${active.offsetLeft + inset}px`
        thumb.style.width = `${Math.max(0, active.offsetWidth - inset * 2)}px`
      })
    const tabObserver = new ResizeObserver(syncTabs)
    tablists.forEach((list) => tabObserver.observe(list))
    syncTabs()
    let scene: Scene = "florist"
    const maker = loops.find(
      (loop) => !!loop.node.closest(".network-maker-section")
    )
    const revisionButton = root.querySelector<HTMLButtonElement>(
      ".network-maker-controls > button[aria-pressed]"
    )
    const resetMaker = (revision = false) => {
      if (!maker) return
      maker.lines = makerLines(scene)
      if (revision)
        maker.lines = [...maker.lines.slice(3), ...maker.lines.slice(0, 3)]
      maker.track.replaceChildren()
      maker.count = 2
      revisionButton?.setAttribute("aria-pressed", String(revision))
      maker.lines.slice(0, 2).forEach((line) => append(maker, line))
      schedule(maker)
    }
    const selectTab = (button: HTMLButtonElement) => {
      const value = button.dataset.value
      if (!value || !Object.hasOwn(copy.apps, value)) return
      scene = value as Scene
      button
        .closest('[role="tablist"]')
        ?.querySelectorAll<HTMLElement>('[role="tab"]')
        .forEach((tab, index, tabs) => {
          const active = tab === button
          tab.setAttribute("aria-selected", String(active))
          tab.tabIndex = active ? 0 : -1
          tab.classList.toggle("text-primary", active)
          tab.classList.toggle("text-muted-foreground", !active)
          tab.classList.toggle("hover:text-foreground", !active)
          const divider = tab.querySelector(':scope > span[aria-hidden="true"]')
          const showDivider = index > 0 && !active && tabs[index - 1] !== button
          if (!showDivider) divider?.remove()
          else if (!divider) {
            const separator = document.createElement("span")
            separator.setAttribute("aria-hidden", "true")
            separator.className =
              "absolute top-1/2 left-0 h-3 w-px -translate-y-1/2 bg-[color-mix(in_srgb,var(--muted-foreground)_40%,transparent)]"
            tab.prepend(separator)
          }
        })
      syncTabs()
      resetMaker()
    }
    const onClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const button = target.closest<HTMLButtonElement>("button")
      if (!button || button.closest("[inert]")) return
      if (button.hasAttribute("data-cromma-notice")) showNotice()
      const loop = loops.find((loop) => loop.node.contains(button))
      if (loop && button === loop.pauseButton) {
        loop.paused = !loop.paused
        button.setAttribute("aria-pressed", String(loop.paused))
        button.setAttribute(
          "aria-label",
          loop.paused ? copy.network.play : copy.network.pause
        )
        const svg = button.querySelector("svg")
        if (svg)
          svg.innerHTML = loop.paused
            ? '<path d="m8 5 11 7-11 7Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />'
            : '<path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="2" stroke-linecap="round" />'
        schedule(loop)
      }
      if (button.closest(".network-maker-controls")) {
        if (button.matches('[role="tab"]')) selectTab(button)
        else if (button === revisionButton) {
          const revision = button.getAttribute("aria-pressed") !== "true"
          button.setAttribute("aria-pressed", String(revision))
          resetMaker(revision)
        }
      }
    }
    const onTabKey = (event: KeyboardEvent) => {
      const target = event.target
      if (!(target instanceof HTMLButtonElement)) return
      if (
        !target.matches('.network-maker-controls [role="tab"]') ||
        !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)
      )
        return
      const tabs = Array.from(
        target.parentElement!.querySelectorAll<HTMLButtonElement>(
          '[role="tab"]'
        )
      )
      const index = tabs.indexOf(target as HTMLButtonElement)
      if (index < 0 || !tabs.length) return
      const next =
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? tabs.length - 1
            : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) %
              tabs.length
      event.preventDefault()
      selectTab(tabs[next])
      tabs[next].focus()
    }
    root.addEventListener("click", onClick)
    root.addEventListener("keydown", onTabKey)
    document.dispatchEvent(new Event("cromma:messages"))
    return () => {
      disposed = true
      clearTimeout(noticeTimer)
      loops.forEach((loop) => clearTimeout(loop.timer))
      observer.disconnect()
      tabObserver.disconnect()
      document.removeEventListener("cromma:notice", showNotice)
      root.removeEventListener("click", onClick)
      root.removeEventListener("keydown", onTabKey)
      document.removeEventListener("visibilitychange", resume)
      reduced.removeEventListener("change", resume)
      input?.removeEventListener("input", syncInput)
      input?.removeEventListener("change", syncInput)
      input?.removeEventListener("keydown", onInputKey)
      send?.removeEventListener("click", submit)
      loops.forEach((loop) => {
        loop.track.replaceChildren(...loop.originalRows)
        if (loop.pauseButton) {
          loop.pauseButton.innerHTML = loop.originalPauseMarkup ?? ""
          loop.pauseButton.setAttribute("aria-pressed", "false")
          loop.pauseButton.setAttribute("aria-label", copy.network.pause)
        }
      })
      originalTabs.forEach(({ list, children }) =>
        list.replaceChildren(...children)
      )
      revisionButton?.setAttribute("aria-pressed", "false")
      document.dispatchEvent(new Event("cromma:messages"))
    }
  }, [])
  return (
    <>
      <CrommaBubbles />
      <div
        role="status"
        aria-live="polite"
        className="cromma-notice"
        hidden={!notice}
      >
        {copy.nav.comingSoon}
      </div>
    </>
  )
}
