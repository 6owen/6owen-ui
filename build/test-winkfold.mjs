import assert from 'node:assert/strict'
import { readFile, mkdir, writeFile, rm } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import { build } from 'esbuild'

// Reconstruct from the delivered registry, not from the source working directory.
const item = JSON.parse(await readFile('r/winkfold-template.json', 'utf8'))
const temp = resolve('node_modules/.cache/winkfold-install')
await rm(temp, { recursive: true, force: true })
try {
  assert.equal(item.type, 'registry:block')
  for (const file of item.files) {
    assert.equal(file.content, await readFile(file.path, 'utf8'), `stale registry: ${file.path}`)
    const destination = resolve(temp, file.target.replace(/^~\//, ''))
    assert.ok(destination.startsWith(temp + '/'))
    await mkdir(dirname(destination), { recursive: true })
    await writeFile(destination, file.content)
  }
  const output = await build({ entryPoints: [resolve(temp, 'components/ui/winkfold-template.tsx')], write: false, bundle: true, platform: 'browser', format: 'esm', jsx: 'automatic', loader: { '.css': 'empty' } })
  assert.ok(output.outputFiles[0].text.includes('data:image/svg+xml;base64,'))
  assert.ok(!output.outputFiles[0].text.includes('next/navigation'))
  assert.ok(!output.outputFiles[0].text.includes('/api/sponsor-checkout'))
  await writeFile(resolve(temp, 'input.css'), '@import "./components/ui/winkfold-template.css";\n')
  execFileSync(process.execPath, [resolve('node_modules/@tailwindcss/cli/dist/index.mjs'), '-i', resolve(temp, 'input.css'), '-o', resolve(temp, 'output.css'), '--minify'], { stdio: 'pipe' })
  const css = await readFile(resolve(temp, 'output.css'), 'utf8')
  assert.ok(css.includes('data:font/woff2;base64,'))
  assert.ok(css.includes('.wf-hero') && css.includes('.wf-lib-grid'))
  for (const notice of ['LICENSE.md', 'NOTICE.md', 'QUICKSAND-LICENSE.md', 'INTER-LICENSE.md', 'CAVEAT-LICENSE.md']) {
    assert.ok((await readFile(resolve(temp, 'components/ui/winkfold-template', notice), 'utf8')).length > 100)
  }
  console.log('Winkfold registry: source parity, independent JS/CSS build, portable assets and notices passed.')
} finally {
  await rm(temp, { recursive: true, force: true })
}
