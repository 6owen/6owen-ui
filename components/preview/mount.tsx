import type { ComponentType } from "react"
import { createRoot } from "react-dom/client"
import { PreviewSelectPortalContext } from "./preview-select-context"
import selectStyles from "../ui/select.css"

export type PreviewEntry = { Preview: ComponentType<{ compact?: boolean }>; css: string }
type PreviewSource = PreviewEntry | (() => Promise<PreviewEntry>)
type MountedPreview = { syncTheme(): void; destroy(): void }

/** Load only the active detail preview or visible homepage cards. */
export function mountPreviews(entries: Record<string, PreviewSource>) {
  const hosts = [...document.querySelectorAll<HTMLElement>("[data-component-preview]")]
  const detail = document.getElementById("detail-stage")
  const mounted = new Map<HTMLElement, MountedPreview>()
  const pending = new Map<HTMLElement, object>()
  const visible = new Set<HTMLElement>()
  const loaded = new Map<string, Promise<PreviewEntry>>()
  let disposed = false, scheduled = 0

  function wanted(host: HTMLElement) {
    if (!host.isConnected || host.closest("[hidden]")) return false
    return detail ? detail.contains(host) && !detail.closest(".is-doc") : visible.has(host)
  }
  function status(host: HTMLElement, state: "loading" | "error") {
    host.dataset.previewState = state
    host.setAttribute("aria-busy", String(state === "loading"))
    const message = document.createElement("div")
    message.setAttribute("role", "status")
    message.style.cssText = "padding:32px;text-align:center;font:13px/1.5 system-ui;color:inherit;opacity:.65"
    message.textContent = state === "loading" ? "Loading preview…" : "Preview could not load. Reload to retry."
    ;(host.shadowRoot ?? host).replaceChildren(message)
  }
  function load(id: string) {
    if (!loaded.has(id)) {
      const entry = entries[id]
      const promise = Promise.resolve().then(() => typeof entry === "function" ? entry() : entry)
      loaded.set(id, promise)
      void promise.catch(() => loaded.delete(id))
    }
    return loaded.get(id)!
  }
  function sync() {
    scheduled = 0
    if (disposed) return
    for (const host of hosts) {
      if (!wanted(host)) {
        pending.delete(host)
        const current = mounted.get(host)
        if (current) { current.destroy(); mounted.delete(host); delete host.dataset.previewState }
        continue
      }
      const id = host.dataset.componentPreview || ""
      if (!entries[id] || mounted.has(host) || pending.has(host)) continue
      const token = {}
      pending.set(host, token)
      status(host, "loading")
      void load(id).then(entry => {
        if (disposed || pending.get(host) !== token || !wanted(host)) return
        pending.delete(host)
        const current = mountPreview(host, entry)
        mounted.set(host, current)
        host.dataset.previewState = "ready"
        host.setAttribute("aria-busy", "false")
      }).catch(() => {
        if (!disposed && pending.get(host) === token && wanted(host)) {
          // Leave the token in place so unrelated DOM changes cannot create a retry loop.
          status(host, "error")
        }
      })
    }
  }
  function schedule() { if (!disposed && !scheduled) scheduled = requestAnimationFrame(sync) }
  const intersection = !detail && typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(records => {
    for (const record of records) {
      const host = record.target as HTMLElement
      if (record.isIntersecting) visible.add(host)
      else visible.delete(host)
    }
    schedule()
  }, { rootMargin: "120px" }) : null
  if (intersection) hosts.forEach(host => intersection.observe(host))
  else if (!detail) hosts.forEach(host => visible.add(host))

  // Detail navigation moves cards between the active stage and its hidden store.
  const layout = new MutationObserver(schedule)
  layout.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "class", "style"] })
  const theme = new MutationObserver(() => mounted.forEach(preview => preview.syncTheme()))
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })
  function cleanup() {
    if (disposed) return
    disposed = true
    cancelAnimationFrame(scheduled)
    layout.disconnect(); theme.disconnect(); intersection?.disconnect()
    mounted.forEach(preview => preview.destroy())
    mounted.clear(); pending.clear(); loaded.clear()
    window.removeEventListener("pagehide", pagehide)
  }
  function pagehide(event: PageTransitionEvent) { if (!event.persisted) cleanup() }
  window.addEventListener("pagehide", pagehide)
  sync()
  return cleanup
}

function mountPreview(host: HTMLElement, entry: PreviewEntry): MountedPreview {
  const id = host.dataset.componentPreview || ""
  const fontId = `component-fonts-${id}`
  if (!document.getElementById(fontId)) {
    const faces = entry.css.match(/@font-face\s*\{[^}]+\}/g)
    if (faces?.length) { const fonts = document.createElement("style"); fonts.id = fontId; fonts.textContent = faces.join("\n"); document.head.append(fonts) }
  }
  if (["tonal-workspace-template", "scroll-fade-header"].includes(id) && !document.getElementById("tonal-scroll-properties")) {
    const properties = entry.css.match(/@property\s+--scroll-fade[\s\S]*?\}/g)
    if (properties) { const registration = document.createElement("style"); registration.id = "tonal-scroll-properties"; registration.textContent = properties.join("\n"); document.head.append(registration) }
  }
  host.replaceChildren()
  const shadow = host.shadowRoot ?? host.attachShadow({ mode: "open" })
  shadow.replaceChildren()
  const stopControlClick = (event: Event) => {
    if (event.composedPath().some(node => node instanceof Element && node.matches('button, input, textarea, select, label, a, .postly-shelf, [role="option"], [role="listbox"]'))) event.stopPropagation()
  }
  shadow.addEventListener("click", stopControlClick)
  const style = document.createElement("style")
  const initialValues = [...entry.css.matchAll(/@property\s+(--[\w-]+)\s*\{([^}]+)\}/g)].flatMap(([, name, body]) => {
    const initial = body.match(/initial-value:([^;}]+)/)
    if (!initial) return []
    const value = initial[1] === "0" && body.includes('syntax:"<length>"') ? "0px" : initial[1]
    return [`${name}:${value}`]
  }).join(";")
  style.textContent = entry.css + `@layer properties{*,::before,::after{${initialValues}}}` + demoCSS + selectStyles
  const mount = document.createElement("div")
  shadow.append(style, mount)
  const portalHost = document.createElement("div")
  portalHost.dataset.previewPortal = id
  portalHost.style.display = "contents"
  document.body.append(portalHost)
  const portalShadow = portalHost.attachShadow({ mode: "open" })
  portalShadow.addEventListener("click", stopControlClick)
  const portalStyle = document.createElement("style")
  const overlayCSS = ["tonal-workspace-template", "zoom-gallery"].includes(id) ? entry.css.replace(/@font-face\s*\{[^}]+\}/g, "") + `@layer properties{*,::before,::after{${initialValues}}}` : ""
  portalStyle.textContent = ':host{font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}*,::before,::after{box-sizing:border-box}' + selectStyles + overlayCSS
  const portalContainer = document.createElement("div")
  portalShadow.append(portalStyle, portalContainer)
  const syncTheme = () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark"
    mount.classList.toggle("dark", dark); portalContainer.classList.toggle("dark", dark)
  }
  syncTheme()
  const root = createRoot(mount)
  root.render(<PreviewSelectPortalContext.Provider value={portalContainer}><entry.Preview compact={host.hasAttribute("data-compact")} /></PreviewSelectPortalContext.Provider>)
  return { syncTheme, destroy() {
    root.unmount()
    shadow.removeEventListener("click", stopControlClick)
    portalShadow.removeEventListener("click", stopControlClick)
    portalHost.remove()
    shadow.replaceChildren()
  } }
}

const demoCSS = `:host{display:block;width:100%;color:inherit;font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.demo{padding:28px;width:100%;box-sizing:border-box}.controls{display:flex;flex-wrap:wrap;gap:20px;align-items:center;margin-bottom:32px;color:inherit}.controls label{display:flex;align-items:center;gap:8px}.controls input{appearance:auto}.variants{display:grid;grid-template-columns:repeat(4,minmax(110px,1fr));gap:28px 12px;align-items:start}.sample{display:flex;min-height:66px;align-items:center;justify-content:space-between;flex-direction:column;gap:12px}.sample code,.tag-example>span{font-size:11px;opacity:.55}.tag-example{display:flex;align-items:center;justify-content:center;gap:14px;border-top:1px solid #8883;margin-top:28px;padding-top:24px}@media(max-width:540px){.demo{padding:20px 10px}.variants{grid-template-columns:repeat(3,minmax(0,1fr));gap:24px 4px}.tag-example{flex-direction:column}} .compact .controls,.compact .tag-example,.compact .sample:nth-child(n+4){display:none}.compact .variants{grid-template-columns:1fr;gap:20px}.compact .sample{min-height:0;gap:6px}`
