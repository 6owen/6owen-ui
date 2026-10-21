import { test, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { GalleryFolder, type GalleryFolderItem } from '../components/ui/gallery-folder'

const items: GalleryFolderItem[] = [
  { id: 'portrait', src: '/portrait.svg', width: 60, height: 100 },
  { id: 'landscape', src: '/landscape.svg', width: 200, height: 100 },
  { id: 'square', src: '/square.svg', width: 100, height: 100 },
]
const frames = new Map<number, FrameRequestCallback>()
const mediaListeners = new Set<() => void>()
const originalFrame = globalThis.requestAnimationFrame
const originalCancel = globalThis.cancelAnimationFrame
const originalMedia = window.matchMedia
let nextFrame = 0, time = 0, reduced = false

beforeEach(() => {
  frames.clear(); mediaListeners.clear(); nextFrame = 0; time = 0; reduced = false
  globalThis.requestAnimationFrame = callback => { frames.set(++nextFrame, callback); return nextFrame }
  globalThis.cancelAnimationFrame = id => { frames.delete(id) }
  window.matchMedia = query => ({
    media: query, get matches() { return reduced },
    addEventListener: (_type: string, listener: () => void) => { mediaListeners.add(listener) },
    removeEventListener: (_type: string, listener: () => void) => { mediaListeners.delete(listener) },
  }) as MediaQueryList
})
afterEach(() => {
  cleanup()
  assert.equal(frames.size, 0, 'unmount must release pending frames')
  assert.equal(mediaListeners.size, 0, 'unmount must release preference listeners')
  globalThis.requestAnimationFrame = originalFrame
  globalThis.cancelAnimationFrame = originalCancel
  window.matchMedia = originalMedia
})

function tick() {
  act(() => {
    const pending = [...frames.entries()]
    frames.clear(); time += 1000 / 60
    for (const [, callback] of pending) callback(time)
  })
}
function settle() {
  let count = 0
  while (frames.size && count++ < 240) tick()
  assert.equal(frames.size, 0, 'springs must stop scheduling frames at rest')
}

test('hover raises the stack with preserved image proportions, then closes and stops at rest', () => {
  const view = render(<GalleryFolder items={items} />)
  const button = view.getByRole('button')
  settle()
  const preview = view.container.querySelector<HTMLImageElement>('.gallery-folder-preview')!
  const closedBottom = parseFloat(preview.style.bottom)
  fireEvent.pointerEnter(button)
  assert.equal(button.getAttribute('aria-expanded'), 'true')
  settle()
  assert.ok(parseFloat(preview.style.bottom) > closedBottom)
  assert.equal(parseFloat(preview.style.width) / parseFloat(preview.style.height), 0.6)
  assert.equal(preview.style.transform, 'rotate(0deg)')
  fireEvent.pointerLeave(button)
  assert.equal(button.getAttribute('aria-expanded'), 'false')
  settle()
  assert.equal(parseFloat(preview.style.bottom), closedBottom)
})

test('keyboard focus opens the stack, Escape dismisses, and native activation reaches the caller', () => {
  let clicks = 0
  const view = render(<GalleryFolder items={items} aria-label="Favorites" onClick={() => clicks++} />)
  const button = view.getByRole('button', { name: 'Favorites' })
  act(() => button.focus())
  assert.equal(button.getAttribute('aria-expanded'), 'true')
  fireEvent.click(button)
  assert.equal(clicks, 1)
  fireEvent.keyDown(button, { key: 'Escape' })
  assert.equal(button.getAttribute('aria-expanded'), 'false')
  assert.notEqual(document.activeElement, button)
  settle()
})

test('controlled expansion, hidden artwork and disabled interaction are respected', () => {
  let clicks = 0
  const view = render(<GalleryFolder items={items} expanded={false} />)
  const button = view.getByRole('button')
  fireEvent.pointerEnter(button)
  assert.equal(button.getAttribute('aria-expanded'), 'false')
  view.rerender(<GalleryFolder items={items} expanded />)
  assert.equal(button.getAttribute('aria-expanded'), 'true')
  view.rerender(<GalleryFolder items={items} expanded disabled showPreviews={false} onClick={() => clicks++} />)
  assert.equal(button.getAttribute('aria-expanded'), 'false')
  assert.equal(view.container.querySelectorAll('img').length, 0)
  fireEvent.click(button)
  assert.equal(clicks, 0)
  settle()
})

test('multiple folders use distinct SVG paint IDs and bound the number of previews', () => {
  const many = Array.from({ length: 14 }, (_, index) => ({ id: `${index}`, src: '/sticker.svg', width: NaN, height: 0 }))
  const view = render(<><GalleryFolder items={many} color="invalid" /><GalleryFolder items={items} /></>)
  const gradients = [...view.container.querySelectorAll('linearGradient')]
  assert.notEqual(gradients[0].id, gradients[1].id)
  assert.equal(view.container.querySelectorAll('img').length, 13)
  assert.equal(view.container.innerHTML.includes('NaN'), false)
  settle()
})

test('unmount cancels animations in flight and removes every media preference listener', () => {
  const view = render(<GalleryFolder items={items} />)
  fireEvent.pointerEnter(view.getByRole('button'))
  tick()
  assert.ok(frames.size > 0)
  assert.equal(mediaListeners.size, 2)
  view.unmount()
  assert.equal(frames.size, 0)
  assert.equal(mediaListeners.size, 0)
})

test('explicit reduced motion and a live OS preference change snap to the target', () => {
  const view = render(<GalleryFolder items={items} reducedMotion />)
  fireEvent.pointerEnter(view.getByRole('button'))
  tick()
  assert.equal(frames.size, 0)
  assert.equal(view.container.querySelector<HTMLImageElement>('img')!.style.transform, 'rotate(0deg)')
  view.rerender(<GalleryFolder items={items} />)
  fireEvent.pointerLeave(view.getByRole('button'))
  tick()
  assert.ok(frames.size > 0)
  act(() => { reduced = true; for (const listener of mediaListeners) listener() })
  tick()
  assert.equal(frames.size, 0)
  assert.notEqual(view.container.querySelector<HTMLImageElement>('img')!.style.transform, 'rotate(0deg)')
})
