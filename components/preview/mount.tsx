import type { ComponentType } from "react"
import { createRoot } from "react-dom/client"

type PreviewEntry = { Preview: ComponentType<{ compact?: boolean }>; css: string }

export function mountPreviews(entries: Record<string, PreviewEntry>) {
  for (const host of document.querySelectorAll<HTMLElement>("[data-component-preview]")) {
    const entry = entries[host.dataset.componentPreview || ""]
    if (!entry || host.shadowRoot) continue
    // Font faces must be registered in the document to work inside shadow previews.
    const fontId = `component-fonts-${host.dataset.componentPreview}`
    if (!document.getElementById(fontId)) {
      const faces = entry.css.match(/@font-face\s*\{[^}]+\}/g)
      if (faces?.length) {
        const fonts = document.createElement("style")
        fonts.id = fontId
        fonts.textContent = faces.join("\n")
        document.head.append(fonts)
      }
    }
    const shadow = host.attachShadow({ mode: "open" })
    shadow.addEventListener("click", event => {
      if (event.composedPath().some(node => node instanceof Element && node.matches("button, input, select, label, a, .postly-shelf"))) event.stopPropagation()
    })
    const style = document.createElement("style")
    // Shadow trees do not register @property; initialize Tailwind's values locally.
    const initialValues = [...entry.css.matchAll(/@property\s+(--[\w-]+)\s*\{([^}]+)\}/g)].flatMap(([, name, body]) => {
      const initial = body.match(/initial-value:([^;}]+)/)
      if (!initial) return []
      const value = initial[1] === "0" && body.includes('syntax:"<length>"') ? "0px" : initial[1]
      return [`${name}:${value}`]
    }).join(";")
    style.textContent = entry.css + `@layer properties{*,::before,::after{${initialValues}}}` + demoCSS
    const mount = document.createElement("div")
    shadow.append(style, mount)
    const syncTheme = () => mount.classList.toggle("dark", document.documentElement.getAttribute("data-theme") === "dark")
    syncTheme()
    new MutationObserver(syncTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })
    const { Preview } = entry
    createRoot(mount).render(<Preview compact={host.hasAttribute("data-compact")} />)
  }
}

const demoCSS = `:host{display:block;width:100%;color:inherit;font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.demo{padding:28px;width:100%;box-sizing:border-box}.controls{display:flex;flex-wrap:wrap;gap:20px;align-items:center;margin-bottom:32px;color:inherit}.controls label{display:flex;align-items:center;gap:8px}.controls select{border:1px solid #8886;border-radius:6px;padding:4px 24px 4px 8px;background:transparent;color:inherit}.controls input{appearance:auto}.variants{display:grid;grid-template-columns:repeat(4,minmax(110px,1fr));gap:28px 12px;align-items:start}.sample{display:flex;min-height:66px;align-items:center;justify-content:space-between;flex-direction:column;gap:12px}.sample code,.tag-example>span{font-size:11px;opacity:.55}.tag-example{display:flex;align-items:center;justify-content:center;gap:14px;border-top:1px solid #8883;margin-top:28px;padding-top:24px}@media(max-width:540px){.demo{padding:20px 10px}.variants{grid-template-columns:repeat(3,minmax(0,1fr));gap:24px 4px}.tag-example{flex-direction:column}} .compact .controls,.compact .tag-example,.compact .sample:nth-child(n+4){display:none}.compact .variants{grid-template-columns:1fr;gap:20px}.compact .sample{min-height:0;gap:6px}`
