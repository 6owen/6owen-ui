import { afterEach, beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { createRef, StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { act, cleanup, render } from '@testing-library/react'
import { StickerForge, type StickerForgeHandle, type StickerSource } from '../components/ui/sticker-forge'
import { sanitizeSvgMarkup, createExteriorAlphaMask } from '../components/ui/sticker-forge/source'
import { requests } from './mocks/sticker-forge-runtime'

const source: StickerSource = { type: 'text', text: 'PEEL ME' }
const flush = () => act(async () => { await Promise.resolve() })
beforeEach(() => { requests.length = 0 })
afterEach(cleanup)

test('SSR renders a sized loading surface without constructing WebGL', () => {
  const html = renderToString(<StickerForge source={source} />)
  assert.match(html, /aria-busy="true"/)
  assert.match(html, /Preparing sticker/)
  assert.equal(requests.length, 0)
})

test('source and material changes reuse the renderer, forward events and expose controls', async () => {
  const ref = createRef<StickerForgeHandle>()
  const progress: number[] = []
  const view = render(<StickerForge ref={ref} source={source} className="custom" onPeelChange={value => progress.push(value)} />)
  assert.equal(ref.current?.getState(), null)
  await flush()
  const request = requests[0]
  assert.equal(request.options.sound?.enabled, false)
  await act(async () => request.resolve())
  assert.equal(view.container.firstElementChild?.getAttribute('data-status'), 'ready')
  const next: StickerSource = { type: 'svg', svg: '<svg />' }
  view.rerender(<StickerForge ref={ref} source={next} options={{ material: { type: 'glitter' } }} onPeelChange={value => progress.push(value)} />)
  await flush()
  assert.equal(requests.length, 1)
  assert.deepEqual(request.calls.sources, [next])
  assert.equal(request.calls.options.at(-1)?.material?.type, 'glitter')
  act(() => request.target.dispatchEvent(new CustomEvent('peelchange', { detail: { progress: 0.6 } })))
  assert.deepEqual(progress, [0.6])
  ref.current?.reset()
  ref.current?.reappear()
  ref.current?.setPeelProgress(0.5)
  assert.equal(ref.current?.getState()?.ready, true)
  assert.equal(request.calls.reset, 1)
  assert.equal(request.calls.replay, 1)
  assert.deepEqual(request.calls.progress, [0.5])
  view.unmount()
  assert.equal(request.calls.destroyed, 1)
  assert.equal(request.target.querySelector('canvas'), null)
})

test('Strict Mode removes pending surfaces and destroys an instance that resolves after unmount', async () => {
  let ready = 0
  const view = render(<StrictMode><StickerForge source={source} onReady={() => ready++} /></StrictMode>)
  await flush()
  assert.equal(requests.length, 1)
  assert.equal(view.container.querySelectorAll('.sticker-forge__surface').length, 1)
  const request = requests[0]
  view.unmount()
  assert.equal(request.target.isConnected, false)
  await act(async () => request.resolve())
  assert.equal(request.calls.destroyed, 1)
  assert.equal(ready, 0)
})

test('prop updates made during decoding are applied before the latest onReady callback', async () => {
  let oldReady = 0
  let newReady = 0
  const view = render(<StickerForge source={source} onReady={() => oldReady++} />)
  await flush()
  const next: StickerSource = { type: 'image', src: '/sticker.png' }
  view.rerender(<StickerForge source={next} options={{ tilt: 16 }} onReady={() => newReady++} />)
  await act(async () => requests[0].resolve())
  assert.deepEqual(requests[0].calls.sources, [next])
  assert.equal(requests[0].calls.options.at(-1)?.tilt, 16)
  assert.equal(oldReady, 0)
  assert.equal(newReady, 1)
})

test('artwork errors are reported once and a valid source recovers without another WebGL instance', async () => {
  const errors: string[] = []
  const onError = (error: Error) => errors.push(error.message)
  const view = render(<StickerForge source={source} onError={onError} />)
  await flush()
  await act(async () => requests[0].resolve())
  view.rerender(<StickerForge source={{ type: 'text', text: 'broken' }} onError={onError} />)
  await flush()
  assert.deepEqual(errors, ['Invalid artwork'])
  assert.equal(view.container.firstElementChild?.getAttribute('data-status'), 'error')
  view.rerender(<StickerForge source={source} onError={onError} />)
  await flush()
  assert.equal(view.container.firstElementChild?.getAttribute('data-status'), 'ready')
  assert.equal(requests.length, 1)
})

test('a renderer initialization failure renders a useful status and reports the cause', async () => {
  const errors: string[] = []
  const view = render(<StickerForge source={source} onError={error => errors.push(error.message)} />)
  await flush()
  await act(async () => requests[0].reject(new Error('WebGL unavailable')))
  assert.deepEqual(errors, ['WebGL unavailable'])
  assert.match(view.getByRole('status').textContent!, /WebGL support/)
})

test('the supplied SVG sanitizer strips active content and external references', () => {
  Object.defineProperty(globalThis, 'DOMParser', { configurable: true, value: window.DOMParser })
  Object.defineProperty(globalThis, 'XMLSerializer', { configurable: true, value: window.XMLSerializer })
  const svg = sanitizeSvgMarkup('<svg xmlns="http://www.w3.org/2000/svg" onload="evil()"><script>evil()</script><foreignObject/><image href="https://example.com/a.png"/><path fill="url(https://example.com/x)" d="M0 0"/><circle fill="url(#local)"/></svg>')
  assert.doesNotMatch(svg, /script|foreignObject|onload|https:\/\/example/)
  assert.match(svg, /url\(#local\)/)
  assert.throws(() => sanitizeSvgMarkup('<div/>'), /not an SVG/)
})

test('the exterior alpha mask keeps enclosed transparent holes separate from sticker edges', () => {
  const alpha = new Uint8ClampedArray([
    0, 0, 0, 0, 0,
    0, 255, 255, 255, 0,
    0, 255, 0, 255, 0,
    0, 255, 255, 255, 0,
    0, 0, 0, 0, 0,
  ])
  const mask = createExteriorAlphaMask(alpha, 5, 5)
  assert.equal(mask[0], 1)
  assert.equal(mask[12], 0)
  assert.equal(mask[6], 0)
  assert.equal(mask[24], 1)
})
