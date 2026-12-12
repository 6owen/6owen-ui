import { build } from 'esbuild'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { bundle, escape, hash, readJson, version } from './shared.mjs'

async function footerMarkup() {
  const temporary = await mkdtemp(resolve('build/.site-footer-'))
  try {
    const file = join(temporary, 'render.mjs')
    await build({
      entryPoints: ['site/footer/footer.tsx'], outfile: file, bundle: true, packages: 'external',
      platform: 'node', format: 'esm', jsx: 'automatic', loader: { '.css': 'empty' },
    })
    const { SiteFooter } = await import(pathToFileURL(file).href)
    return tagline => {
      const html = renderToString(createElement(SiteFooter, { tagline }))
      return `<div class="site-footer-host" data-site-footer data-site-footer-tagline="${escape(tagline)}">${html}</div>`
    }
  } finally {
    await rm(temporary, { recursive: true, force: true })
  }
}

export async function buildFooter(output) {
  const directory = `${output}/assets/site-footer`
  await mkdir(directory, { recursive: true })
  const { outputFiles } = await bundle({
    entryPoints: ['site/footer/footer-bootstrap.ts'], outdir: directory, entryNames: 'footer',
    chunkNames: '[name]-[hash]', splitting: true, write: false,
  })
  for (const file of outputFiles) {
    if (!file.path.endsWith('.css')) {
      await writeFile(file.path, file.contents)
      continue
    }
    // The entry stylesheet already includes the dynamically imported scene styles.
    if (!file.path.endsWith('footer.css')) continue
    const fonts = new Map()
    const css = file.text.replace(/data:font\/woff2;base64,([A-Za-z0-9+/=]+)/g, (_, encoded) => {
      const bytes = Buffer.from(encoded, 'base64')
      const name = `font-${hash(bytes, 16)}.woff2`
      fonts.set(name, bytes)
      return './' + name
    })
    await writeFile(file.path, css)
    for (const [name, bytes] of fonts) await writeFile(join(directory, name), bytes)
  }

  const render = await footerMarkup()
  const content = await readJson('site/footer/footer-content.json')
  const css = await version(`${directory}/footer.css`)
  const js = await version(`${directory}/footer.js`)
  return {
    footer: render(content.tagline),
    studyFooter: render(content.studyTagline),
    footerAssets: `<link rel="stylesheet" href="/assets/site-footer/footer.css?v=${css}" data-site-footer-asset>
  <script type="module" src="/assets/site-footer/footer.js?v=${js}" data-site-footer-asset></script>`,
  }
}
