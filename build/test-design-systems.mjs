import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFile, writeFile, mkdir, mkdtemp, cp, rm } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { JSDOM } from 'jsdom'

const build = resolve('build/design-systems.mjs')
let fixture

test('build produces a standalone prompt and readable, safely escaped design documents', async () => {
  fixture = await mkdtemp(join(tmpdir(), '6owen-design-systems-'))
  try {
    for (const folder of ['build/templates', 'assets', 'design-systems']) await mkdir(join(fixture, folder), { recursive: true })
    for (const path of ['build/templates/design-systems.html', 'build/templates/design-system.html', 'assets/design-systems.css', 'assets/design-systems.js', 'design-systems/catalog.json', 'design-systems/pierre']) await cp(path, join(fixture, path), { recursive: true })
    const page = '<a class="brand" href="/">6owen-ui</a><nav class="site-nav-menu"><a href="/detail.html">Components</a></nav><nav class="mobile-menu"><ul></ul></nav><div><p class="footer-col-title">Library</p></div>'
    for (const name of ['index.html', 'detail.html']) await writeFile(join(fixture, name), page)
    const promptPath = join(fixture, 'design-systems/pierre/PROMPT.md')
    const prompt = `${await readFile(promptPath, 'utf8')}\n<script>window.untrusted = true</script>\n</script><script>alert(1)</script>\n`
    await writeFile(promptPath, prompt)
    execFileSync(process.execPath, [build], { cwd: fixture, stdio: 'pipe' })
    const html = await readFile(join(fixture, 'design-systems/pierre/DESIGN-preview.html'), 'utf8')
    const { document } = new JSDOM(html).window
    assert.equal(document.getElementById('panel-prompt').textContent, prompt)
    const context = JSON.parse(document.getElementById('agent-context').textContent)
    assert.equal(context, prompt, 'the primary copy action contains the standalone prompt without implementation files')
    assert.deepEqual([...document.querySelectorAll('.file-tabs [role="tab"]')].map(tab => tab.textContent), ['DESIGN.md', 'Prompt'])
    assert.ok(!document.querySelector('.design-sidebar [aria-label="About this style"]'))
    assert.ok(document.querySelector('.style-details[aria-label="About this style"]'))
    assert.equal(document.querySelectorAll('script:not([src]):not([type="application/json"])').length, 1, 'Markdown cannot escape into executable scripts')
    for (const link of document.querySelectorAll('[download], [data-file]')) {
      const name = link.getAttribute('href') || link.dataset.file
      await readFile(join(fixture, name.slice(1)))
    }
    const before = await readFile(join(fixture, 'index.html'), 'utf8')
    execFileSync(process.execPath, [build], { cwd: fixture, stdio: 'pipe' })
    assert.equal(await readFile(join(fixture, 'index.html'), 'utf8'), before, 'navigation insertion is idempotent')
    const links = new JSDOM(before).window.document.querySelectorAll('a[href="/design-systems.html"]')
    assert.equal(links.length, 3, 'desktop, mobile, and footer navigation')
    const catalog = JSON.parse(await readFile(join(fixture, 'design-systems/catalog.json'), 'utf8'))
    catalog[0].files.design = '../../README.md'
    await writeFile(join(fixture, 'design-systems/catalog.json'), JSON.stringify(catalog))
    assert.throws(() => execFileSync(process.execPath, [build], { cwd: fixture, stdio: 'pipe' }), /Invalid design filename/, 'rejects paths outside the study')
  } finally {
    await rm(fixture, { recursive: true, force: true })
  }
})

test('tabs, downloads, copying, width, and theme controls operate on the selected study', async () => {
  const html = await readFile('design-systems/pierre/DESIGN-preview.html', 'utf8')
  const script = await readFile('assets/design-systems.js', 'utf8')
  const dom = new JSDOM(html, { url: 'http://localhost/design-systems/pierre/DESIGN-preview.html', runScripts: 'outside-only' })
  const { window } = dom
  const { document } = window
  let copied
  Object.defineProperty(window.navigator, 'clipboard', { value: { writeText: async text => { copied = text } } })
  window.matchMedia = () => ({ matches: false, addEventListener() {} })
  const exampleDocument = document.getElementById('example-frame').contentDocument
  exampleDocument.open()
  exampleDocument.write('<!doctype html><html><body>Example</body></html>')
  exampleDocument.close()
  window.eval(script)
  document.querySelector('[data-copy="agent-context"]').click()
  await Promise.resolve()
  assert.equal(copied, JSON.parse(document.getElementById('agent-context').textContent))
  assert.equal(document.getElementById('preview-view').hidden, false)
  assert.equal(document.getElementById('files-view').hidden, true)
  document.getElementById('view-files').click()
  assert.equal(document.getElementById('preview-view').hidden, true)
  assert.equal(document.getElementById('files-view').hidden, false)
  for (const tab of document.querySelectorAll('.file-tabs [role="tab"]')) {
    tab.click()
    assert.equal(document.querySelectorAll('.source-panel:not([hidden])').length, 1)
    assert.equal(document.getElementById('download-active').getAttribute('href'), tab.dataset.file)
    document.getElementById('copy-active').click()
    await Promise.resolve()
    assert.equal(copied, document.getElementById(tab.getAttribute('aria-controls')).textContent)
    assert.equal(document.getElementById('line-count').textContent, String(copied.split('\n').length))
  }
  const lastTab = document.querySelector('.file-tabs [role="tab"]:last-child')
  lastTab.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
  assert.equal(document.activeElement.id, 'tab-design')
  assert.equal(document.getElementById('tab-design').getAttribute('aria-selected'), 'true')
  assert.equal(document.getElementById('view-files').getAttribute('aria-selected'), 'true', 'file keyboard navigation stays within its own tab group')
  document.getElementById('view-preview').click()
  assert.equal(document.getElementById('files-view').hidden, true)
  document.getElementById('view-preview').dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
  assert.equal(document.activeElement.id, 'view-files')
  assert.equal(document.getElementById('tab-design').getAttribute('aria-selected'), 'true')
  document.querySelector('[data-example-theme="dark"]').click()
  assert.equal(document.getElementById('example-frame').contentDocument.documentElement.style.colorScheme, 'dark')
  document.querySelector('[data-width="mobile"]').click()
  assert.equal(document.querySelector('.example-stage').dataset.width, 'mobile')
  document.querySelector('.theme-toggle').click()
  assert.equal(document.documentElement.dataset.theme, 'dark')
  assert.equal(window.localStorage.getItem('6owen-ui:theme'), 'dark')
  dom.window.close()
})

test('studies stay separate from the React registry and are included in static publishing', async () => {
  const studies = JSON.parse(await readFile('design-systems/catalog.json', 'utf8'))
  const components = JSON.parse(await readFile('components/catalog.json', 'utf8'))
  for (const study of studies) assert.ok(!components.some(component => component.id === study.id))
  const collection = new JSDOM(await readFile('design-systems.html', 'utf8')).window.document
  for (const study of studies) assert.ok(collection.querySelector(`.design-list a[href="/design-systems/${study.id}/DESIGN-preview.html"]`))
  assert.equal(collection.querySelector('.design-list [aria-current="page"]').textContent, studies[0].title)
  assert.equal(collection.querySelector('.study-heading h1').textContent, studies[0].title)
  // Verify deployed artifacts as well when the site build has run.
  let deployed
  try { deployed = await readFile('dist/design-systems.html', 'utf8') } catch (error) { if (error.code !== 'ENOENT') throw error }
  if (deployed) for (const study of studies) {
    for (const file of [...Object.values(study.files), study.preview, 'DESIGN-preview.html']) assert.equal(await readFile(join('dist/design-systems', study.id, file), 'utf8'), await readFile(join('design-systems', study.id, file), 'utf8'))
  }
})
