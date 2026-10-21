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
  let dispose: unknown
  await act(async () => { dispose = mountPreviews(entries); await Promise.resolve() })
  try { assert.deepEqual(mounted, ['selected'], 'hidden previews must not start animations, WebGL renderers or asset requests') }
  finally { if (typeof dispose === 'function') act(() => dispose()); document.body.innerHTML = '' }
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
  const preview = await readFile('assets/components/preview.js')
  const catalog = await readFile('assets/components/catalog.js', 'utf8')
  assert.ok(gzipSync(preview).length < 100_000, 'preview bootstrap must stay below 100 kB gzip')
  assert.ok(Buffer.byteLength(catalog) < 40_000, 'catalog should contain metadata, with source fetched separately')
  const metadata = JSON.parse(catalog.split('\n')[0].replace(/^window\.ComponentCatalog = /, '').replace(/;$/, ''))
  for (const entry of Object.values(metadata.byId) as Record<string, unknown>[]) {
    assert.equal(entry.css, undefined)
    assert.equal(entry.react, undefined)
    assert.match(String(entry.sourceFile), /source\/[a-z0-9-]+-[a-f0-9]{12}\.json$/)
  }
  for (const file of await readdir('assets/components/chunks')) {
    assert.ok((await stat(`assets/components/chunks/${file}`)).size < 1_500_000, `${file} is too large; move media out of JavaScript`)
  }
})

test('source downloads are shared, cached and retryable after a failed request', async () => {
  const original = globalThis.fetch
  let requests = 0
  window.ComponentCatalog = { byId: { example: { sourceFile: '/source/example.json' }, retry: { sourceFile: '/source/retry.json' } }, aliases: {}, loadSource: async () => undefined }
  globalThis.fetch = async () => { requests++; return new Response(JSON.stringify({ css: '.example {}', react: 'export const Example = () => null' })) }
  try {
    await import('../components/catalog-client')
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
