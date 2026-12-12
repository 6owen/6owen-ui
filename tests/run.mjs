import { spawnSync } from 'node:child_process'
import { mkdtemp, readdir, rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import { build } from 'esbuild'
import { buildSite } from '../build/site.mjs'

// Keep WebGL doubles local to the suites exercising lifecycle and failure paths.
const mocks = {
  'brickyard-footer': [/brickyard-footer\/scene\.js$/, 'brickyard-scene'],
  'distortion-footer': [/^\.\/effect$/, 'distortion-effect'],
  'sticker-forge': [/\/sticker-forge\/sticker-forge$/, 'sticker-forge-runtime'],
  'metal-badge-lifecycle': [/^three$/, 'metal-badge-renderer', /ui\/metal-badge(?:\.tsx|\/runtime\.ts)$/],
}

const suites = new Map((await readdir('tests')).filter(file => /\.test\.(tsx|mjs)$/.test(file))
  .map(file => [file.split('.test.')[0], 'tests/' + file]))
const requested = process.argv.slice(2)
const names = requested.length ? requested : [...suites.keys()]
for (const name of names) if (!suites.has(name)) throw new Error(`Unknown test suite: ${name}`)

// Artifact tests always exercise a fresh deployment, even in a clean checkout.
const published = ['site', 'site-footer', 'design-systems', 'preview-loading', 'template-landing-page', 'winkfold', 'lizhi-cd', 'registry']
if (names.some(name => published.includes(name))) await buildSite()

const temp = await mkdtemp('tests/.run-')
try {
  const files = await Promise.all(names.map(async name => {
    const file = suites.get(name)
    if (file.endsWith('.mjs')) return file
    const outfile = `${temp}/${name}.test.mjs`
    await build({
      entryPoints: [file], outfile, bundle: true, packages: 'external', platform: 'node',
      format: 'esm', jsx: 'automatic', loader: { '.css': 'text' },
      banner: { js: `import "${new URL('./dom.mjs', import.meta.url)}"` },
      logOverride: { 'ignored-bare-import': 'silent' },
      plugins: mocks[name] ? [{
        name: 'test-mock',
        setup(build) {
          const [filter, mock, importer] = mocks[name]
          build.onResolve({ filter }, args => {
            if (!importer || importer.test(args.importer)) return { path: resolve(`tests/mocks/${mock}.ts`) }
          })
        },
      }] : [],
    })
    return outfile
  }))
  const result = spawnSync(process.execPath, ['--test', '--test-concurrency=3', ...files], { stdio: 'inherit' })
  if (result.error) throw result.error
  process.exitCode = result.status ?? 1
} finally {
  await rm(temp, { recursive: true, force: true })
}
