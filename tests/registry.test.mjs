import assert from 'node:assert/strict'
import { access, mkdtemp, readdir, rm } from 'node:fs/promises'
import { basename, resolve } from 'node:path'
import { build } from 'esbuild'
import { writeRegistryFiles } from './install.mjs'
import { test } from 'node:test'
import { organize } from '../build/catalog.mjs'
import { hash, read, readJson } from '../build/shared.mjs'

const catalog = await readJson('components/catalog.json')

test('reject ambiguous routes and registry paths before writing any files', () => {
  const [item, next] = catalog
  assert.throws(() => organize([]), /empty/)
  assert.throws(() => organize([item, item]), /duplicate/)
  assert.throws(() => organize([item, { ...next, aliases: [item.id] }]), /duplicate/)
  assert.throws(() => organize([{ ...item, aliases: ['../component'] }]), /Invalid/)
  assert.throws(() => organize([{ ...item, registryType: 'unknown' }]), /registry type/)
  const file = item.files[0]
  for (const files of [[file, file], [{ ...file, target: '~/../outside' }], [{ ...file, path: '/absolute' }]]) {
    assert.throws(() => organize([{ ...item, files }]), /registry file/)
  }
})

test('all registry entries and source panels reproduce their declared source files', async () => {
  const registry = await readJson('dist/r/registry.json')
  const metadata = (await read('dist/assets/components/catalog.js')).split('\n', 1)[0]
  const { byId, aliases } = JSON.parse(metadata.slice('window.ComponentCatalog = '.length, -1))
  const ids = catalog.map(item => item.id)
  assert.deepEqual(registry.items.map(item => item.name), ids)
  assert.deepEqual(Object.keys(byId).sort(), ids.toSorted())
  assert.deepEqual((await readdir('dist/r')).sort(), [...ids, 'registry'].map(id => id + '.json').sort())
  assert.equal((await readdir('dist/assets/components/source')).length, catalog.length)
  for (const [index, item] of catalog.entries()) {
    const entry = byId[item.id]
    const { $schema, files, ...installed } = await readJson(`dist/${entry.registry}`)
    assert.equal($schema, 'https://ui.shadcn.com/schema/registry-item.json')
    const expected = {
      name: item.id, type: item.registryType ?? 'registry:ui', title: item.title,
      description: item.description, dependencies: item.dependencies,
    }
    assert.deepEqual(installed, expected)
    assert.deepEqual(registry.items[index], { ...expected, files: item.files })
    assert.deepEqual(files.map(({ content, ...file }) => file), item.files)

    for (const alias of item.aliases ?? []) assert.equal(aliases[alias], item.id)
    const source = await read(`dist/${entry.sourceFile}`)
    assert.equal(entry.sourceFile, `assets/components/source/${item.id}-${hash(source.trimEnd())}.json`)
    const { css, react } = JSON.parse(source)
    assert.ok(css === await read(item.stylesheet), item.stylesheet)
    assert.ok(react === await read(item.component), item.component)
    await access(`dist/assets/components/${item.id}.css`)
    if (item.previewDocument) {
      assert.equal(entry.previewUrl, `/assets/components/${item.id}.html`)
      await access('dist' + entry.previewUrl)
    } else assert.equal(entry.previewUrl, undefined)
  }
})

test('the published skill works with the same registry as the GitHub skill', async () => {
  const dir = 'dist/.well-known/skills'
  const { skills: [skill] } = await readJson(`${dir}/index.json`)
  assert.equal(skill.name, '6owen-ui')
  for (const file of skill.files) {
    assert.equal(await read(`${dir}/${skill.name}/${file}`), await read(`skills/${skill.name}/${file}`))
  }
  const reference = await read(`${dir}/${skill.name}/references/catalog.md`)
  for (const { id, exportName } of catalog) assert.ok(reference.includes('`' + id + '` → `' + exportName + '`'), id)
})

test('each component builds using only its own installed files and project dependencies', async t => {
  const root = await mkdtemp(resolve('node_modules/.registry-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const entryPoints = {}
  for (const { id, component } of catalog) {
    const { files } = await readJson(`dist/r/${id}.json`)
    const folder = resolve(root, id)
    await writeRegistryFiles(folder, files)
    const entry = files.find(file => file.path === component)
    assert.ok(entry, `Registry is missing ${component}`)
    entryPoints[id] = resolve(folder, entry.target.replace(/^~\//, ''))
  }
  const { metafile } = await build({
    entryPoints, outdir: resolve(root, 'out'), write: false, metafile: true,
    bundle: true, splitting: true, format: 'esm', jsx: 'automatic', loader: { '.css': 'empty' },
  })
  const exports = new Map(Object.entries(metafile.outputs).map(([file, info]) => [basename(file, '.js'), info.exports]))
  for (const { id, exportName } of catalog) assert.ok(exports.get(id)?.includes(exportName), `${id} must export ${exportName}`)
})
