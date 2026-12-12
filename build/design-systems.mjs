import { cp, writeFile } from 'node:fs/promises'
import { basename } from 'node:path'
import { bundle, escape, fill, read, readJson, version } from './shared.mjs'

// Derive the palette and type specimens from the original Markdown tables.
function tableIn(markdown, heading) {
  const start = markdown.indexOf(heading)
  if (start < 0) return []
  const section = markdown.slice(start + heading.length).split(/\n## /)[0]
  const rows = section.split('\n').filter(line => line.startsWith('|')).map(line => line.split('|').slice(1, -1).map(cell => cell.trim()))
  return rows.slice(2)
}

function layoutSummary(markdown) {
  const rows = []
  for (const label of ['Max content width', 'Page inset', 'Repeated spacing values']) {
    const line = markdown.split('\n').find(value => value.startsWith(`- ${label}:`))
    if (line) {
      const value = line.split(':').slice(1).join(':').trim().split(';')[0]
      const measurements = [...new Set(value.match(/\d+px/g) || [])].join(' / ')
      rows.push(`<div><dt>${escape(label)}</dt><dd>${escape(measurements || value)}</dd></div>`)
    }
  }
  return rows.join('')
}

const labels = { design: 'DESIGN.md', prompt: 'Prompt' }

export async function buildDesignSystems(output, shared, source = 'design-systems') {
  const catalog = await readJson(`${source}/catalog.json`)
  const ids = new Set()
  for (const item of catalog) {
    if (!/^[a-z][a-z0-9-]*$/.test(item.id) || ids.has(item.id)) throw new Error(`Invalid or duplicate design system id: ${item.id}`)
    ids.add(item.id)
    for (const key of ['title', 'style', 'description', 'font']) {
      if (typeof item[key] !== 'string' || !item[key].trim()) throw new Error(`Missing ${key}: ${item.id}`)
    }
    if (!/^https:\/\//.test(item.source)) throw new Error(`Invalid source URL: ${item.id}`)
    if (!Array.isArray(item.traits) || !item.traits.every(value => typeof value === 'string')) throw new Error(`Invalid traits: ${item.id}`)
    if (Object.keys(item.files ?? {}).some(key => !Object.hasOwn(labels, key))) throw new Error(`Unexpected study file: ${item.id}`)
    for (const key of Object.keys(labels)) {
      if (!/^[\w.-]+\.md$/.test(item.files?.[key])) throw new Error(`Invalid ${key} filename: ${item.id}`)
    }
    if (!/^(?:[a-z0-9-]+\/)*[a-z0-9-]+\.html$/i.test(item.preview)) throw new Error(`Invalid preview filename: ${item.id}`)
    await read(`${source}/${item.id}/${item.preview}`)
  }
  if (!catalog.length) throw new Error('The design systems catalog is empty.')

  const [layout, collectionTemplate, studyTemplate] = await Promise.all([
    read('site/design-systems/layout.html'),
    read('site/design-systems/design-systems.html'),
    read('site/design-systems/design-system.html'),
  ])
  await cp(source, `${output}/design-systems`, { recursive: true, filter: path => !basename(path).startsWith('.') })
  const style = `${output}/assets/design-systems.css`
  const script = `${output}/assets/design-systems.js`
  await cp('site/design-systems/design-systems.css', style)
  await bundle({ entryPoints: ['site/design-systems/design-systems.ts'], outfile: script })
  const [styleVersion, scriptVersion] = await Promise.all([version(style), version(script)])

  let defaultStudy
  for (const item of catalog) {
    const folder = `design-systems/${item.id}`
    const sources = Object.fromEntries(await Promise.all(Object.keys(labels).map(async key => [key, await read(`${source}/${item.id}/${item.files[key]}`)])))
    const url = `/${folder}/`
    const tags = item.traits.map(trait => `<span class="tag">${escape(trait)}</span>`).join('')
    const tabs = Object.entries(labels).map(([key, label], index) => `<button type="button" role="tab" id="tab-${key}" aria-controls="panel-${key}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}" data-file="${url}${escape(item.files[key])}">${escape(label)}</button>`).join('')
    const panels = Object.keys(labels).map((key, index) => `<pre class="source-panel" id="panel-${key}" role="tabpanel" aria-labelledby="tab-${key}" tabindex="0"${index ? ' hidden' : ''}>${escape(sources[key])}</pre>`).join('\n')
    const palette = tableIn(sources.design, '## 2. Color Palette & Roles').slice(0, 7).map(row => {
      const color = row[2]?.match(/#[\da-f]{6}\b/i)?.[0]
      return color ? `<span class="swatch" style="background:${color}" role="img" aria-label="${escape(row[0])}: ${color}" title="${escape(row[0])}: ${color}"></span>` : ''
    }).join('')
    const typeSummary = tableIn(sources.design, '### Hierarchy').filter(row => /Body and links|Homepage main heading/.test(row[0])).map(row => `<div><dt>${escape(row[0])}</dt><dd>${escape(row[2])} / ${escape(row[4])}<br>${escape(row[3])} weight</dd></div>`).join('')
    const study = fill(studyTemplate, {
      title: escape(item.title), style: escape(item.style), source: escape(item.source),
      design: url + item.files.design, prompt: url + item.files.prompt, example: url + item.preview,
      tabs, panels,
      contextJson: JSON.stringify(sources.prompt).replace(/</g, '\\u003c'),
    })
    const workspace = fill(collectionTemplate, {
      study, count: catalog.length, traits: tags, style: escape(item.style), font: escape(item.font),
      description: escape(item.description), palette, typeSummary, layoutSummary: layoutSummary(sources.design),
      downloads: Object.values(item.files).map(file => `<a href="${url}${escape(file)}" download>${escape(file)} ↓</a>`).join(''),
      navigation: catalog.map(entry => `<a class="design-list-item${entry.id === item.id ? ' is-active' : ''}" href="/design-systems/${escape(entry.id)}/DESIGN-preview.html"${entry.id === item.id ? ' aria-current="page"' : ''}>${escape(entry.title)}</a>`).join(''),
    })
    const html = fill(layout, {
      ...shared, title: escape(item.title + ' design system'), description: escape(item.description),
      content: workspace, styleVersion, scriptVersion,
    })
    defaultStudy ??= html
    await writeFile(`${output}/${folder}/DESIGN-preview.html`, html)
  }
  await writeFile(`${output}/design-systems.html`, defaultStudy)
}
