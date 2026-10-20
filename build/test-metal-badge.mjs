import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'

const output = 'node_modules/.cache/6owen-metal-badge.test.mjs'
await build({ entryPoints: ['tests/metal-badge.test.tsx'], outfile: output, bundle: true, packages: 'external', platform: 'node', format: 'esm', jsx: 'automatic', loader: { '.css': 'empty' } })
execFileSync(process.execPath, ['--import', './tests/composer-dom.mjs', output], { stdio: 'inherit' })

const lifecycle = 'node_modules/.cache/6owen-metal-badge-lifecycle.test.mjs'
await build({ entryPoints: ['tests/metal-badge-lifecycle.test.tsx'], outfile: lifecycle, bundle: true, packages: 'external', platform: 'node', format: 'esm', jsx: 'automatic', loader: { '.css': 'empty' }, plugins: [{ name: 'test-webgl', setup(build) {
  build.onResolve({ filter: /^three$/ }, args => /components\/ui\/(metal-badge\.tsx|metal-badge\/runtime\.ts)$/.test(args.importer) ? { path: resolve('tests/metal-badge-renderer.mock.ts') } : undefined)
} }] })
execFileSync(process.execPath, ['--import', './tests/composer-dom.mjs', lifecycle], { stdio: 'inherit' })
