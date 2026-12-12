import { compile, optimize } from '@tailwindcss/node'
import { Scanner } from '@tailwindcss/oxide'
import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { extname, relative, resolve, sep } from 'node:path'
import { bundle, escape, hash, read } from './shared.mjs'

const extensions = {
  'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif',
  'image/avif': 'avif', 'image/svg+xml': 'svg', 'font/woff': 'woff', 'font/woff2': 'woff2',
  'font/ttf': 'ttf', 'font/otf': 'otf', 'application/font-woff': 'woff',
  'application/font-woff2': 'woff2', 'application/x-font-ttf': 'ttf', 'application/x-font-opentype': 'otf',
}

function previewMedia() {
  const files = new Map()
  function externalize(source) {
    return source.replace(/data:((?:image|font|application)\/[\w.+-]+);base64,([A-Za-z0-9+/=]{1024,})/g, (original, mime, encoded) => {
      if (!extensions[mime]) return original
      const bytes = Buffer.from(encoded, 'base64')
      const name = `${hash(bytes, 20)}.${extensions[mime]}`
      files.set(name, bytes)
      return '/assets/components/media/' + name
    })
  }
  const plugin = {
    name: 'component-source',
    setup(build) {
      const components = resolve('components') + sep
      build.onLoad({ filter: /\.(tsx?|jsx?|json|css)$/ }, async ({ path }) => {
        if (!path.startsWith(components)) return
        const loader = extname(path).slice(1)
        return { contents: externalize(await read(path)), loader: loader === 'css' ? 'text' : loader }
      })
    },
  }
  return { externalize, files, plugin }
}

// Scan the local modules actually imported by each preview, including shared controls.
// Standalone templates additionally declare their own @source paths.
async function previewStyles(catalog) {
  const entries = catalog.flatMap(item => item.previewDocument?.entry ? [item.preview, item.previewDocument.entry] : [item.preview])
  const { metafile } = await build({
    entryPoints: entries, outdir: 'previews', write: false, metafile: true,
    bundle: true, packages: 'external', jsx: 'automatic', loader: { '.css': 'empty' },
  })
  const sources = new Map(Object.values(metafile.outputs).map(output => [
    output.entryPoint, Object.keys(output.inputs).filter(path => /\.[jt]sx?$/.test(path)).map(pattern => ({ base: process.cwd(), pattern, negated: false })),
  ]))
  return async (item, standalone = false) => {
    const document = standalone ? item.previewDocument : undefined
    const stylesheet = document ? item.stylesheet : item.previewStylesheet ?? item.stylesheet
    const tailwind = document?.ownsTailwind ? '' : '@import "tailwindcss" source(none);\n'
    const compiler = await compile(`${tailwind}@import "./${stylesheet}";`, { base: process.cwd(), onDependency() {} })
    const inputs = sources.get(document?.entry ?? item.preview)
    const candidates = new Scanner({ sources: [...inputs, ...compiler.sources] }).scan()
    return optimize(compiler.build(candidates), { minify: true }).code
  }
}

const options = { loader: { '.css': 'text' }, logOverride: { 'ignored-bare-import': 'silent' } }

export async function buildPreviews(output, catalog) {
  const directory = `${output}/assets/components`
  await mkdir(`${directory}/media`, { recursive: true })
  const media = previewMedia()
  const styles = await previewStyles(catalog)
  const modules = new Map()
  for (const item of catalog) {
    const css = media.externalize(await styles(item))
    await writeFile(`${directory}/${item.id}.css`, css)
    modules.set(item.id, `export { default as Preview } from ${JSON.stringify('./' + item.preview)};
      export const css = ${JSON.stringify(css)};`)
  }
  const imports = catalog.map(({ id }) => `"${id}": () => import("component-preview:${id}")`)
  const previews = {
    name: 'component-previews',
    setup(build) {
      build.onResolve({ filter: /^component-preview:/ }, args => ({
        path: args.path.slice('component-preview:'.length), namespace: 'component-preview',
      }))
      build.onLoad({ filter: /.*/, namespace: 'component-preview' }, args => ({
        contents: modules.get(args.path), resolveDir: process.cwd(),
      }))
    },
  }
  await bundle({
    ...options, outdir: directory, entryNames: 'preview', chunkNames: 'chunks/[name]-[hash]',
    splitting: true, plugins: [previews, media.plugin],
    stdin: {
      contents: `import { mountPreviews } from "./components/preview/mount"; mountPreviews({${imports.join(',')}});`,
      resolveDir: process.cwd(),
    },
  })

  // Fixed navigation, document-level styles and portals require their own document.
  for (const item of catalog.filter(item => item.previewDocument)) {
    const { id, previewDocument: page } = item
    const prefix = `${directory}/${id}-document`
    const pack = page.assetPack
    if (pack) {
      const target = resolve(output, pack.target)
      if (!target.startsWith(resolve(directory) + sep)) throw new Error(`Invalid media destination: ${pack.target}`)
      execFileSync(process.execPath, [pack.script, pack.source, target], { stdio: 'inherit' })
      // A static template already contains its own document, styles and application bundle.
      if (!page.entry) {
        const html = await read(resolve(target, 'index.html'))
        const base = relative(directory, target).split(sep).join('/')
        await writeFile(`${directory}/${id}.html`, html.replace('<head>', `<head>
    <base href="./${escape(base)}/">
    <meta name="robots" content="noindex">`))
        continue
      }
    }
    const css = media.externalize(await styles(item, true))
    await writeFile(prefix + '.css', css)
    await bundle({
      ...options, entryPoints: [page.entry], outfile: prefix + '.js', plugins: [media.plugin],
      alias: { react: resolve('node_modules/react'), 'react-dom': resolve('node_modules/react-dom') },
    })
    const version = hash(Buffer.concat([await readFile(prefix + '.js'), Buffer.from(css)]))
    await writeFile(`${directory}/${id}.html`, `<!doctype html>
<html lang="${escape(page.lang || 'en')}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>${escape(item.title)}</title>
  <link rel="stylesheet" href="./${id}-document.css?v=${version}">
</head>
<body><div id="root"></div><script type="module" src="./${id}-document.js?v=${version}"></script></body>
</html>
`)
  }
  await Promise.all([...media.files].map(([file, bytes]) => writeFile(`${directory}/media/${file}`, bytes)))
}
