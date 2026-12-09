import chrome from "../content/chrome"
import englishPages from "../content/pages/en"
import englishDocs from "../content/pages/en-docs"
import chinesePages from "../content/pages/zh"
import chineseDocs from "../content/pages/zh-docs"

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
  mode?: "site" | "gallery"
}

const pageMap = { ...englishPages, ...englishDocs, ...chinesePages, ...chineseDocs }
export const pagePaths = Object.keys(pageMap)

export function getDeckPage(path: string): DeckPageData | undefined {
  if (!Object.hasOwn(pageMap, path)) return undefined
  const page = pageMap[path]
  return { path, page, paths: pagePaths, chrome: chrome[page.locale] }
}
