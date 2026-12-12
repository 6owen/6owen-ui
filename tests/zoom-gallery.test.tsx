import { test, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { renderToString } from 'react-dom/server'
import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { ZoomGallery, ZoomImage } from '../components/ui/zoom-gallery'
import { zoomTarget } from '../components/ui/zoom-gallery/geometry'

const photo = { id: 'coast', src: '/coast-thumb.webp', fullSrc: '/coast-original.jpg', width: 2400, height: 1600, alt: 'Blue coast', title: 'At the coast' }
const originalFrame = globalThis.requestAnimationFrame, originalCancel = globalThis.cancelAnimationFrame
const originalMedia = window.matchMedia
const frames = new Map<number, FrameRequestCallback>()
let next = 0
beforeEach(() => {
  frames.clear(); next = 0
  globalThis.requestAnimationFrame = callback => { frames.set(++next, callback); return next }
  globalThis.cancelAnimationFrame = id => { frames.delete(id) }
})
afterEach(() => {
  cleanup()
  assert.equal(frames.size, 0, 'pending FLIP frames must be cancelled')
  globalThis.requestAnimationFrame = originalFrame; globalThis.cancelAnimationFrame = originalCancel; window.matchMedia = originalMedia
})
function tick() {
  act(() => { const pending = [...frames.values()]; frames.clear(); pending.forEach(callback => callback(performance.now())) })
}

test('SSR and idle interactions expose only lazy thumbnails, with no original-image requests', () => {
  const html = renderToString(<ZoomGallery images={[photo]} />)
  assert.ok(html.includes(photo.src))
  assert.equal(html.includes(photo.fullSrc), false)
  assert.ok(html.includes('loading="lazy"'))
  const view = render(<ZoomGallery images={[photo]} />)
  const trigger = view.getByRole('button', { name: 'Enlarge image: Blue coast' })
  fireEvent.pointerEnter(trigger)
  act(() => trigger.focus())
  assert.equal(document.querySelector(`img[src="${photo.fullSrc}"]`), null)
  assert.equal(document.querySelector('[role="dialog"]'), null)
})

test('activation requests the original while retaining a thumbnail placeholder until it loads', () => {
  const view = render(<ZoomGallery images={[photo]} />)
  const trigger = view.getByRole('button', { name: 'Enlarge image: Blue coast' })
  fireEvent.click(trigger, { detail: 1 })
  const dialog = view.getByRole('dialog', { name: photo.alt })
  assert.equal(dialog.dataset.state, 'opening')
  const full = dialog.querySelector<HTMLImageElement>('.zoom-gallery-original')!
  assert.equal(full.getAttribute('src'), photo.fullSrc)
  assert.equal(full.style.opacity, '0')
  assert.equal(dialog.querySelector('.zoom-gallery-placeholder')!.getAttribute('src'), photo.src)
  tick(); tick()
  assert.equal(dialog.dataset.state, 'open')
  fireEvent.load(full)
  assert.equal(full.style.opacity, '1')
  assert.equal(dialog.querySelector('[role="status"]'), null)
  fireEvent.keyDown(window, { key: 'Escape' })
  assert.equal(view.queryByRole('dialog'), null)
  assert.equal(document.activeElement, trigger)
})

test('failed originals can retry and keyboard focus stays inside the dialog', () => {
  const view = render(<ZoomGallery images={[photo]} />)
  const trigger = view.getByRole('button', { name: 'Enlarge image: Blue coast' })
  fireEvent.click(trigger)
  const full = document.querySelector<HTMLImageElement>('.zoom-gallery-original')!
  fireEvent.error(full)
  const close = view.getByRole('button', { name: 'Close image' })
  const retry = view.getByRole('button', { name: 'Retry' })
  assert.equal(document.activeElement, close)
  fireEvent.keyDown(close, { key: 'Tab' })
  assert.equal(document.activeElement, retry)
  fireEvent.keyDown(retry, { key: 'Tab' })
  assert.equal(document.activeElement, close)
  fireEvent.click(retry)
  assert.equal(document.activeElement, close)
  assert.equal(view.queryByRole('button', { name: 'Retry' }), null)
  assert.match(view.getByRole('status').textContent!, /Loading original/)
  assert.equal(full.getAttribute('src'), photo.fullSrc)
  fireEvent.click(close)
  assert.equal(view.queryByRole('dialog'), null)
})

test('viewport fitting preserves aspect ratio and never upscales a small original', () => {
  const small = zoomTarget(200, 100, 1440, 1000)
  assert.equal(small.width, 200)
  assert.equal(small.height, 100)
  const portrait = zoomTarget(2400, 3600, 390, 844, 112)
  assert.ok(portrait.width <= 326 && portrait.height <= 668)
  assert.ok(portrait.left >= 32 && portrait.top >= 32)
  assert.ok(Math.abs(portrait.width / portrait.height - 2 / 3) < 0.002)
})

test('unmount between the two entrance frames cancels both and restores background inert state', () => {
  const outside = document.createElement('button')
  outside.inert = true
  document.body.append(outside)
  const view = render(<ZoomGallery images={[photo]} />)
  fireEvent.click(view.getByRole('button', { name: 'Enlarge image: Blue coast' }), { detail: 1 })
  tick()
  assert.equal(frames.size, 1, 'the second frame is pending')
  view.unmount()
  assert.equal(frames.size, 0)
  assert.equal(document.querySelector('[role="dialog"]'), null)
  assert.equal(outside.inert, true, 'preexisting inert must be preserved')
  outside.remove()
})

test('animated close has a bounded fallback when transitionend is not delivered', context => {
  context.mock.timers.enable({ apis: ['setTimeout'] })
  const view = render(<ZoomGallery images={[photo]} />)
  fireEvent.click(view.getByRole('button', { name: 'Enlarge image: Blue coast' }), { detail: 1 })
  tick(); tick()
  fireEvent.click(view.getByRole('button', { name: 'Close image' }))
  assert.equal(view.getByRole('dialog').dataset.state, 'closing')
  act(() => context.mock.timers.tick(450))
  assert.equal(view.queryByRole('dialog'), null)
})

test('a Shadow DOM portal remains interactive while its background is isolated, then restores focus', () => {
  const host = document.createElement('div')
  document.body.append(host)
  const shadow = host.attachShadow({ mode: 'open' })
  const portal = document.createElement('div')
  shadow.append(portal)
  const view = render(<ZoomImage {...photo} portalContainer={portal} />)
  const trigger = view.getByRole('button', { name: 'Enlarge image: Blue coast' })
  try {
    fireEvent.click(trigger)
    const dialog = shadow.querySelector('[role="dialog"]')!
    assert.ok(dialog)
    assert.notEqual(host.inert, true, 'the shadow portal host must not be inert')
    assert.equal(view.container.inert, true)
    assert.equal(shadow.activeElement, dialog.querySelector('.zoom-gallery-close'))
    fireEvent.keyDown(window, { key: 'Escape' })
    assert.equal(shadow.querySelector('[role="dialog"]'), null)
    assert.notEqual(view.container.inert, true)
    assert.equal(document.activeElement, trigger)
  } finally { view.unmount(); host.remove() }
})

test('keyboard/reduced-motion activation skips animation and resizing dismisses immediately', () => {
  const view = render(<ZoomGallery images={[photo]} />)
  fireEvent.click(view.getByRole('button', { name: 'Enlarge image: Blue coast' }))
  assert.equal(view.getByRole('dialog').dataset.motion, 'instant')
  assert.equal(frames.size, 0)
  fireEvent.keyDown(window, { key: 'Escape' })
  window.matchMedia = query => ({ ...originalMedia(query), matches: true })
  fireEvent.click(view.getByRole('button', { name: 'Enlarge image: Blue coast' }), { detail: 1 })
  assert.equal(view.getByRole('dialog').dataset.motion, 'instant')
  fireEvent(window, new Event('resize'))
  assert.equal(view.queryByRole('dialog'), null)
})

test('replacing the original source dismisses obsolete content instead of mixing images', () => {
  const view = render(<ZoomGallery images={[photo]} />)
  fireEvent.click(view.getByRole('button', { name: 'Enlarge image: Blue coast' }))
  view.rerender(<ZoomGallery images={[{ ...photo, fullSrc: '/updated-original.jpg' }]} />)
  assert.equal(view.queryByRole('dialog'), null)
  fireEvent.click(view.getByRole('button', { name: 'Enlarge image: Blue coast' }))
  assert.equal(document.querySelector('.zoom-gallery-original')!.getAttribute('src'), '/updated-original.jpg')
  fireEvent.keyDown(window, { key: 'Escape' })
})

test('unmount removes every modal keyboard, gesture and viewport listener', () => {
  const add = window.addEventListener, remove = window.removeEventListener
  const types = new Set(['keydown', 'wheel', 'touchmove', 'scroll', 'resize'])
  const tracked = new Map([...types].map(type => [type, new Set<EventListenerOrEventListenerObject>()]))
  window.addEventListener = function(...args: Parameters<typeof add>) {
    const [type, listener] = args
    tracked.get(type)?.add(listener as EventListener)
    return add.call(window, ...args)
  } as typeof add
  window.removeEventListener = function(...args: Parameters<typeof remove>) {
    const [type, listener] = args
    tracked.get(type)?.delete(listener as EventListener)
    return remove.call(window, ...args)
  } as typeof remove
  try {
    const view = render(<ZoomGallery images={[photo]} />)
    fireEvent.click(view.getByRole('button', { name: 'Enlarge image: Blue coast' }))
    for (const type of types) assert.equal(tracked.get(type)!.size, 1)
    view.unmount()
    for (const listeners of tracked.values()) assert.equal(listeners.size, 0)
  } finally { cleanup(); window.addEventListener = add; window.removeEventListener = remove }
})
