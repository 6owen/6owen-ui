"use client"

import { forwardRef, useEffect, useState, type ComponentPropsWithoutRef, type ReactNode } from "react"
import { Sun, Laptop, Moon } from "lucide-react"
import { DistortionTextPanel } from "./distortion-footer/panel"
import "./distortion-footer.css"

export { DistortionTextPanel, type DistortionTextPanelProps } from "./distortion-footer/panel"
export type DistortionFooterTheme = "light" | "system" | "dark"
export interface DistortionFooterLink extends Omit<ComponentPropsWithoutRef<"a">, "children"> { label: string; href: string }
export interface DistortionFooterProps extends ComponentPropsWithoutRef<"footer"> {
  text?: string
  copyright?: ReactNode
  links?: readonly DistortionFooterLink[]
  theme?: DistortionFooterTheme
  defaultTheme?: DistortionFooterTheme
  onThemeChange?: (theme: DistortionFooterTheme) => void
  paused?: boolean
}
const defaultLinks: readonly DistortionFooterLink[] = ["Privacy", "Terms", "Security"].map(label => ({ label, href: "#" }))
const themes = [{ value: "light", label: "Light", Icon: Sun }, { value: "system", label: "System", Icon: Laptop }, { value: "dark", label: "Dark", Icon: Moon }] as const

/** Copyright row and interactive brand panel from the supplied DaXue footer. */
export const DistortionFooter = forwardRef<HTMLElement, DistortionFooterProps>(({
  text = "6owen-ui Distortion Footer", copyright = "© 2026 DaXue. All rights reserved.", links = defaultLinks,
  theme, defaultTheme = "light", onThemeChange, paused = false, className, children, ...props
}, ref) => {
  const [preference, setPreference] = useState(defaultTheme)
  const [systemDark, setSystemDark] = useState(false)
  const selected = theme ?? preference
  const resolved = selected === "system" ? systemDark ? "dark" : "light" : selected
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const sync = () => setSystemDark(media.matches)
    sync(); media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [])
  const choose = (next: DistortionFooterTheme) => {
    if (theme === undefined) setPreference(next)
    onThemeChange?.(next)
  }
  return <footer {...props} ref={ref} data-slot="distortion-footer" data-theme={resolved}
    className={["distortion-footer", className].filter(Boolean).join(" ")}>
    <div className="distortion-footer-meta">
      <span className="distortion-footer-copyright">{copyright}</span>
      <div className="distortion-footer-actions">
        <div className="distortion-footer-themes" role="group" aria-label="Footer appearance">
          {themes.map(({ value, label, Icon }) => <button key={value} type="button" aria-label={`${label} theme`}
            aria-pressed={selected === value} onClick={() => choose(value)}><Icon size={16} strokeWidth={1.75} aria-hidden="true" /></button>)}
        </div>
        <nav className="distortion-footer-links" aria-label="Legal">
          {links.map(({ label, ...link }, index) => <span key={`${label}-${index}`}>
            {index > 0 && <span className="distortion-footer-dot" aria-hidden="true"> · </span>}
            <a {...link}>{label}</a>
          </span>)}
        </nav>
      </div>
    </div>
    <DistortionTextPanel text={text} canvasBackground={resolved === "dark" ? "#181818" : "#fcfcf9"}
      textColor={resolved === "dark" ? "#ffffff" : "#111827"} paused={paused} />
    {children}
  </footer>
})
DistortionFooter.displayName = "DistortionFooter"
