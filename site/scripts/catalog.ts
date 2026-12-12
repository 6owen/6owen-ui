export interface CatalogSource { css: string; react: string }

export interface CatalogItem extends Partial<CatalogSource> {
  name: string
  category: string
  subcategory?: string
  description: string
  source: string
  stack?: string
  usage: string
  sourceFile: string
  registry: string
  previewUrl?: string
}

declare global {
  interface Window {
    ComponentCatalog: {
      byId: Record<string, CatalogItem>
      aliases: Record<string, string>
      loadSource(id: string): Promise<CatalogItem | undefined>
    }
  }
}

const pending = new Map<string, Promise<CatalogItem>>()
window.ComponentCatalog.loadSource = async id => {
  const { byId } = window.ComponentCatalog
  if (!Object.hasOwn(byId, id)) return
  const item = byId[id]
  if (item.css !== undefined && item.react !== undefined) return item
  if (!pending.has(id)) {
    const request = fetch(item.sourceFile).then(async response => {
      if (!response.ok) throw new Error(`Source request failed: ${response.status}`)
      const { css, react }: CatalogSource = await response.json()
      if (typeof css !== 'string' || typeof react !== 'string') throw new Error('Invalid component source.')
      return Object.assign(item, { css, react })
    }).finally(() => pending.delete(id))
    pending.set(id, request)
  }
  return pending.get(id)
}
