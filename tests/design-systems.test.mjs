import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFile, writeFile, mkdtemp, cp, rm } from 'node:fs/promises'
import { buildDesignSystems } from '../build/design-systems.mjs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { JSDOM } from 'jsdom'

test('build produces a standalone prompt and readable, safely escaped design documents', async () => {
  const fixture = await mkdtemp(join(tmpdir(), '6owen-design-systems-'))
  try {
    const source = join(fixture, 'design-systems')
    const output = join(fixture, 'dist')
    const build = () => buildDesignSystems(output, { theme: '', brand: '', footerAssets: '', studyFooter: '' }, source)
    await cp('design-systems', source, { recursive: true })
    const promptPath = join(fixture, 'design-systems/pierre/PROMPT.md')
    const prompt = `${await readFile(promptPath, 'utf8')}\n<script>window.untrusted = true</script>\n</script><script>alert(1)</script>\n`
    await writeFile(promptPath, prompt)
    await build()
    const html = await readFile(join(output, 'design-systems/pierre/DESIGN-preview.html'), 'utf8')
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
      await readFile(join(output, name.slice(1)))
    }
    document.defaultView.close()
    await build()
    assert.equal(await readFile(join(output, 'design-systems.html'), 'utf8'), html, 'generation is idempotent')
    assert.equal(await readFile(promptPath, 'utf8'), prompt, 'source documents stay untouched')
    const catalog = JSON.parse(await readFile(join(fixture, 'design-systems/catalog.json'), 'utf8'))
    catalog[0].files.design = '../../README.md'
    await writeFile(join(fixture, 'design-systems/catalog.json'), JSON.stringify(catalog))
    await assert.rejects(build, /Invalid design filename/, 'rejects paths outside the study')
  } finally {
    await rm(fixture, { recursive: true, force: true })
  }
})

test('tabs, downloads, copying, width, and theme controls operate on the selected study', async () => {
  const html = await readFile('dist/design-systems/pierre/DESIGN-preview.html', 'utf8')
  const script = await readFile('dist/assets/design-systems.js', 'utf8')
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
  const collection = new JSDOM(await readFile('dist/design-systems.html', 'utf8')).window.document
  for (const study of studies) assert.ok(collection.querySelector(`.design-list a[href="/design-systems/${study.id}/DESIGN-preview.html"]`))
  assert.equal(collection.querySelector('.design-list [aria-current="page"]').textContent, studies[0].title)
  assert.equal(collection.querySelector('.study-heading h1').textContent, studies[0].title)
  collection.defaultView.close()
  for (const study of studies) {
    for (const file of [...Object.values(study.files), study.preview]) {
      assert.equal(await readFile(join('dist/design-systems', study.id, file), 'utf8'), await readFile(join('design-systems', study.id, file), 'utf8'))
    }
  }
  for (const page of ['index.html', 'detail.html']) {
    const { window } = new JSDOM(await readFile(join('dist', page), 'utf8'))
    const links = window.document.querySelectorAll('a[href="/design-systems.html"]')
    assert.equal(links.length, 3, 'desktop, mobile, and footer navigation')
    window.close()
  }
})
