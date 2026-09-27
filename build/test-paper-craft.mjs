import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'

for (const suite of ['paper-book', 'paper-book-motion', 'grid-hero']) {
  const output = `node_modules/.cache/6owen-${suite}.test.mjs`
  await build({ entryPoints: [`tests/${suite}.test.tsx`], outfile: output, bundle: true, packages: 'external', platform: 'node', format: 'esm', jsx: 'automatic', loader: { '.css': 'empty' } })
  execFileSync(process.execPath, ['--import', './tests/composer-dom.mjs', output], { stdio: 'inherit' })
}
