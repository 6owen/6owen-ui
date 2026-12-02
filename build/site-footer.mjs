import { build } from 'esbuild'
import { readFile, writeFile, mkdir, mkdtemp, rm, glob } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { createHash } from 'node:crypto'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

const content = JSON.parse(await readFile('components/site/footer-content.json', 'utf8'))
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const directory = 'assets/site-footer'
await rm(directory, { recursive: true, force: true })
await mkdir(directory, { recursive: true })
await build({
  entryPoints: ['components/site/footer-bootstrap.ts'], outdir: directory, entryNames: 'footer', chunkNames: '[name]-[hash]',
  bundle: true, splitting: true, format: 'esm', minify: true, jsx: 'automatic',
  supported: { 'template-literal': false },
  define: { 'process.env.NODE_ENV': '"production"' },
})
// Keep the shared stylesheet small and cache the local font as a separate file.
const fonts = new Map()
let stylesheet = await readFile(`${directory}/footer.css`, 'utf8')
stylesheet = stylesheet.replace(/data:font\/woff2;base64,([A-Za-z0-9+/=]+)/g, (_, encoded) => {
  const bytes = Buffer.from(encoded, 'base64')
  const name = `font-${createHash('sha256').update(bytes).digest('hex').slice(0, 16)}.woff2`
  fonts.set(name, bytes)
  return `./${name}`
})
await writeFile(`${directory}/footer.css`, stylesheet)
for (const [name, bytes] of fonts) await writeFile(`${directory}/${name}`, bytes)
// The entry stylesheet already contains all dynamic component styles.
for await (const file of glob(`${directory}/*.css`)) if (file !== `${directory}/footer.css`) await rm(file)
// Compile the actual React footer for HTML output, keeping links available before JavaScript loads.
const temporary = await mkdtemp(resolve('build/.site-footer-'))
let renderFooter
try {
  const file = join(temporary, 'render.mjs')
  await build({ entryPoints: ['components/site/footer.tsx'], outfile: file, bundle: true, packages: 'external',
    platform: 'node', format: 'esm', jsx: 'automatic', loader: { '.css': 'empty' }, logLevel: 'silent' })
  const { SiteFooter } = await import(pathToFileURL(file).href)
  renderFooter = tagline => renderToString(createElement(SiteFooter, { tagline }))
} finally { await rm(temporary, { recursive: true, force: true }) }
const versions = Object.fromEntries(await Promise.all(['footer.js', 'footer.css'].map(async name => [name,
  createHash('sha256').update(await readFile(`${directory}/${name}`)).digest('hex').slice(0, 12),
])))
const assets = `<link rel="stylesheet" href="/assets/site-footer/footer.css?v=${versions['footer.css']}" data-site-footer-asset>\n<script type="module" src="/assets/site-footer/footer.js?v=${versions['footer.js']}" data-site-footer-asset></script>`
const pages = ['index.html', 'detail.html', 'design-systems.html']
for await (const page of glob('design-systems/*/DESIGN-preview.html')) pages.push(page)
for (const page of pages) {
  let html = await readFile(page, 'utf8')
  const tagline = page === 'index.html' || page === 'detail.html' ? content.tagline : content.studyTagline
  const footer = `<!-- site-footer:start -->\n<div class="site-footer-host" data-site-footer data-site-footer-tagline="${escape(tagline)}">${renderFooter(tagline)}</div>\n<!-- site-footer:end -->`
  const marker = /<!-- site-footer:start -->[\s\S]*?<!-- site-footer:end -->/
  if (marker.test(html)) html = html.replace(marker, footer)
  else {
    const original = /<footer class="footer">[\s\S]*?<\/footer>/
    if (!original.test(html)) throw new Error(`Missing site footer in ${page}`)
    html = html.replace(original, footer)
  }
  html = html.replace(/<(?:link|script)\b[^>]*data-site-footer-asset[^>]*>(?:<\/script>)?\s*/g, '')
  html = html.replace('</head>', `${assets}\n</head>`)
  await writeFile(page, html)
}
console.log(`Built shared Brickyard site footer on ${pages.length} pages.`)
