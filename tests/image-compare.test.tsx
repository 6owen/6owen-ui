import { test, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { Compare, ImageCompare } from '../components/ui/image-compare'

const frames = new Map<number, FrameRequestCallback>()
const mediaListeners = new Set<() => void>()
const observers = new Set<TestResizeObserver>()
const originalFrame = globalThis.requestAnimationFrame
const originalCancel = globalThis.cancelAnimationFrame
const originalMedia = window.matchMedia
const originalResize = globalThis.ResizeObserver
const originalNow = Object.getOwnPropertyDescriptor(performance, 'now')
let nextFrame = 0, time = 1000, reduced = false

class TestResizeObserver {
  target: Element | null = null
  constructor(public callback: ResizeObserverCallback) {}
  observe(target: Element) { this.target = target; observers.add(this) }
  unobserve() { this.target = null; observers.delete(this) }
  disconnect() { this.unobserve() }
}

beforeEach(() => {
  frames.clear(); mediaListeners.clear(); observers.clear()
  nextFrame = 0; time = 1000; reduced = false
  globalThis.requestAnimationFrame = callback => { frames.set(++nextFrame, callback); return nextFrame }
  globalThis.cancelAnimationFrame = id => { frames.delete(id) }
  Object.defineProperty(performance, 'now', { configurable: true, value: () => time })
  window.matchMedia = query => ({
    media: query, get matches() { return reduced },
    addEventListener: (_type: string, listener: () => void) => { mediaListeners.add(listener) },
    removeEventListener: (_type: string, listener: () => void) => { mediaListeners.delete(listener) },
  }) as MediaQueryList
  globalThis.ResizeObserver = TestResizeObserver as unknown as typeof ResizeObserver
  window.ResizeObserver = globalThis.ResizeObserver
})

afterEach(() => {
  cleanup()
  assert.equal(frames.size, 0, 'unmount must cancel scheduled animation frames')
  assert.equal(mediaListeners.size, 0, 'unmount must remove media preference listeners')
  assert.equal(observers.size, 0, 'unmount must disconnect resize observers')
  globalThis.requestAnimationFrame = originalFrame
  globalThis.cancelAnimationFrame = originalCancel
  window.matchMedia = originalMedia
  globalThis.ResizeObserver = originalResize
  window.ResizeObserver = originalResize
  if (originalNow) Object.defineProperty(performance, 'now', originalNow)
  else Reflect.deleteProperty(performance, 'now')
})

function tick(milliseconds = 1000 / 60) {
  act(() => {
    time += milliseconds
    const pending = [...frames.values()]
    frames.clear()
    for (const callback of pending) callback(time)
  })
}

function settle() {
  let count = 0
  while (frames.size && count++ < 360) tick()
  assert.equal(frames.size, 0, 'motion must stop scheduling frames at rest')
}

function measure(element: HTMLElement, width = 270, height = 360) {
  const size = [{ inlineSize: width, blockSize: height }]
  const rect = { x: 0, y: 0, top: 0, left: 0, right: width, bottom: height, width, height, toJSON() { return this } }
  Object.defineProperty(element, 'getBoundingClientRect', { configurable: true, value: () => rect })
  act(() => {
    for (const observer of observers) {
      if (observer.target === element) observer.callback([{ target: element, contentRect: rect, borderBoxSize: size, contentBoxSize: size, devicePixelContentBoxSize: size }], observer as unknown as ResizeObserver)
    }
  })
}

function pointer(element: HTMLElement, type: string, clientX: number, options: { id?: number; primary?: boolean; button?: number; pointerType?: string } = {}) {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true, clientX, clientY: 180, button: options.button ?? 0 })
  Object.defineProperties(event, {
    pointerId: { value: options.id ?? 1 },
    isPrimary: { value: options.primary ?? true },
    pointerType: { value: options.pointerType ?? 'mouse' },
  })
  fireEvent(element, event)
}

function value(slider: HTMLElement) { return Number(slider.getAttribute('aria-valuenow')) }

test('keyboard targets accumulate, clamp to both ends, and stop animating at rest', () => {
  assert.equal(ImageCompare, Compare)
  const view = render(<Compare aria-label="Retouch comparison" />)
  const slider = view.getByRole('slider', { name: 'Retouch comparison' })
  assert.equal(value(slider), 50)
  fireEvent.keyDown(slider, { key: 'ArrowRight' })
  fireEvent.keyDown(slider, { key: 'ArrowRight' })
  settle()
  assert.equal(value(slider), 70)
  fireEvent.keyDown(slider, { key: 'End' })
  settle()
  assert.equal(value(slider), 100)
  fireEvent.keyDown(slider, { key: 'ArrowRight' })
  settle()
  assert.equal(value(slider), 100)
  fireEvent.keyDown(slider, { key: 'Home' })
  fireEvent.keyDown(slider, { key: 'ArrowLeft' })
  settle()
  assert.equal(value(slider), 0)
  assert.ok(slider.getAttribute('aria-valuetext'))
})

test('only the captured primary pointer moves the divider and cancellation clears the drag', () => {
  const view = render(<Compare />)
  const slider = view.getByRole('slider')
  measure(slider)
  pointer(slider, 'pointerdown', 240, { button: 2 })
  pointer(slider, 'pointerdown', 240, { id: 2, primary: false, pointerType: 'touch' })
  settle()
  assert.equal(value(slider), 50)
  assert.equal(slider.hasAttribute('data-held'), false)

  pointer(slider, 'pointerdown', 135, { id: 1 })
  assert.equal(slider.hasAttribute('data-held'), true)
  pointer(slider, 'pointermove', 216, { id: 2 })
  pointer(slider, 'pointerup', 216, { id: 2 })
  assert.equal(value(slider), 50)
  assert.equal(slider.hasAttribute('data-held'), true)
  time += 20
  pointer(slider, 'pointermove', 189, { id: 1 })
  assert.equal(value(slider), 70)
  pointer(slider, 'pointercancel', 189, { id: 1 })
  assert.equal(slider.hasAttribute('data-held'), false)
  pointer(slider, 'pointermove', 27, { id: 1 })
  settle()
  assert.equal(value(slider), 70)
})

test('a fresh flick reaches its edge but holding after the same fast move preserves the position', () => {
  const first = render(<Compare />)
  const flickSlider = first.getByRole('slider')
  measure(flickSlider)
  pointer(flickSlider, 'pointerdown', 135)
  time += 10
  pointer(flickSlider, 'pointermove', 216)
  pointer(flickSlider, 'pointerup', 216)
  settle()
  assert.equal(value(flickSlider), 100)
  first.unmount()

  const second = render(<Compare />)
  const heldSlider = second.getByRole('slider')
  measure(heldSlider)
  pointer(heldSlider, 'pointerdown', 135)
  time += 10
  pointer(heldSlider, 'pointermove', 216)
  time += 150
  pointer(heldSlider, 'pointerup', 216)
  settle()
  assert.equal(value(heldSlider), 80, 'stale velocity must not cause an unexpected edge glide')
})

test('losing pointer capture ends interaction without an accidental flick', () => {
  const view = render(<Compare />)
  const slider = view.getByRole('slider')
  measure(slider)
  pointer(slider, 'pointerdown', 135)
  time += 10
  pointer(slider, 'pointermove', 81)
  pointer(slider, 'lostpointercapture', 81)
  assert.equal(slider.hasAttribute('data-held'), false)
  pointer(slider, 'pointerup', 81)
  settle()
  assert.equal(value(slider), 30)
})

test('explicit and live reduced-motion preferences snap targets and cleanup stops in-flight work', () => {
  const view = render(<Compare reducedMotion />)
  const slider = view.getByRole('slider')
  fireEvent.keyDown(slider, { key: 'ArrowRight' })
  assert.equal(value(slider), 60)
  assert.equal(frames.size, 0)
  view.rerender(<Compare />)
  fireEvent.keyDown(slider, { key: 'End' })
  tick()
  assert.ok(frames.size > 0)
  act(() => { reduced = true; for (const listener of mediaListeners) listener() })
  settle()
  assert.equal(value(slider), 100)
  act(() => { reduced = false; for (const listener of mediaListeners) listener() })
  fireEvent.keyDown(slider, { key: 'Home' })
  tick()
  assert.ok(frames.size > 0)
  view.unmount()
  assert.equal(frames.size, 0)
  assert.equal(mediaListeners.size, 0)
  assert.equal(observers.size, 0)
})

test('resize keeps the curved mask and divider in the same local coordinates', () => {
  const view = render(<Compare />)
  const slider = view.getByRole('slider')
  measure(slider, 180, 240)
  pointer(slider, 'pointerdown', 90)
  time += 10
  pointer(slider, 'pointermove', 126)
  tick()
  const path = view.container.querySelector('.image-compare-line path')!.getAttribute('d')!
  const clip = view.container.querySelector<HTMLElement>('.image-compare-before')!.style.clipPath
  const numbers = (text: string) => [...text.matchAll(/-?\d+(?:\.\d+)?/g)].map(match => Number(match[0]))
  const curve = numbers(path)
  assert.deepEqual(numbers(clip).slice(2, 8), curve, 'mask and visible line must use exactly the same curve')
  assert.equal(curve[3], 120)
  assert.equal(curve[5], 240)
  assert.equal(value(slider), 70)
})

test('custom photos and labels replace the demo and remain configurable after mounting', () => {
  const view = render(<Compare beforeSrc="/raw.jpg" afterSrc="/edit.jpg" beforeLabel="Raw" afterLabel="Edited" />)
  const before = view.container.querySelector<HTMLImageElement>('.image-compare-before img')!
  const after = [...view.container.querySelectorAll('img')].find(image => image !== before)!
  assert.equal(before.getAttribute('src'), '/raw.jpg')
  assert.equal(after.getAttribute('src'), '/edit.jpg')
  assert.equal(before.style.filter.includes('grayscale'), false)
  assert.equal(view.container.querySelectorAll('.image-compare-tag').length, 2)
  assert.ok(view.getByText('Raw'))
  assert.ok(view.getByText('Edited'))
  view.rerender(<Compare beforeSrc="/raw-new.jpg" afterSrc="/edit-new.jpg" labels={false} corner={28} />)
  assert.equal(before.getAttribute('src'), '/raw-new.jpg')
  assert.equal(after.getAttribute('src'), '/edit-new.jpg')
  assert.equal(view.container.querySelectorAll('.image-compare-tag').length, 0)
  assert.equal(view.getByRole('slider').style.borderRadius, '28px')
  view.rerender(<Compare afterSrc="/single-photo.jpg" />)
  assert.equal(before.getAttribute('src'), '/single-photo.jpg')
  assert.equal(after.getAttribute('src'), '/single-photo.jpg')
  assert.ok(before.style.filter.includes('grayscale'), 'single-photo mode should supply the before treatment')
})
