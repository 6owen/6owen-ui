import { gray, grayDark, blue, blueDark, jade, jadeDark, amber, amberDark, red, redDark } from "@radix-ui/colors"
import type { CSSProperties } from "react"

export type TonalPalette = "vscode"
export type TonalAppearance = "auto" | "light" | "dark"
export type TonalMode = Exclude<TonalAppearance, "auto">
export type TonalTokens = CSSProperties & Record<`--tonal-${string}`, string>

export const tonalPresets = [
  { id: "vscode", name: "VS Code", description: "Modern", background: "#181818", accent: "#0078d4" },
] as const

// Raw Radix scales remain available for supplemental states and status colors.
// Workspace roles below follow VS Code's official Dark Modern / Light Modern.
const scales = {
  light: [gray, blue],
  dark: [grayDark, blueDark],
}
const workspaceColors = {
  light: {
    "bg-app": "#f8f8f8", "bg-surface": "#ffffff", "bg-subtle": "#f8f8f8",
    "bg-control": "#ffffff", "bg-hover": "#f2f2f2", "bg-active": "#e5e5e5",
    "bg-selected": "#e8e8e8", "text-selected": "#000000",
    "border-subtle": "#e5e5e5", "border-control": "#cecece", "border-hover": "#a0a0a0",
    "action": "#005fb8", "action-hover": "#0258a8", "on-action": "#ffffff",
    "text": "#3b3b3b", "text-secondary": "#616161", "text-accent": "#005fb8", "focus-ring": "#005fb8",
  },
  dark: {
    "bg-app": "#181818", "bg-surface": "#1f1f1f", "bg-subtle": "#181818",
    "bg-control": "#313131", "bg-hover": "#2b2b2b", "bg-active": "#3c3c3c",
    "bg-selected": "#04395e", "text-selected": "#ffffff",
    "border-subtle": "#2b2b2b", "border-control": "#3c3c3c", "border-hover": "#616161",
    "action": "#0078d4", "action-hover": "#026ec1", "on-action": "#ffffff",
    "text": "#cccccc", "text-secondary": "#9d9d9d", "text-accent": "#4daafc", "focus-ring": "#0078d4",
  },
}

function luminance(hex: string) {
  const [r, g, b] = hex.replace("#", "").match(/.{2}/g)!.map(value => {
    const channel = parseInt(value, 16) / 255
    return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4
  })
  return .2126 * r + .7152 * g + .0722 * b
}
function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)].sort((a, b) => b - a)
  return (x + .05) / (y + .05)
}

/** VS Code workspace colors with unmodified Radix supplemental scales. */
export function getTonalTokens(_palette: TonalPalette = "vscode", mode: TonalMode = "light"): TonalTokens {
  const [neutral, accent] = scales[mode].map(scale => Object.values(scale))
  const warning = Object.values(mode === "dark" ? amberDark : amber)
  const danger = Object.values(mode === "dark" ? redDark : red)
  const success = Object.values(mode === "dark" ? jadeDark : jade)
  const tokens: Record<string, string> = {}
  for (const [name, colors] of Object.entries({ neutral, accent, warning, danger, success })) {
    colors.forEach((color, index) => { tokens[`--tonal-${name}-${index + 1}`] = color })
  }
  for (const [name, colors] of Object.entries({ success, warning, danger })) {
    tokens[`--tonal-${name}-text`] = `var(--tonal-${name}-${contrast(colors[10], colors[3]) >= 4.5 ? 11 : 12})`
  }
  const semantic = {
    "bg-accent-soft": "var(--tonal-accent-3)",
    "shadow": mode === "dark" ? "#00000035" : "#0000000d",
    ...workspaceColors[mode],
  }
  for (const [name, color] of Object.entries(semantic)) tokens[`--tonal-${name}`] = color
  return tokens as TonalTokens
}

/** Portable CSS for both modes; no DOM reads or dependency on the preview. */
export function getTonalThemeCss(palette: TonalPalette = "vscode") {
  return (["light", "dark"] as const).map(mode => {
    const declarations = Object.entries(getTonalTokens(palette, mode)).map(([name, value]) => `  ${name}: ${value};`).join("\n")
    return `.tonal-theme[data-tonal-palette="${palette}"][data-tonal-appearance="${mode}"] {\n${declarations}\n}`
  }).join("\n\n")
}
