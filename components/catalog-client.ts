export interface CatalogSource { css: string; react: string }
interface CatalogItem extends Partial<CatalogSource> { sourceFile: string }
declare global {
  interface Window {
    ComponentCatalog: { byId: Record<string, CatalogItem>; aliases: Record<string, string>; loadSource(key: string): Promise<CatalogItem | undefined> }
  }
}

const pending = new Map<string, Promise<CatalogItem>>()
window.ComponentCatalog.loadSource = async key => {
  const item = window.ComponentCatalog.byId[key]
  if (!item || (item.css !== undefined && item.react !== undefined)) return item
  if (!pending.has(key)) {
    const request = fetch(item.sourceFile).then(async response => {
      if (!response.ok) throw new Error(`Source request failed: ${response.status}`)
      const source: CatalogSource = await response.json()
      if (typeof source.css !== "string" || typeof source.react !== "string") throw new Error("Invalid component source.")
      Object.assign(item, source)
      return item
    }).finally(() => pending.delete(key))
    pending.set(key, request)
  }
  return pending.get(key)!
}
