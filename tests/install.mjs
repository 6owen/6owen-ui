import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve, sep } from 'node:path'

// Build only from the files a registry consumer receives. The fixture can resolve
// dependencies from the project, but relative imports stay inside the installation.
export async function installBlock(t, id) {
  const item = JSON.parse(await readFile(`dist/r/${id}.json`, 'utf8'))
  assert.equal(item.type, 'registry:block')
  const root = await mkdtemp(resolve(`node_modules/.${id}-`))
  t.after(() => rm(root, { recursive: true, force: true }))
  await writeRegistryFiles(root, item.files)
  return root
}

export async function writeRegistryFiles(root, files) {
  for (const file of files) {
    assert.ok(file.content === await readFile(file.path, 'utf8'), `stale registry: ${file.path}`)
    const destination = resolve(root, file.target.replace(/^~\//, ''))
    assert.ok(destination.startsWith(root + sep))
    await mkdir(dirname(destination), { recursive: true })
    await writeFile(destination, file.content)
  }
}
