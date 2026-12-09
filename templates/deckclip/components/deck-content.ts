import chrome from "../content/chrome.json"
import pages from "../content/pages.json"
import scenes from "../content/scenes.json"
import downloads from "../content/downloads.json"

export interface DeckPage {
  locale: "en" | "zh"
  title: string
  description: string
  main: string
  end: string
}

export interface DeckChrome {
  header: string
  footer: string
  rulers: string
}

export interface DeckPageData {
  path: string
  page: DeckPage
  chrome: DeckChrome
  paths: string[]
  scenes: Record<string, string[]>
  download: string
  mode?: "site" | "gallery"
}

const pageMap: Record<string, DeckPage> = pages as Record<string, DeckPage>
const versionAssets: Record<string, string> = downloads
export const pagePaths = Object.keys(pageMap)

export function getDeckPage(path: string): DeckPageData | undefined {
  if (!Object.hasOwn(pageMap, path)) return undefined
  const page = pageMap[path]
  const match = page.main.match(/releases\/tag\/(v[\d.]+)/)
  const download = (match && versionAssets[match[1]]) ?? ""
  return {
    path, page, paths: pagePaths, chrome: chrome[page.locale],
    scenes: path === "/" || path === "/zh-cn" ? scenes[page.locale] : {},
    download: download || "https://github.com/yuzeguitarist/Deck/releases/latest",
  }
}
