import { test } from 'node:test'
import assert from 'node:assert/strict'
import { useEffect } from 'react'
import { act } from '@testing-library/react'
import { readFile, readdir, stat } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'
import { mountPreviews } from '../components/preview/mount'

test('a component detail page initializes only its selected preview, not the 41 hidden previews', async () => {
  document.body.innerHTML = '<div id="detail-stage"><div data-component-preview="selected"></div></div><section class="cards" hidden>' + Array.from({ length: 41 }, (_, i) => `<div data-component-preview="hidden-${i}"></div>`).join('') + '</section>'
  const mounted: string[] = []
  const entries = Object.fromEntries(['selected', ...Array.from({ length: 41 }, (_, i) => `hidden-${i}`)].map(id => [id, {
    css: '', Preview: function Preview() { useEffect(() => { mounted.push(id) }, []); return <span>{id}</span> },
  }]))
  let dispose!: () => void
  await act(async () => { dispose = mountPreviews(entries); await Promise.resolve() })
  try { assert.deepEqual(mounted, ['selected'], 'hidden previews must not start animations, WebGL renderers or asset requests') }
  finally { act(dispose); document.body.innerHTML = '' }
})

async function flushLayout() {
  await act(async () => {
    await Promise.resolve()
    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()))
    await Promise.resolve()
  })
}

test('switching details unmounts the previous preview, portal and animation effects', async () => {
  document.body.innerHTML = '<div id="detail-stage"><div data-component-preview="first"></div></div><section class="cards" hidden><div data-component-preview="second"></div></section>'
  const events: string[] = []
  const entries = Object.fromEntries(['first', 'second'].map(id => [id, async () => ({ css: '', Preview: function Preview() {
    useEffect(() => { events.push(`start:${id}`); return () => { events.push(`stop:${id}`) } }, [])
    return <span>{id}</span>
  } })]))
  let dispose!: () => void
  await act(async () => { dispose = mountPreviews(entries) })
  try {
    const stage = document.getElementById('detail-stage')!
    const store = document.querySelector('.cards')!
    const second = document.querySelector('[data-component-preview="second"]')!
    store.append(stage.firstElementChild!)
    stage.append(second)
    await flushLayout()
    assert.deepEqual(events, ['start:first', 'stop:first', 'start:second'])
    assert.equal(document.querySelectorAll('[data-preview-portal]').length, 1)
  } finally { act(dispose); document.body.innerHTML = '' }
  assert.equal(document.querySelectorAll('[data-preview-portal]').length, 0)
})

test('an old dynamic import cannot initialize WebGL after navigating to a different component', async () => {
  document.body.innerHTML = '<div id="detail-stage"><div data-component-preview="slow"></div></div><section class="cards" hidden><div data-component-preview="fast"></div></section>'
  const mounted: string[] = []
  let resolveSlow!: (entry: { css: string; Preview(): React.ReactNode }) => void
  const slow = new Promise<{ css: string; Preview(): React.ReactNode }>(resolve => { resolveSlow = resolve })
  let dispose!: () => void
  await act(async () => { dispose = mountPreviews({ slow: () => slow, fast: async () => ({ css: '', Preview() { mounted.push('fast'); return <span>fast</span> } }) }) })
  try {
    const stage = document.getElementById('detail-stage')!
    const store = document.querySelector('.cards')!
    const fast = document.querySelector('[data-component-preview="fast"]')!
    store.append(stage.firstElementChild!)
    stage.append(fast)
    await flushLayout()
    await act(async () => { resolveSlow({ css: '', Preview() { mounted.push('slow'); return <span>slow</span> } }) })
    assert.deepEqual(mounted, ['fast'])
    assert.equal(document.querySelectorAll('[data-preview-portal]').length, 1)
  } finally { act(dispose); document.body.innerHTML = '' }
})

test('a pending sidebar selection holds the old frame until the latest preview can replace it', async () => {
  document.body.innerHTML = '<div id="detail-stage"><div data-component-preview="first"></div></div>'
  const host = document.querySelector<HTMLElement>('[data-component-preview]')!
  const events: string[] = []
  const entry = (id: string) => ({ css: '', Preview() {
    useEffect(() => {
      events.push('mount ' + id)
      return () => { events.push('release ' + id) }
    }, [])
    return <span>{id}</span>
  } })
  const slow = Promise.withResolvers<ReturnType<typeof entry>>()
  const last = Promise.withResolvers<ReturnType<typeof entry>>()
  const change = async (id: string) => {
    host.dataset.componentPreview = id
    await flushLayout()
  }
  const visible = () => host.shadowRoot?.querySelector('span')?.textContent
  const dispose = mountPreviews({
    first: entry('first'), slow: () => slow.promise, last: () => last.promise,
    broken: async () => { throw new Error('missing module') },
  })
  try {
    await flushLayout()
    await change('slow')
    assert.equal(visible(), 'first')
    assert.equal(host.inert, true)
    assert.equal(host.getAttribute('aria-busy'), 'true')
    await change('last')
    await act(async () => slow.resolve(entry('slow')))
    assert.equal(visible(), 'first')
    assert.deepEqual(events, ['mount first'])
    await act(async () => last.resolve(entry('last')))
    assert.equal(visible(), 'last')
    assert.equal(host.inert, false)
    assert.equal(host.getAttribute('aria-busy'), 'false')
    assert.deepEqual(events, ['mount first', 'release first', 'mount last'])
    assert.equal(document.querySelectorAll('[data-preview-portal]').length, 1)
    await change('broken')
    assert.equal(host.dataset.previewState, 'error')
    assert.equal(host.inert, false)
    assert.equal(document.querySelector('[data-preview-portal]'), null)
    await change('first')
    assert.equal(visible(), 'first')
  } finally {
    act(dispose)
    document.body.replaceChildren()
  }
})

test('homepage imports only cards near the viewport and releases them when filtered out', async () => {
  document.body.innerHTML = '<article><div data-component-preview="near" data-compact></div></article><article><div data-component-preview="far" data-compact></div></article>'
  const original = globalThis.IntersectionObserver
  let observe!: IntersectionObserverCallback
  globalThis.IntersectionObserver = class {
    constructor(callback: IntersectionObserverCallback) { observe = callback }
    observe() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver
  const loads: string[] = [], stops: string[] = []
  const entries = Object.fromEntries(['near', 'far'].map(id => [id, async () => {
    loads.push(id)
    return { css: '', Preview() { useEffect(() => () => { stops.push(id) }, []); return <span>{id}</span> } }
  }]))
  let dispose!: () => void
  await act(async () => { dispose = mountPreviews(entries) })
  try {
    assert.deepEqual(loads, [])
    const near = document.querySelector('[data-component-preview="near"]')!
    observe([{ target: near, isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver)
    await flushLayout()
    assert.deepEqual(loads, ['near'])
    near.parentElement!.hidden = true
    await flushLayout()
    assert.deepEqual(stops, ['near'])
    assert.equal(document.querySelectorAll('[data-preview-portal]').length, 0)
  } finally { act(dispose); globalThis.IntersectionObserver = original; document.body.innerHTML = '' }
})

test('generated entrypoints stay small and never inline the entire catalog source', async () => {
  const preview = await readFile('dist/assets/components/preview.js')
  const catalog = await readFile('dist/assets/components/catalog.js', 'utf8')
  assert.ok(gzipSync(preview).length < 100_000, 'preview bootstrap must stay below 100 kB gzip')
  assert.ok(Buffer.byteLength(catalog) < 40_000, 'catalog should contain metadata, with source fetched separately')
  const metadata = JSON.parse(catalog.split('\n')[0].replace(/^window\.ComponentCatalog = /, '').replace(/;$/, ''))
  for (const entry of Object.values(metadata.byId) as Record<string, unknown>[]) {
    assert.equal(entry.css, undefined)
    assert.equal(entry.react, undefined)
    assert.match(String(entry.sourceFile), /source\/[a-z0-9-]+-[a-f0-9]{12}\.json$/)
  }
  for (const file of await readdir('dist/assets/components/chunks')) {
    assert.ok((await stat(`dist/assets/components/chunks/${file}`)).size < 1_500_000, `${file} is too large; move media out of JavaScript`)
  }
})

test('source downloads are shared, cached and retryable after a failed request', async () => {
  const original = globalThis.fetch
  let requests = 0
  const item = (name: string) => ({
    name, category: 'Test', description: '', source: '', usage: '',
    registry: `r/${name}.json`, sourceFile: `/source/${name}.json`,
  })
  window.ComponentCatalog = {
    byId: { example: item('example'), retry: item('retry') },
    aliases: {}, loadSource: async () => undefined,
  }
  globalThis.fetch = async () => { requests++; return new Response(JSON.stringify({ css: '.example {}', react: 'export const Example = () => null' })) }
  try {
    await import('../site/scripts/catalog')
    await Promise.all([window.ComponentCatalog.loadSource('example'), window.ComponentCatalog.loadSource('example')])
    assert.equal(requests, 1)
    await window.ComponentCatalog.loadSource('example')
    assert.equal(requests, 1)
    globalThis.fetch = async () => { requests++; return new Response('failure', { status: 503 }) }
    await assert.rejects(window.ComponentCatalog.loadSource('retry'), /503/)
    globalThis.fetch = async () => { requests++; return new Response(JSON.stringify({ css: '.retry {}', react: 'Retry' })) }
    await window.ComponentCatalog.loadSource('retry')
    assert.equal(requests, 3)
    assert.equal(window.ComponentCatalog.byId.retry.react, 'Retry')
  } finally { globalThis.fetch = original }
})

test('a new detail host releases on tab or doc changes and never mounts after disposal', async () => {
  document.body.innerHTML = '<main class="docs-main is-doc"><div id="detail-stage"></div></main>'
  const stage = document.getElementById('detail-stage')!
  const pending = Promise.withResolvers<{ css: string; Preview(): React.ReactNode }>()
  const starts: string[] = []
  const root = () => document.querySelector<HTMLElement>('[data-preview-portal]')
  const dispose = mountPreviews({
    fast: { css: '', Preview() { starts.push('fast'); return <span>fast</span> } },
    slow: () => pending.promise,
  })
  try {
    stage.parentElement!.classList.remove('is-doc')
    stage.innerHTML = '<div data-component-preview="fast"></div>'
    await flushLayout()
    assert.equal(root()?.dataset.previewPortal, 'fast')
    stage.hidden = true
    await flushLayout()
    assert.equal(root(), null)
    stage.hidden = false
    await flushLayout()
    assert.deepEqual(starts, ['fast', 'fast'])
    document.documentElement.dataset.theme = 'dark'
    await flushLayout()
    assert.ok(root()?.shadowRoot!.querySelector('.dark'))
    stage.innerHTML = '<div data-component-preview="slow"></div>'
    await flushLayout()
    assert.equal(root(), null)
    const host = stage.firstElementChild!
    assert.equal(host.getAttribute('aria-busy'), 'true')
    act(dispose)
    await act(async () => {
      pending.resolve({ css: '', Preview() { starts.push('slow'); return null } })
    })
    assert.equal(host.hasAttribute('aria-busy'), false)
    assert.equal(host.textContent, '')
    assert.equal(root(), null)
    assert.deepEqual(starts, ['fast', 'fast'])
  } finally {
    act(dispose)
    delete document.documentElement.dataset.theme
    document.body.replaceChildren()
  }
})
