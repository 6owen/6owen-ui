"use client"

import { createContext, useContext, useEffect, useId, useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { toast } from "sonner"
import { cn } from "../lib/utils"
import { getTonalTokens, type TonalAppearance, type TonalMode, type TonalPalette } from "./tonal-workspace-theme"
import { OverlayContainerContext } from "./shadcn/portal"
import { Toaster } from "./shadcn/sonner"
import { TooltipProvider } from "./shadcn/tooltip"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectGroup, SelectItem } from "./shadcn/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./shadcn/dialog"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./shadcn/tabs"

const NoticeContext = createContext("")
export function useTonalToast() {
  const toasterId = useContext(NoticeContext)
  return (message: string, kind: "success" | "error" | "info" | "warning" = "success") => toast[kind](message, { toasterId })
}

export interface TonalThemeProps extends ComponentPropsWithoutRef<"div"> {
  palette?: TonalPalette
  theme?: TonalAppearance
  /** Optional external styled portal target, used by the catalog's Shadow DOM preview. */
  portalContainer?: HTMLElement | null
}
export function TonalTheme({ palette = "vscode", theme = "auto", portalContainer, className, style, children, ...props }: TonalThemeProps) {
  const root = useRef<HTMLDivElement>(null)
  const [inherited, setInherited] = useState<TonalMode>("light")
  const [fallbackTarget, setFallbackTarget] = useState<HTMLElement | null>(null)
  const [overlay, setOverlay] = useState<HTMLDivElement | null>(null)
  const toastId = useId()
  useEffect(() => { setFallbackTarget(document.body) }, [])
  useEffect(() => {
    if (theme !== "auto") return
    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const ancestors: Element[] = []
    let node: Element | null = root.current
    while (node) {
      const tree = node.getRootNode()
      node = node.parentElement || (tree instanceof ShadowRoot ? tree.host : null)
      if (node) ancestors.push(node)
    }
    const sync = () => {
      for (const ancestor of ancestors) {
        const value = ancestor.getAttribute("data-tonal-appearance") || ancestor.getAttribute("data-theme")
        if (value === "light" || value === "dark") { setInherited(value); return }
        if (ancestor.classList.contains("dark") || ancestor.classList.contains("dark-theme")) { setInherited("dark"); return }
        if (ancestor.classList.contains("light") || ancestor.classList.contains("light-theme")) { setInherited("light"); return }
      }
      setInherited(media.matches ? "dark" : "light")
    }
    const observer = new MutationObserver(sync)
    ancestors.forEach(ancestor => observer.observe(ancestor, { attributes: true, attributeFilter: ["class", "data-theme", "data-tonal-appearance"] }))
    media.addEventListener("change", sync)
    sync()
    return () => { observer.disconnect(); media.removeEventListener("change", sync) }
  }, [theme])
  const mode = theme === "auto" ? inherited : theme
  const tokens = { ...getTonalTokens(palette, mode), ...style }
  const target = portalContainer ?? fallbackTarget
  return <NoticeContext.Provider value={toastId}><OverlayContainerContext.Provider value={overlay}><TooltipProvider>
    <div {...props} ref={root} className={cn("tonal-theme", className)} data-tonal-palette={palette} data-tonal-appearance={mode} style={tokens}>{children}</div>
    {target && createPortal(<div ref={setOverlay} className="tonal-theme tonal-overlay-root" data-tonal-palette={palette} data-tonal-appearance={mode} style={tokens}><Toaster id={toastId} theme={mode} closeButton position="bottom-right" containerAriaLabel="工作空间通知"/></div>, target)}
  </TooltipProvider></OverlayContainerContext.Provider></NoticeContext.Provider>
}

export function WorkspaceSelect({ value, onValueChange, items, label, id, className }: { value: string; onValueChange: (value: string) => void; items: readonly { value: string; label: string; disabled?: boolean }[]; label: string; id?: string; className?: string }) {
  return <Select value={value} onValueChange={onValueChange}>
    <SelectTrigger id={id} aria-label={label} size="sm" className={className}><SelectValue/></SelectTrigger>
    <SelectContent position="popper"><SelectGroup>{items.map(item => <SelectItem key={item.value} value={item.value} disabled={item.disabled}>{item.label}</SelectItem>)}</SelectGroup></SelectContent>
  </Select>
}
export const tonalModeOptions = [{ value: "auto", label: "跟随界面" }, { value: "light", label: "明亮" }, { value: "dark", label: "深色" }] as const

/** Convenience composition of shadcn Dialog for programmatically opened tasks. */
export function TonalDialog({ open, onOpenChange, title, children }: { open: boolean; onOpenChange: (open: boolean) => void; title: string; children: ReactNode }) {
  const opener = useRef<HTMLElement | null>(null)
  const wasOpen = useRef(false)
  // Capture before the portal mounts: an autoFocus field can already own focus
  // by the time Radix dispatches onOpenAutoFocus.
  if (open && !wasOpen.current && typeof document !== "undefined") {
    let active = document.activeElement
    while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement
    if (active instanceof HTMLElement) opener.current = active
  }
  wasOpen.current = open
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent aria-describedby={undefined} onCloseAutoFocus={event => { if (opener.current?.isConnected) { event.preventDefault(); opener.current.focus() } }}><DialogHeader><DialogTitle>{title}</DialogTitle></DialogHeader>{children}</DialogContent></Dialog>
}

export interface TonalTabItem { value: string; label: ReactNode; content: ReactNode; disabled?: boolean }
export function TonalTabs({ items, value, onValueChange, label = "Views" }: { items: readonly TonalTabItem[]; value: string; onValueChange: (value: string) => void; label?: string }) {
  return <Tabs value={value} onValueChange={onValueChange}><TabsList aria-label={label}>{items.map(item => <TabsTrigger key={item.value} value={item.value} disabled={item.disabled}>{item.label}</TabsTrigger>)}</TabsList>{items.map(item => <TabsContent key={item.value} value={item.value}>{item.content}</TabsContent>)}</Tabs>
}
