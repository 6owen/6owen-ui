import { readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'

const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const fill = (template, values) => template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
  if (!(key in values)) throw new Error(`Missing template value: ${key}`)
  return values[key]
})
const catalog = JSON.parse(await readFile('design-systems/catalog.json', 'utf8'))
const ids = new Set()
for (const item of catalog) {
  if (!/^[a-z][a-z0-9-]*$/.test(item.id) || ids.has(item.id)) throw new Error(`Invalid or duplicate design system id: ${item.id}`)
  ids.add(item.id)
  for (const key of ['title', 'style', 'description', 'font']) {
    if (typeof item[key] !== 'string' || !item[key].trim()) throw new Error(`Missing ${key}: ${item.id}`)
  }
  if (!/^https:\/\//.test(item.source)) throw new Error(`Invalid source URL: ${item.id}`)
  if (!Array.isArray(item.traits) || !item.traits.every(value => typeof value === 'string')) throw new Error(`Invalid traits: ${item.id}`)
  for (const key of ['design', 'prompt']) {
    if (!/^[\w.-]+\.md$/.test(item.files?.[key])) throw new Error(`Invalid ${key} filename: ${item.id}`)
  }
  if (!/^(?:[a-z0-9-]+\/)*[a-z0-9-]+\.html$/i.test(item.preview)) throw new Error(`Invalid preview filename: ${item.id}`)
  await readFile(`design-systems/${item.id}/${item.preview}`, 'utf8')
}
if (!catalog.length) throw new Error('The design systems catalog is empty.')

const [collectionTemplate, studyTemplate, home] = await Promise.all([
  readFile('build/templates/design-systems.html', 'utf8'),
  readFile('build/templates/design-system.html', 'utf8'),
  readFile('index.html', 'utf8'),
])
const brand = home.match(/<a class="brand"[\s\S]*?<\/a>/)?.[0]
if (!brand) throw new Error('Missing shared site brand.')
const versions = Object.fromEntries(await Promise.all(['design-systems.css', 'design-systems.js'].map(async name => [
  name, createHash('sha256').update(await readFile(`assets/${name}`)).digest('hex').slice(0, 12),
])))

function shell(title, description, content) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>${escape(title)} — 6owen-ui</title>
  <meta name="description" content="${escape(description)}">
  <link rel="icon" href="/assets/6owen-mark.svg" type="image/svg+xml">
  <script>try{var p=localStorage.getItem('6owen-ui:theme');document.documentElement.dataset.theme=(p==='dark'||p==='light')?p:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch{document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}</script>
  <link rel="stylesheet" href="/assets/design-systems.css?v=${versions['design-systems.css']}">
  <script type="module" src="/assets/design-systems.js?v=${versions['design-systems.js']}"></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="app">
    <header class="site-nav"><div class="site-nav-left">${brand}<nav class="site-nav-menu" aria-label="Primary"><a class="nav-pill" href="/detail.html">Components</a><a class="nav-pill" aria-current="page" href="/design-systems.html">Design Systems</a><a class="nav-pill" href="/detail.html?doc=introduction">Docs</a></nav></div><div class="site-nav-right"><a class="nav-pill" href="https://github.com/6owen/6owen-ui" target="_blank" rel="noopener noreferrer">GitHub ↗</a><button type="button" class="theme-toggle" aria-label="Toggle light and dark theme">◐</button></div></header>
    <main id="main">${content}</main>
    <footer class="footer"><p>Collected, studied, and made personal.</p><nav aria-label="Footer"><a href="/detail.html">Components</a><a href="/design-systems.html">Design Systems</a><a href="https://github.com/6owen/6owen-ui" target="_blank" rel="noopener noreferrer">GitHub ↗</a></nav></footer>
  </div>
  <div class="toast" role="status" aria-live="polite" hidden></div>
</body>
</html>
`
}

// Tables are surfaced directly from the rulebook, not a separately maintained summary.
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
let defaultStudy
for (const item of catalog) {
  const folder = `design-systems/${item.id}`
  const sources = Object.fromEntries(await Promise.all(Object.entries(item.files).map(async ([key, name]) => [key, await readFile(`${folder}/${name}`, 'utf8')])))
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
    ...Object.fromEntries(Object.entries(item).filter(([, value]) => typeof value === 'string').map(([key, value]) => [key, escape(value)])),
    ...Object.fromEntries(Object.entries(item.files).map(([key, value]) => [key, url + escape(value)])),
    traits: tags, palette, typeSummary, layoutSummary: layoutSummary(sources.design), tabs, panels,
    example: url + escape(item.preview),
    contextJson: JSON.stringify(sources.prompt).replace(/</g, '\\u003c'),
  })
  const workspace = fill(collectionTemplate, {
    study, count: catalog.length, traits: tags, style: escape(item.style), font: escape(item.font),
    description: escape(item.description), palette, typeSummary, layoutSummary: layoutSummary(sources.design),
    downloads: Object.values(item.files).map(file => `<a href="${url}${escape(file)}" download>${escape(file)} ↓</a>`).join(''),
    navigation: catalog.map(entry => `<a class="design-list-item${entry.id === item.id ? ' is-active' : ''}" href="/design-systems/${escape(entry.id)}/DESIGN-preview.html"${entry.id === item.id ? ' aria-current="page"' : ''}>${escape(entry.title)}</a>`).join(''),
  })
  const html = shell(`${item.title} design system`, item.description, workspace)
  if (!defaultStudy) defaultStudy = html
  await writeFile(`${folder}/DESIGN-preview.html`, html)
}
await writeFile('design-systems.html', defaultStudy)

// Idempotent integration with the existing static component pages.
for (const page of ['index.html', 'detail.html']) {
  let html = await readFile(page, 'utf8')
  html = html.replace(/(<nav class="site-nav-menu"[^>]*>)([\s\S]*?)(<\/nav>)/, (_, open, body, close) => open + (body.includes('/design-systems.html') ? body : body.replace(/(<a[^>]*>Components<\/a>)/, '$1\n            <a class="nav-pill" href="/design-systems.html">Design Systems</a>')) + close)
  html = html.replace(/(<nav class="mobile-menu"[^>]*>)([\s\S]*?)(<\/nav>)/, (_, open, body, close) => open + (body.includes('/design-systems.html') ? body : body.replace('</ul>', '  <li><a class="mobile-menu-link" href="/design-systems.html">Design Systems</a></li>\n        </ul>')) + close)
  html = html.replace(/(<p class="footer-col-title">Library<\/p>)([\s\S]*?)(<\/div>)/, (_, open, body, close) => open + (body.includes('/design-systems.html') ? body : body + '            <a href="/design-systems.html">Design Systems</a>\n          ') + close)
  if (!html.includes('group: "Pages", label: "Design Systems"')) html = html.replace('var CMD_ITEMS = [', 'var CMD_ITEMS = [\n        { group: "Pages", label: "Design Systems", hint: "Prompts and design rules", href: "/design-systems.html", ic: "grid" },')
  html = html.replace('hint: "Prompts, design rules, and skills"', 'hint: "Prompts and design rules"')
  await writeFile(page, html)
}
console.log(`Built ${catalog.length} design systems from design-systems/catalog.json.`)
