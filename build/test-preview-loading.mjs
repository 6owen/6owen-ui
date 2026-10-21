import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'
import { rm } from 'node:fs/promises'

const output = 'node_modules/.cache/6owen-preview-loading.test.mjs'
try {
  await build({ entryPoints: ['tests/preview-loading.test.tsx'], outfile: output, bundle: true, packages: 'external', platform: 'node', format: 'esm', jsx: 'automatic', loader: { '.css': 'text' }, logOverride: { 'ignored-bare-import': 'silent' } })
  execFileSync(process.execPath, ['--import', './tests/composer-dom.mjs', output], { stdio: 'inherit' })
} finally { await rm(output, { force: true }) }
