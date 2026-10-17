import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'

const output = 'node_modules/.cache/6owen-oneko.test.mjs'
await build({ entryPoints: ['tests/oneko.test.tsx'], outfile: output, bundle: true, packages: 'external', platform: 'node', format: 'esm', jsx: 'automatic', loader: { '.css': 'text' } })
execFileSync(process.execPath, ['--import', './tests/composer-dom.mjs', output], { stdio: 'inherit' })
