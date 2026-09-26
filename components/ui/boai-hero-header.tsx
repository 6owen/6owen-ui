"use client"

import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from "react"
import { Menu } from "@base-ui/react/menu"
import { cn } from "../lib/utils"
import "./boai-hero-header.css"

/**
 * BoAI landing-page Header, LanguageSwitcher and mobile HeaderActionsMenu adapted
 * to ordinary links and controlled locale props. The source manifest enables Home/Blog.
 * Header colors and typography match its transparent state over the blue Hero.
 */
export type BoaiHeroHeaderLocale = "en" | "zh"

export interface BoaiHeroHeaderLink {
  href: string
  label: string
  active?: boolean
}

export interface BoaiHeroHeaderProps extends Omit<ComponentPropsWithoutRef<"header">, "children"> {
  brandName?: string
  brandHref?: string
  links?: readonly BoaiHeroHeaderLink[]
  locale?: BoaiHeroHeaderLocale
  defaultLocale?: BoaiHeroHeaderLocale
  onLocaleChange?: (locale: BoaiHeroHeaderLocale) => void
  downloadHref?: string | null
  downloadLabel?: string
  disableNavigation?: boolean
  linkTarget?: ComponentPropsWithoutRef<"a">["target"]
}

const copy = {
  en: { home: "Home", blog: "Blog", download: "Download", language: "Switch language", menu: "Open menu", navigation: "Main navigation" },
  zh: { home: "首页", blog: "博客", download: "下载", language: "切换语言", menu: "打开菜单", navigation: "主导航" },
} as const
const languages = [{ value: "en", label: "English" }, { value: "zh", label: "中文" }] as const

function GlobeIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18M5 6.5c4 2 10 2 14 0M5 17.5c4-2 10-2 14 0" /></svg>
}
function MenuIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
}
function CheckIcon() {
  return <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 8 3 3 7-7" /></svg>
}

function LanguageItems({ locale, onLocaleChange, label, showLabel = false }: {
  locale: BoaiHeroHeaderLocale
  onLocaleChange: (locale: BoaiHeroHeaderLocale) => void
  label: string
  showLabel?: boolean
}) {
  return <Menu.RadioGroup value={locale} aria-label={label} onValueChange={value => {
    if (value === "en" || value === "zh") onLocaleChange(value)
  }}>
    {showLabel && <Menu.GroupLabel className="boai-header-menu-label">{label}</Menu.GroupLabel>}
    {languages.map(language => <Menu.RadioItem key={language.value} value={language.value} className="boai-header-menu-item boai-header-language-item" closeOnClick>
      <Menu.RadioItemIndicator className="boai-header-menu-check"><CheckIcon /></Menu.RadioItemIndicator>
      {language.label}
    </Menu.RadioItem>)}
  </Menu.RadioGroup>
}

function findScrollParent(element: HTMLElement): HTMLElement | Window {
  let parent: HTMLElement | null = element.parentElement
  while (parent) {
    if (/(auto|scroll)/.test(getComputedStyle(parent).overflowY)) return parent
    const root = parent.getRootNode()
    parent = parent.parentElement ?? (root instanceof ShadowRoot ? root.host as HTMLElement : null)
  }
  return window
}

export function BoaiHeroHeader({
  brandName = "BoAI", brandHref = "https://boai.mmeme.me/", links,
  locale, defaultLocale = "en", onLocaleChange,
  downloadHref = "https://github.com/6owen/boai/releases", downloadLabel,
  disableNavigation = false, linkTarget, className, ...props
}: BoaiHeroHeaderProps) {
  const [localLocale, setLocalLocale] = useState<BoaiHeroHeaderLocale>(defaultLocale)
  const language = locale ?? localLocale
  const text = copy[language]
  const headerRef = useRef<HTMLElement>(null)
  const [menuContainer, setMenuContainer] = useState<HTMLDivElement | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const navigation = links ?? [
    { href: "https://boai.mmeme.me/", label: text.home, active: true },
    { href: "https://boai.mmeme.me/blog", label: text.blog },
  ]
  const NavigationTag = disableNavigation ? "button" : "a"
  const externalProps = disableNavigation
    ? { type: "button" as const }
    : { target: linkTarget, rel: linkTarget === "_blank" ? "noreferrer" : undefined }

  const changeLocale = (next: BoaiHeroHeaderLocale) => {
    if (locale === undefined) setLocalLocale(next)
    onLocaleChange?.(next)
  }

  useEffect(() => {
    const header = headerRef.current
    if (!header) return
    const scrollParent = findScrollParent(header)
    const onScroll = () => setScrolled((scrollParent instanceof Window ? scrollParent.scrollY : scrollParent.scrollTop) > 8)
    onScroll()
    scrollParent.addEventListener("scroll", onScroll, { passive: true })
    return () => scrollParent.removeEventListener("scroll", onScroll)
  }, [])

  return <header {...props} ref={headerRef} className={cn("boai-hero-header", className)} data-scrolled={scrolled}>
    <div className="boai-header-scrim" aria-hidden="true" />
    <div className="boai-header-inner">
      <NavigationTag href={disableNavigation ? undefined : brandHref} aria-label={brandName} className="boai-header-brand" {...externalProps}>{brandName}</NavigationTag>
      <nav className="boai-header-nav" aria-label={text.navigation}>
        {navigation.map(link => <NavigationTag key={link.href} href={disableNavigation ? undefined : link.href} className="boai-header-link" aria-current={link.active ? "page" : undefined} {...externalProps}>{link.label}</NavigationTag>)}
      </nav>
      <div className="boai-header-actions">
        <Menu.Root modal={false}>
          <Menu.Trigger className="boai-header-icon-button" aria-label={text.language} title={text.language}><GlobeIcon /></Menu.Trigger>
          {menuContainer && <Menu.Portal container={menuContainer}><Menu.Positioner className="boai-header-menu-positioner" align="end" sideOffset={8} positionMethod="absolute">
            <Menu.Popup className="boai-header-menu">
              <LanguageItems locale={language} onLocaleChange={changeLocale} label={text.language} />
            </Menu.Popup>
          </Menu.Positioner></Menu.Portal>}
        </Menu.Root>
        {downloadHref && <NavigationTag className="boai-header-download" href={disableNavigation ? undefined : downloadHref} {...externalProps}>{downloadLabel ?? text.download}</NavigationTag>}
        <div className="boai-header-mobile">
          <Menu.Root modal={false}>
            <Menu.Trigger className="boai-header-icon-button" aria-label={text.menu}><MenuIcon /></Menu.Trigger>
            {menuContainer && <Menu.Portal container={menuContainer}><Menu.Positioner className="boai-header-menu-positioner" align="end" sideOffset={8} positionMethod="absolute">
              <Menu.Popup className="boai-header-menu boai-header-mobile-menu">
                <Menu.Group aria-label={text.navigation}>
                  {navigation.map(link => <Menu.Item key={link.href} className="boai-header-menu-item" nativeButton={disableNavigation} render={<NavigationTag href={disableNavigation ? undefined : link.href} aria-current={link.active ? "page" : undefined} {...externalProps} />}>
                    {link.label}
                  </Menu.Item>)}
                </Menu.Group>
                <Menu.Separator className="boai-header-menu-separator" />
                <LanguageItems locale={language} onLocaleChange={changeLocale} label={text.language} showLabel />
              </Menu.Popup>
            </Menu.Positioner></Menu.Portal>}
          </Menu.Root>
        </div>
      </div>
    </div>
    <div className="boai-header-menu-host" ref={setMenuContainer} />
  </header>
}

export default BoaiHeroHeader
