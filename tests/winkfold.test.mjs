import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import { build } from 'esbuild'
import { installBlock } from './install.mjs'

test('Winkfold installs with portable JS, CSS, assets and license notices', async (t) => {
  const temp = await installBlock(t, 'winkfold-template')
  const output = await build({
    entryPoints: [resolve(temp, 'components/ui/winkfold-template.tsx')],
    write: false,
    bundle: true,
    platform: 'browser',
    format: 'esm',
    jsx: 'automatic',
    loader: { '.css': 'empty' },
  })
  assert.ok(output.outputFiles[0].text.includes('data:image/svg+xml;base64,'))
  assert.ok(!output.outputFiles[0].text.includes('next/navigation'))
  assert.ok(!output.outputFiles[0].text.includes('/api/sponsor-checkout'))
  await writeFile(resolve(temp, 'input.css'), '@import "./components/ui/winkfold-template.css";\n')
  execFileSync(
    process.execPath,
    [
      resolve('node_modules/@tailwindcss/cli/dist/index.mjs'),
      '-i',
      resolve(temp, 'input.css'),
      '-o',
      resolve(temp, 'output.css'),
      '--minify',
    ],
    { stdio: 'pipe' },
  )
  const css = await readFile(resolve(temp, 'output.css'), 'utf8')
  assert.ok(css.includes('data:font/woff2;base64,'))
  assert.ok(css.includes('.wf-hero') && css.includes('.wf-lib-grid'))
  for (const notice of ['LICENSE.md', 'NOTICE.md', 'QUICKSAND-LICENSE.md', 'INTER-LICENSE.md', 'CAVEAT-LICENSE.md']) {
    assert.ok((await readFile(resolve(temp, 'components/ui/winkfold-template', notice), 'utf8')).length > 100)
  }
})
