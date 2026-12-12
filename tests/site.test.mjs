import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { once } from 'node:events'
import { access } from 'node:fs/promises'
import { createServer } from 'node:net'
import { setImmediate } from 'node:timers/promises'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { read, readJson } from '../build/shared.mjs'

const catalog = await readJson('components/catalog.json')
const origin = 'http://localhost:4173'
const source = async path => new Response(await read('dist/' + path))

test('the dev server never advertises another project when its port is occupied', async t => {
  const busy = createServer().listen(0, '127.0.0.1')
  t.after(() => busy.close())
  await once(busy, 'listening')
  const { port } = busy.address()
  const result = spawnSync(process.execPath, ['build/dev.mjs'], {
    env: { ...process.env, PORT: String(port) }, encoding: 'utf8', timeout: 5000,
  })
  assert.equal(result.status, 1)
  assert.ok(result.stderr.includes(`127.0.0.1:${port} is already in use`))
  assert.equal(result.stdout, '')
})

async function page(t, path, fetch = source) {
  const html = await read('dist/' + path.split('?')[0])
  const { window } = new JSDOM(html, { url: origin + '/' + path, runScripts: 'outside-only' })
  t.after(() => window.close())
  const { document } = window
  const copied = []
  window.matchMedia = () => ({ matches: false, addEventListener() {} })
  window.scrollTo = window.HTMLElement.prototype.scrollIntoView = () => {}
  window.fetch = fetch
  Object.defineProperty(window.navigator, 'clipboard', { value: { writeText: async text => copied.push(text) } })
  if (!('inert' in window.HTMLElement.prototype)) {
    Object.defineProperty(window.HTMLElement.prototype, 'inert', {
      get() { return this.hasAttribute('inert') },
      set(value) { this.toggleAttribute('inert', value) },
    })
  }
  for (const file of ['components/catalog.js', 'site.js']) window.eval(await read('dist/assets/' + file))
  const $ = selector => document.querySelector(selector)
  const all = selector => [...document.querySelectorAll(selector)]
  const key = (el, key, options) => el.dispatchEvent(new window.KeyboardEvent('keydown', { key, bubbles: true, ...options }))
  return { window, document, $, all, key, copied }
}

test('the gallery filters, sorts, resets and copies a single card without navigating', async t => {
  const { $, all, window, copied } = await page(t, 'index.html')
  const cards = () => all('#components .card:not([hidden])')
  const ids = nodes => nodes.map(node => node.querySelector('[data-copy-key]').dataset.copyKey)
  const initial = ids(cards())
  assert.deepEqual(initial, Object.keys(window.ComponentCatalog.byId))
  for (const filter of all('[data-filter]')) {
    filter.click()
    const category = filter.textContent.trim()
    const group = catalog.filter(item => category === 'All' || item.category === category)
    assert.deepEqual(ids(cards()).sort(), group.map(item => item.id).sort(), category)
    for (const sub of all('[data-subfilters-for]:not([hidden]) [data-subfilter]')) {
      sub.click()
      const items = group.filter(item => sub.dataset.subfilter === 'all' || item.subcategory === sub.textContent.trim())
      assert.deepEqual(ids(cards()).sort(), items.map(item => item.id).sort())
    }
  }
  $('[data-filter="all"]').click()
  const sourceOrder = catalog.map(item => item.id)
  for (const [order, expected] of [['oldest', sourceOrder], ['newest', sourceOrder.toReversed()], ['default', initial]]) {
    $('#cards-sort-btn').click()
    $(`[data-sort="${order}"]`).click()
    assert.deepEqual(ids(cards().sort((a, b) => a.style.order - b.style.order)), expected)
    assert.equal($('#cards-sort-menu').inert, true)
  }
  $('[data-copy-key="soft-button"]').click()
  await window.ComponentCatalog.loadSource('soft-button')
  await setImmediate()
  assert.equal(window.location.pathname, '/index.html')
  assert.equal(copied[0], await read('components/ui/soft-button.css'))
})

test('details preserve aliases, history, keyboard tabs and the last selected source', async t => {
  const slow = Promise.withResolvers()
  const { $, all, window, document, key, copied } = await page(t, 'detail.html?t=button', path =>
    path.includes('/soft-button-') ? slow.promise : source(path))
  assert.equal(window.location.search, '?t=soft-button')
  assert.equal(all('[data-component-preview]').length, 1)
  assert.equal(all('[data-registry-install]').length, catalog.length)
  assert.equal($('[data-registry-install="soft-button"]').textContent, `npx shadcn@latest add ${origin}/r/soft-button.json`)
  $('[data-slug="zed-button"]').click()
  const zed = await read('components/ui/zed-button.tsx')
  slow.resolve(new Response(JSON.stringify({ react: 'outdated', css: 'outdated' })))
  await window.ComponentCatalog.loadSource('zed-button')
  await setImmediate()
  assert.ok($('#detail-react').textContent === zed)
  key($('#tab-preview'), 'End')
  assert.equal(document.activeElement.id, 'tab-react')
  assert.equal($('#panel-react').hidden, false)
  $('[data-copy-target="react"]').click()
  $('[data-prompt-target]').click()
  assert.ok(copied[0] === zed)
  assert.ok(copied[1].includes(origin + '/r/zed-button.json'))
  $('#detail-next').click()
  assert.equal($('#panel-react').hidden, false)
  $('#detail-prev').click()
  assert.equal(window.location.search, '?t=zed-button')
  $('.docs-link[data-doc="installation"]').click()
  assert.equal(all('[data-component-preview]').length, 0)
  assert.equal($('.doc-article:not([hidden])').dataset.doc, 'installation')
  const back = new Promise(resolve => window.addEventListener('popstate', resolve, { once: true }))
  window.history.back()
  await back
  assert.equal(window.location.search, '?t=zed-button')
  assert.equal($('#detail-stage').hidden, false)
  assert.equal($('[data-component-preview]').dataset.componentPreview, 'zed-button')
  assert.equal($('#detail-open-site').hidden, true)
  $('[data-slug="zedlike-template"]').click()
  assert.equal($('#detail-open-site').getAttribute('href'), '/assets/components/zedlike-template.html')
  assert.equal($('#detail-open-site').hidden, false)
  await window.ComponentCatalog.loadSource('zedlike-template')
})

test('sidebar navigation reuses the preview and scrolls only the list on either axis', async t => {
  const { $, window } = await page(t, 'detail.html?t=soft-button')
  const sidebar = $('.docs-sidebar')
  const preview = $('[data-component-preview]')
  const scrolls = []
  window.HTMLElement.prototype.scrollIntoView = () => scrolls.push('ancestors')
  window.scrollTo = () => scrolls.push('document')
  sidebar.getBoundingClientRect = () => new window.DOMRect(20, 84, 200, 500)
  const activate = (slug, x, y) => {
    const link = $(`[data-slug="${slug}"]`)
    link.getBoundingClientRect = () => new window.DOMRect(x, y, 140, 32)
    link.click()
    assert.ok($('[data-component-preview]') === preview)
    assert.equal(preview.dataset.componentPreview, slug)
    return [sidebar.scrollLeft, sidebar.scrollTop]
  }
  assert.deepEqual(activate('zed-button', 30, 160), [0, 0])
  assert.deepEqual(activate('texture-button', 30, 580), [0, 28])
  assert.deepEqual(activate('capsule-button', 30, 68), [0, 12])
  assert.deepEqual(activate('neumorphic-button', 160, 84), [80, 12])
  assert.deepEqual(activate('game-button', -20, 84), [40, 12])
  $('.docs-link[data-doc="introduction"]').click()
  assert.deepEqual(scrolls, [])
})

test('search, arrow keys, Escape, theme preferences and no-result states stay usable', async t => {
  const { $, all, window, document, key } = await page(t, 'index.html')
  const input = $('.cmdk-input')
  const query = value => {
    input.value = value
    input.dispatchEvent(new window.Event('input'))
  }
  $('#nav-search-btn').focus()
  key(document, 'k', { ctrlKey: true })
  assert.ok(document.activeElement === input)
  query('Gallery')
  assert.ok(all('.cmdk-item').length > 1)
  key(input, 'ArrowDown')
  assert.equal(input.getAttribute('aria-activedescendant'), all('.cmdk-item')[1].id)
  query('no matches <script>')
  assert.equal($('.cmdk-empty').textContent, 'No results')
  assert.equal(input.hasAttribute('aria-activedescendant'), false)
  key(input, 'Escape')
  assert.equal(document.activeElement.id, 'nav-search-btn')
  $('#nav-search-btn').click()
  query('Toggle dark')
  key(input, 'Enter')
  assert.equal(document.documentElement.dataset.theme, 'dark')
  assert.equal(window.localStorage.getItem('6owen-ui:theme'), 'dark')
  $('#more-btn').click()
  $('#pm-appearance').click()
  $('[data-theme-pref="system"]').click()
  assert.equal(window.localStorage.getItem('6owen-ui:theme'), null)
  assert.notEqual(document.documentElement.dataset.theme, 'dark')
})

test('every local page link and asset reference resolves in the deployed directory', async () => {
  const studies = await readJson('design-systems/catalog.json')
  const pages = ['index.html', 'detail.html', 'design-systems.html',
    ...studies.map(study => `design-systems/${study.id}/DESIGN-preview.html`),
    ...catalog.filter(item => item.previewDocument).map(item => `assets/components/${item.id}.html`)]
  const paths = new Set()
  for (const path of pages) {
    const { window } = new JSDOM(await read('dist/' + path), { url: origin + '/' + path })
    for (const el of window.document.querySelectorAll('[href], [src]')) {
      const base = el.localName === 'base' ? window.location.href : window.document.baseURI
      const url = new URL(el.getAttribute('href') ?? el.getAttribute('src'), base)
      if (url.origin === origin) paths.add(url.pathname)
    }
    window.close()
  }
  for (const path of paths) await access('dist' + path)
})
