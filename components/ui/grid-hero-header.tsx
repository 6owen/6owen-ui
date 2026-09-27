"use client"

import * as React from "react"
import { Menu } from "@base-ui/react/menu"
import { cn } from "../lib/utils"
import { CapsuleButton, capsuleButtonVariants } from "./capsule-button"
import "./grid-hero-header.css"

export type GridLocale = "en" | "zh"
const copy = {
  en: { blog: "Blog", products: "Products", organize: "Organize", language: "Language", left: "Move desktop left", right: "Move desktop right", nav: "Portfolio navigation" },
  zh: { blog: "博客", products: "产品", organize: "整理", language: "语言", left: "向左移动桌面", right: "向右移动桌面", nav: "作品集导航" },
}
export interface GridHeroHeaderProps extends React.ComponentPropsWithoutRef<"header"> {
  brandName?: string
  brandHref?: string
  blogHref?: string
  productsHref?: string
  linkTarget?: React.ComponentPropsWithoutRef<"a">["target"]
  locale?: GridLocale
  defaultLocale?: GridLocale
  onLocaleChange?: (locale: GridLocale) => void
  onOrganize?: () => void
  onPanLeft?: () => void
  onPanRight?: () => void
}

export function GridArrow({ direction = "right", ...props }: React.ComponentPropsWithoutRef<"svg"> & { direction?: "left" | "right" | "up-right" | "down" }) {
  const paths = { right: "M4 12h16m-6-6 6 6-6 6", left: "M20 12H4m6-6-6 6 6 6", "up-right": "M6 18 18 6M6 6h12v12", down: "m6 9 6 6 6-6" }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d={paths[direction]} /></svg>
}
function ProductsIcon() {
  return <svg data-icon="inline-end" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><rect x="3" y="3" width="6" height="6" rx="2" /><rect x="15" y="3" width="6" height="6" rx="2" /><rect x="3" y="15" width="6" height="6" rx="2" /><rect x="15" y="15" width="6" height="6" rx="2" /></svg>
}

/** Original framed header; links and application actions are supplied by the host. */
export function GridHeroHeader({ brandName = "Your studio", brandHref = "/", blogHref = "/journal",
  productsHref = "/projects", linkTarget, locale, defaultLocale = "en", onLocaleChange,
  onOrganize, onPanLeft, onPanRight, className, ...props }: GridHeroHeaderProps) {
  const [localLocale, setLocalLocale] = React.useState(defaultLocale)
  const [menuContainer, setMenuContainer] = React.useState<HTMLDivElement | null>(null)
  const language = locale ?? localLocale
  const text = copy[language]
  const linkProps = { target: linkTarget, rel: linkTarget === "_blank" ? "noreferrer" : undefined }
  function changeLocale(value: unknown) {
    if (value !== "en" && value !== "zh") return
    if (locale === undefined) setLocalLocale(value)
    onLocaleChange?.(value)
  }
  return <header className={cn("grid-hero-header", className)} {...props}>
    <div className="grid-header-margin" aria-hidden="true"><div /></div>
    <div className="grid-header-rule"><div className="grid-header-inner">
      <a className="grid-header-brand" href={brandHref} {...linkProps}>{brandName}</a>
      <nav className="grid-header-nav" aria-label={text.nav}>
        <a className={capsuleButtonVariants({ variant: "glass" })} href={blogHref} {...linkProps}>{text.blog}<GridArrow direction="up-right" data-icon="inline-end" /></a>
        <a className={capsuleButtonVariants({ variant: "glass" })} href={productsHref} aria-label={text.products} {...linkProps}><span className="grid-header-products-label">{text.products}</span><ProductsIcon /></a>
        <Menu.Root modal={false}>
          <Menu.Trigger render={<CapsuleButton variant="glass" />} className="grid-header-language-trigger" aria-label={`${text.language}: ${language === "en" ? "English" : "中文"}`}>
            {language === "en" ? "En" : "中"}<GridArrow direction="down" data-icon="inline-end" />
          </Menu.Trigger>
          {menuContainer && <Menu.Portal container={menuContainer}>
            <Menu.Positioner align="center" sideOffset={4} positionMethod="absolute">
              <Menu.Popup className="grid-header-menu" aria-label={text.language}>
                <Menu.RadioGroup value={language} onValueChange={changeLocale}>
                  <Menu.RadioItem value="en" className="grid-header-menu-item">English</Menu.RadioItem>
                  <Menu.RadioItem value="zh" className="grid-header-menu-item">中文</Menu.RadioItem>
                </Menu.RadioGroup>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>}
        </Menu.Root>
        {(onPanLeft || onPanRight) && <span className="grid-header-divider" aria-hidden="true" />}
        {onPanLeft && <CapsuleButton variant="glass" size="icon" className="grid-header-pan" aria-label={text.left} onClick={onPanLeft}><GridArrow direction="left" /></CapsuleButton>}
        {onOrganize && <CapsuleButton variant="glass" className="grid-header-organize" onClick={onOrganize}>{text.organize}</CapsuleButton>}
        {onPanRight && <CapsuleButton variant="glass" size="icon" className="grid-header-pan" aria-label={text.right} onClick={onPanRight}><GridArrow /></CapsuleButton>}
      </nav>
      <span className="grid-frame-dot grid-header-dot-left" aria-hidden="true" /><span className="grid-frame-dot grid-header-dot-right" aria-hidden="true" />
    </div></div>
    <div className="grid-header-menu-host" ref={setMenuContainer} />
  </header>
}
