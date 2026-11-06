"use client"

import { GlobeIcon } from "lucide-react"
import { SoftButton } from "./ui/soft-button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu"
import copy from "./copy.json"
import { templateLogo } from "./assets"

export function showCrommaNotice() {
  document.dispatchEvent(new Event("cromma:notice"))
}

const menus = [
  {
    label: "产品",
    links: [
      ["与人交流", "#network"],
      ["AI 队友", "#network"],
      ["自己的小应用", "#scenes"],
      ["关系回忆", "#principles"],
    ],
  },
  {
    label: "解决方案",
    links: [
      ["花店主", "#scenes"],
      ["咖啡店主", "#scenes"],
      ["健身教练", "#scenes"],
      ["家教老师", "#scenes"],
    ],
  },
  {
    label: "开发者",
    links: [
      ["制作应用", "#maker"],
      ["一种身份", "#principles"],
      ["从一个小应用开始", "#start"],
    ],
  },
]
const languages = [["简体中文", "#top"]]

export function CrommaLogo({ footer = false }: { footer?: boolean }) {
  return (
    <a
      href="#top"
      className={
        footer
          ? "network-wordmark"
          : "flex shrink-0 items-center gap-2 text-xl leading-none font-semibold tracking-tight text-foreground"
      }
      aria-label="Template"
    >
      <img
        src={templateLogo}
        width={26}
        height={26}
        alt=""
        className="shrink-0 select-none"
      />
      <span>Template</span>
    </a>
  )
}

function MenuLinks({ links }: { links: string[][] }) {
  return (
    <ul className="min-w-44 p-1">
      {links.map(([label, href]) => (
        <li key={label}>
          <NavigationMenuLink href={href}>{label}</NavigationMenuLink>
        </li>
      ))}
    </ul>
  )
}

function LanguageMenu() {
  return (
    <NavigationMenu
      aria-label="语言"
      className="cromma-language flex-none"
      align="end"
    >
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className="cromma-tag h-8 gap-2 rounded-2xl px-3 py-0 text-base font-medium"
            aria-label="语言"
          >
            <GlobeIcon size={15} strokeWidth={1.8} aria-hidden="true" />简
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <MenuLinks links={languages} />
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

export function CrommaHeader() {
  return (
    <header className="glass fixed inset-x-0 top-0 z-40">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 h-px"
        style={{ bottom: 0, background: "var(--linework-rail)" }}
      />
      <div className="max-w-content relative mx-auto flex h-16 w-full items-center gap-2 border-x border-dashed border-border/80 px-4 sm:gap-4 sm:px-6">
        <CrommaLogo />
        <NavigationMenu
          aria-label="产品"
          className="cromma-menu hidden xl:flex"
        >
          <NavigationMenuList className="gap-1">
            {menus.map((menu) => (
              <NavigationMenuItem key={menu.label}>
                <NavigationMenuTrigger>{menu.label}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <MenuLinks links={menu.links} />
                </NavigationMenuContent>
              </NavigationMenuItem>
            ))}
            <NavigationMenuItem>
              <SoftButton
                variant="ghost"
                size="medium"
                className="text-base"
                onClick={showCrommaNotice}
              >
                定价
              </SoftButton>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <div className="ml-auto flex shrink-0 items-center justify-end gap-2">
          <NavigationMenu aria-label="资源" className="xl:hidden" align="end">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className="cromma-mobile-trigger"
                  aria-label="资源"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
                  </svg>
                </NavigationMenuTrigger>
                <NavigationMenuContent className="max-h-[70svh] overflow-y-auto">
                  {menus.map((menu) => (
                    <div key={menu.label}>
                      <div className="px-3 py-2 text-xs text-muted-foreground">
                        {menu.label}
                      </div>
                      <MenuLinks links={menu.links} />
                    </div>
                  ))}
                  <SoftButton
                    variant="ghost"
                    size="medium"
                    onClick={showCrommaNotice}
                  >
                    定价
                  </SoftButton>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <div className="hidden sm:block">
            <LanguageMenu />
          </div>
          <SoftButton
            variant="ink"
            size="medium"
            className="text-base"
            onClick={showCrommaNotice}
          >
            登录
          </SoftButton>
        </div>
      </div>
    </header>
  )
}

const footerGroups = [
  { title: "产品", links: menus[0].links },
  {
    title: "制作",
    links: [
      ["制作应用", "#maker"],
      ["选一个想法", "#scenes"],
      ["说说你的想法", "#start"],
    ],
  },
  {
    title: "探索",
    links: [
      ["今日订单", "#scenes"],
      ["排班", "#scenes"],
      ["学员课表", "#scenes"],
      ["学生进度", "#scenes"],
    ],
  },
  ...copy.footer.columns,
]

export function CrommaFooter() {
  return (
    <footer className="network-footer">
      <div className="network-footer-inner max-w-content mx-auto">
        <div className="network-footer-brand">
          <CrommaLogo footer />
          <p>{copy.footer.copyright}</p>
          <p>{copy.network.footer.tagline}</p>
          <div className="network-footer-language">
            <LanguageMenu />
          </div>
        </div>
        <div className="network-footer-nav">
          {footerGroups.map((group, index) => (
            <div key={group.title}>
              <nav aria-label={group.title}>
                <h2>{group.title}</h2>
                <ul>
                  {group.links.map(([label, href]) => (
                    <li key={label}>
                      <a
                        href={href || undefined}
                        aria-disabled={!href || undefined}
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              {index === 0 && (
                <div className="network-footer-downloads">
                  <h2>下载</h2>
                  {["iOS", "Android", "macOS", "Windows"].map((os) => (
                    <SoftButton
                      key={os}
                      variant="ghost"
                      size="small"
                      className="text-sm"
                      onClick={showCrommaNotice}
                    >
                      {os}
                    </SoftButton>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}
