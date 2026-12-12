import { mkdir, writeFile } from 'node:fs/promises'
import { bundle, hash, read, readJson, writeJson } from './shared.mjs'

const categoryOrder = [
  'Template', 'Page Sections', 'Controls', 'Chat', 'Cards & Profiles', 'Gallery & Media',
  'Books & Shelves', 'Background', 'Cursor', 'Stickers & Badges', 'Mockup',
]

const validId = /^[a-z][a-z0-9-]*$/
const validPath = path => typeof path === 'string' && !path.includes('\\') &&
  path.split('/').every(segment => segment && segment !== '.' && segment !== '..')

export function organize(catalog) {
  if (!catalog.length) throw new Error('The component catalog is empty.')
  const identifiers = new Set()
  const aliases = {}
  for (const item of catalog) {
    if (!item.category || !item.title || !item.exportName) throw new Error(`Invalid catalog entry: ${item.id}`)
    if (item.registryType && !['registry:ui', 'registry:block'].includes(item.registryType)) throw new Error(`Invalid registry type: ${item.id}`)
    for (const key of [item.id, ...(item.aliases ?? [])]) {
      if (!key || !validId.test(key) || identifiers.has(key)) throw new Error(`Invalid or duplicate component id or alias: ${key}`)
      identifiers.add(key)
      if (key !== item.id) aliases[key] = item.id
    }
    const targets = new Set()
    for (const file of item.files) {
      if (!validPath(file.path) || !validPath(file.target) || targets.has(file.target)) {
        throw new Error(`Invalid or duplicate registry file for ${item.id}: ${file.path} → ${file.target}`)
      }
      targets.add(file.target)
    }
  }
  // The registry and chronological sorts keep source order. The gallery groups by category.
  const grouped = Map.groupBy(catalog.map((item, index) => ({ ...item, sequence: index + 1 })), item => item.category)
  grouped.get('Template')?.sort((a, b) => Number(b.subcategory === 'Landing Page') - Number(a.subcategory === 'Landing Page'))
  const categories = [...new Set([...categoryOrder, ...grouped.keys()])].filter(name => grouped.has(name))
  const groups = new Map(categories.map(name => [name, grouped.get(name)]))
  return { catalog, aliases, groups, display: [...groups.values()].flat() }
}

export async function loadCatalog() {
  return organize(await readJson('components/catalog.json'))
}

function registryItem({ id, registryType, title, description, dependencies, files }) {
  return { name: id, type: registryType ?? 'registry:ui', title, description, dependencies, files }
}

export async function buildRegistry(output, { catalog, aliases, display }) {
  const directory = `${output}/assets/components`
  await mkdir(`${output}/r`, { recursive: true })
  await mkdir(`${directory}/source`, { recursive: true })
  const items = catalog.map(registryItem)
  await writeJson(`${output}/r/registry.json`, {
    $schema: 'https://ui.shadcn.com/schema/registry.json', name: '6owen-ui',
    homepage: 'https://github.com/6owen/6owen-ui', items,
  })
  // Only website previews externalize media. Installable sources stay byte-for-byte portable.
  for (const item of items) {
    const files = await Promise.all(item.files.map(async file => ({ ...file, content: await read(file.path) })))
    await writeJson(`${output}/r/${item.name}.json`, {
      $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...item, files,
    })
  }

  const byId = {}
  for (const item of display) {
    const { id, title, category, subcategory, description, source, stack, usage } = item
    const data = JSON.stringify({ css: await read(item.stylesheet), react: await read(item.component) })
    const sourceFile = `assets/components/source/${id}-${hash(data)}.json`
    await writeFile(`${output}/${sourceFile}`, data + '\n')
    byId[id] = {
      name: title, category, subcategory, description, source, stack, sourceFile, usage,
      vars: [], registry: `r/${id}.json`,
      previewUrl: item.previewDocument ? `/assets/components/${id}.html` : undefined,
    }
  }
  const client = await bundle({ entryPoints: ['site/scripts/catalog.ts'], format: 'iife', write: false })
  const metadata = JSON.stringify({ byId, aliases })
  await writeFile(`${directory}/catalog.js`, `window.ComponentCatalog = ${metadata};\n${client.outputFiles[0].text}`)
}

export function skillCatalog(groups) {
  const lines = [
    '# 6owen-ui component catalog', '',
    'Each entry gives the registry ID, the named React export, and a short description.',
  ]
  for (const [category, items] of groups) {
    lines.push('', '## ' + category, '')
    for (const item of items) lines.push('- ' + '`' + item.id + '` → `' + item.exportName + '` — ' + item.description)
  }
  return lines.join('\n') + '\n'
}
