import { build } from 'esbuild'
import { readFile, mkdir, writeFile, rm } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { resolve, dirname, extname } from 'node:path'

const catalog = JSON.parse(await readFile('components/catalog.json', 'utf8'))
const identifiers = new Set()
for (const item of catalog) {
  if (!/^[a-z][a-z0-9-]*$/.test(item.id) || !item.category || !item.title) throw new Error(`Invalid catalog entry: ${item.id}`)
  if (item.registryType && !['registry:ui', 'registry:block'].includes(item.registryType)) throw new Error(`Invalid registry type: ${item.id}`)
  for (const key of [item.id, ...(item.aliases || [])]) {
    if (identifiers.has(key)) throw new Error(`Duplicate component id or alias: ${key}`)
    identifiers.add(key)
  }
}
if (!catalog.length) throw new Error('The component catalog is empty.')
await mkdir('assets/components', { recursive: true })
await mkdir('r', { recursive: true })
await rm('assets/components/chunks', { recursive: true, force: true })
await rm('assets/components/source', { recursive: true, force: true })
await rm('assets/components/media', { recursive: true, force: true })
await mkdir('assets/components/source', { recursive: true })
await mkdir('assets/components/media', { recursive: true })
const byId = {}
const aliases = {}
const imports = ['import { mountPreviews } from "./components/preview/mount";']
const previews = []
const previewModules = new Map()
const media = new Map()
function externalizeMedia(source) {
  return source.replace(/data:((?:image|font|application)\/[\w.+-]+);base64,([A-Za-z0-9+/=]{1024,})/g, (original, mime, encoded) => {
    const extensions = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif', 'image/avif': 'avif', 'image/svg+xml': 'svg', 'font/woff': 'woff', 'font/woff2': 'woff2', 'font/ttf': 'ttf', 'font/otf': 'otf', 'application/font-woff': 'woff', 'application/font-woff2': 'woff2', 'application/x-font-ttf': 'ttf', 'application/x-font-opentype': 'otf' }
    if (!extensions[mime]) return original
    const bytes = Buffer.from(encoded, 'base64')
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 20)
    const file = `${hash}.${extensions[mime]}`
    media.set(file, bytes)
    return `/assets/components/media/${file}`
  })
}
const componentSourcePlugin = { name: 'component-source', setup(build) {
  build.onLoad({ filter: /\.(tsx?|jsx?|json|css)$/ }, async args => {
    if (!args.path.startsWith(resolve('components') + '/')) return
    const loader = extname(args.path).slice(1)
    return { contents: externalizeMedia(await readFile(args.path, 'utf8')), loader: loader === 'css' ? 'text' : loader, resolveDir: dirname(args.path) }
  })
} }
for (const [index, item] of catalog.entries()) {
  const css = await readFile(item.stylesheet, 'utf8')
  const react = await readFile(item.component, 'utf8')
  const source = JSON.stringify({ css, react })
  const sourceHash = createHash('sha256').update(source).digest('hex').slice(0, 12)
  const sourceFile = `assets/components/source/${item.id}-${sourceHash}.json`
  await writeFile(sourceFile, source + '\n')
  byId[item.id] = { name: item.title, category: item.category, subcategory: item.subcategory, description: item.description, source: item.source, stack: item.stack, sourceFile, usage: item.usage, vars: [], registry: `r/${item.id}.json` }
  for (const alias of item.aliases || []) aliases[alias] = item.id
  const cssPath = `assets/components/${item.id}.css`
  execFileSync(process.execPath, ['node_modules/@tailwindcss/cli/dist/index.mjs', '-i', '-', '-o', cssPath, '--minify'], {
    input: `@import "tailwindcss" source("./components");\n@source not "./components/ui/pixel-cat";\n@source not "./components/ui/sticker-forge";\n@source not "./components/ui/metal-badge";\n@source not "./components/ui/template-landing-page";\n@source not "./components/ui/winkfold-template";\n@source not "./components/ui/studio-landing-template";\n@source not "./components/ui/brickyard-footer";\n@source not "./components/ui/distortion-footer";\n@source not "./components/ui/frosted-folder-lookbook*";\n@import "./${item.previewStylesheet || item.stylesheet}";\n`,
    stdio: ['pipe', 'inherit', 'inherit'],
  })
  await writeFile(cssPath, externalizeMedia(await readFile(cssPath, 'utf8')))
  previewModules.set(item.id, `import Preview from ${JSON.stringify('./' + item.preview)};\nimport css from ${JSON.stringify('./' + cssPath)};\nexport { Preview, css };`)
  previews.push(`${JSON.stringify(item.id)}: () => import(${JSON.stringify('component-preview:' + item.id)})`)
  const files = await Promise.all(item.files.map(async file => ({ ...file, content: await readFile(file.path, 'utf8') })))
  await writeFile(`r/${item.id}.json`, JSON.stringify({
    $schema: 'https://ui.shadcn.com/schema/registry-item.json', name: item.id, type: item.registryType || 'registry:ui', title: item.title,
    description: item.description, dependencies: item.dependencies, files,
  }, null, 2) + '\n')
}
await build({
  stdin: { contents: imports.join('\n') + `\nmountPreviews({${previews.join(',')}});`, resolveDir: process.cwd(), loader: 'tsx' },
  outdir: 'assets/components', entryNames: 'preview', chunkNames: 'chunks/[name]-[hash]', format: 'esm', splitting: true,
  bundle: true, minify: true, jsx: 'automatic', loader: { '.css': 'text' },
  plugins: [{ name: 'component-previews', setup(build) {
    build.onResolve({ filter: /^component-preview:/ }, args => ({ path: args.path.slice('component-preview:'.length), namespace: 'component-preview' }))
    build.onLoad({ filter: /.*/, namespace: 'component-preview' }, args => ({ contents: previewModules.get(args.path), resolveDir: process.cwd(), loader: 'tsx' }))
  } }, componentSourcePlugin],
  supported: { 'template-literal': false },
  define: { 'process.env.NODE_ENV': '"production"' }, logOverride: { 'ignored-bare-import': 'silent' },
})
// Complete page templates keep fixed navigation, media queries and portals in their own document.
for (const item of catalog.filter(item => item.previewDocument)) {
  const prefix = `assets/components/${item.id}-document`
  const pack = item.previewDocument.assetPack
  if (pack) execFileSync(process.execPath, [pack.script, pack.source, pack.target], { stdio: 'inherit' })
  const tailwind = item.previewDocument.ownsTailwind ? '' : '@import "tailwindcss" source(none);\n'
  execFileSync(process.execPath, ['node_modules/@tailwindcss/cli/dist/index.mjs', '-i', '-', '-o', `${prefix}.css`, '--minify'], {
    input: `${tailwind}@import "./${item.stylesheet}";\n`,
    stdio: ['pipe', 'inherit', 'inherit'],
  })
  await writeFile(`${prefix}.css`, externalizeMedia(await readFile(`${prefix}.css`, 'utf8')))
  await build({
    entryPoints: [item.previewDocument.entry], outfile: `${prefix}.js`, bundle: true, minify: true,
    alias: { react: resolve('node_modules/react'), 'react-dom': resolve('node_modules/react-dom') },
    format: 'esm', jsx: 'automatic', loader: { '.css': 'text' }, plugins: [componentSourcePlugin],
    define: { 'process.env.NODE_ENV': '"production"' }, logOverride: { 'ignored-bare-import': 'silent' },
  })
  const version = createHash('sha256').update(await readFile(`${prefix}.js`)).update(await readFile(`${prefix}.css`)).digest('hex').slice(0, 12)
  const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
  const documentPath = `assets/components/${item.id}.html`
  await writeFile(documentPath, `<!doctype html>\n<html lang="${escapeHTML(item.previewDocument.lang || 'en')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${escapeHTML(item.title)}</title><link rel="stylesheet" href="./${item.id}-document.css?v=${version}"></head><body><div id="root"></div><script type="module" src="./${item.id}-document.js?v=${version}"></script></body></html>\n`)
  byId[item.id].previewUrl = `/${documentPath}`
}
await Promise.all([...media].map(([file, bytes]) => writeFile(`assets/components/media/${file}`, bytes)))
const catalogClient = await build({ entryPoints: ['components/catalog-client.ts'], bundle: true, write: false, minify: true, format: 'iife' })
await writeFile('assets/components/catalog.js', 'window.ComponentCatalog = ' + JSON.stringify({ byId, aliases }) + ';\n' + catalogClient.outputFiles[0].text)
await writeFile('r/registry.json', JSON.stringify({
  $schema: 'https://ui.shadcn.com/schema/registry.json', name: '6owen-ui', homepage: 'https://github.com/6owen/6owen-ui',
  items: catalog.map(item => ({ name: item.id, type: item.registryType || 'registry:ui', title: item.title, description: item.description, dependencies: item.dependencies, files: item.files })),
}, null, 2) + '\n')

const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const categoryId = value => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const categoryOrder = [
  'Template', 'Page Sections', 'Controls', 'Chat', 'Cards & Profiles', 'Gallery & Media',
  'Books & Shelves', 'Background', 'Cursor', 'Stickers & Badges', 'Mockup',
]
// Keep the original catalog sequence for the Newest/Oldest sort options.
const cardsByCategory = Map.groupBy(catalog.map((item, index) => ({ ...item, sequence: index + 1 })), item => item.category)
cardsByCategory.get('Template')?.sort((a, b) =>
  Number(b.subcategory === 'Landing Page') - Number(a.subcategory === 'Landing Page'))
const categories = [...new Set([...categoryOrder, ...cardsByCategory.keys()])].filter(category => cardsByCategory.has(category))
const displayCatalog = categories.flatMap(category => cardsByCategory.get(category))
const skillReference = [
  '# 6owen-ui component catalog',
  '',
  'Each entry gives the registry ID, the named React export, and a short description.',
]
for (const category of categories) {
  skillReference.push('', `## ${category}`, '')
  for (const item of cardsByCategory.get(category)) {
    skillReference.push(`- \`${item.id}\` → \`${item.exportName}\` — ${item.description}`)
  }
}
await mkdir('skills/6owen-ui/references', { recursive: true })
await writeFile('skills/6owen-ui/references/catalog.md', skillReference.join('\n') + '\n')
const assetVersions = Object.fromEntries(await Promise.all(['catalog.js', 'preview.js'].map(async name => [
  name, createHash('sha256').update(await readFile(`assets/components/${name}`)).digest('hex').slice(0, 12),
])))
function renderCard(item, compact) {
  return `
      <article class="card" data-proto-card data-category="${escape(item.category)}" data-cat="${escape(categoryId(item.category))}"${item.subcategory ? ` data-subcategory="${escape(item.subcategory)}" data-subcat="${escape(categoryId(item.subcategory))}"` : ''} data-seq="${item.sequence}">
        <div class="card-stage"><div data-component-preview="${escape(item.id)}"${compact ? ' data-compact' : ''}></div></div>
        <div class="card-meta"><div class="card-title">${escape(item.title)}</div><div class="card-subtitle">${escape(item.description)}</div></div>
        <button type="button" class="card-copy" aria-label="Copy ${escape(item.title)} code" data-copy-key="${escape(item.id)}">
          <svg class="icon-copy" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        </button>
      </article>`
}
for (const page of ['index.html', 'detail.html']) {
  let html = await readFile(page, 'utf8')
  html = html.replace(/assets\/components\/(catalog\.js|preview\.js)(?:\?v=[a-z0-9]+)?/g, (_, name) => `assets/components/${name}?v=${assetVersions[name]}`)
  html = html.replace(/<script(?: defer| type="module")? src="(assets\/components\/preview\.js[^\"]*)"><\/script>/, '<script type="module" src="$1"></script>')
  const cards = /(<section class="cards"[^>]*>)[\s\S]*?(<\/section>)/
  if (!cards.test(html)) throw new Error(`Missing cards container in ${page}`)
  html = html.replace(cards, (_, open, close) => open + displayCatalog.map(item => renderCard(item, page === 'index.html')).join('\n') + '\n    ' + close)
  if (page === 'index.html') {
    const filterLabels = [categories[0], 'All', ...categories.slice(1)]
    const filters = filterLabels.map(category => `<button type="button" class="cards-filter" data-filter="${escape(categoryId(category))}" data-active="${category === 'All'}" role="tab" aria-selected="${category === 'All'}"><span class="cards-filter-label">${escape(category)}</span></button>`).join('\n        ')
    html = html.replace(/(<div class="cards-filters"[^>]*>)[\s\S]*?(<\/div>)/, (_, open, close) => open + '\n        ' + filters + '\n      ' + close)
    const subfilterGroups = [
      { category: 'Template', all: 'All templates' },
      { category: 'Background', all: 'All backgrounds' },
    ].map(({ category, all }) => {
      const key = categoryId(category)
      const subcategories = [...new Set((cardsByCategory.get(category) || []).map(item => item.subcategory).filter(Boolean))]
      if (!subcategories.length) return ''
      const buttons = [all, ...subcategories].map((label, index) =>
        `<button type="button" class="cards-subfilter" data-subfilter="${index === 0 ? 'all' : escape(categoryId(label))}" aria-pressed="${index === 0}">${escape(label)}</button>`
      ).join('\n      ')
      return `    <div class="cards-subfilters" id="${key}-filters" data-subfilters-for="${key}" role="group" aria-label="${escape(category)} type" hidden>\n      ${buttons}\n    </div>`
    }).filter(Boolean).join('\n')
    html = html.replace(/<!-- catalog-subfilters:start -->[\s\S]*?<!-- catalog-subfilters:end -->/, `<!-- catalog-subfilters:start -->\n${subfilterGroups}\n    <!-- catalog-subfilters:end -->`)
  }
  if (page === 'detail.html') {
    html = html.replace(/(<h1 class="detail-title" id="detail-title">)[\s\S]*?(<\/h1>)/, (_, open, close) => open + escape(displayCatalog[0].title) + close)
    html = html.replace(/(<p class="detail-sub" id="detail-sub">)[\s\S]*?(<\/p>)/, (_, open, close) => open + escape(displayCatalog[0].description) + close)
    const docs = displayCatalog.map(item => `<div class="skill-section"><h2 class="skill-section-title">${escape(item.title)}</h2><div class="skill-command"><div class="skill-code-row"><code data-registry-install="${escape(item.id)}">npx shadcn@latest add http://127.0.0.1:4173/r/${escape(item.id)}.json</code></div></div><p class="skill-section-note"><code>import { ${escape(item.exportName)} } from "@/components/ui/${escape(item.id)}"</code></p><p class="skill-section-note"><code>${escape(item.usage)}</code></p>${item.setup ? `<p class="skill-section-note">${escape(item.setup)}</p>` : ""}<p class="skill-section-note"><a href="?t=${escape(item.id)}">Preview and source code</a> · <a href="${escape(item.source)}" target="_blank" rel="noreferrer">Original reference</a></p></div>`).join('\n')
    html = html.replace(/<!-- catalog-install:start -->[\s\S]*?<!-- catalog-install:end -->/, '<!-- catalog-install:start -->\n' + docs + '\n<!-- catalog-install:end -->')
  }
  await writeFile(page, html)
}
console.log(`Built ${catalog.length} component styles from components/catalog.json.`)
