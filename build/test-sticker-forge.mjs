import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'

const output = 'node_modules/.cache/6owen-sticker-forge.test.mjs'
await build({
  entryPoints: ['tests/sticker-forge.test.tsx'], outfile: output, bundle: true, packages: 'external',
  platform: 'node', format: 'esm', jsx: 'automatic', loader: { '.css': 'empty' },
  plugins: [{ name: 'sticker-test-runtime', setup(build) {
    build.onResolve({ filter: /\/sticker-forge\/sticker-forge$/ }, () => ({ path: resolve('tests/sticker-forge-runtime.mock.ts') }))
  } }],
})
execFileSync(process.execPath, ['--import', './tests/composer-dom.mjs', output], { stdio: 'inherit' })
