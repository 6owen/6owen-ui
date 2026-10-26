import { test, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { Carousel } from '../components/ui/carousel'

const items = ['a', 'b', 'c', 'd', 'e'].map(id => ({ id, src: `/${id}.jpg`, alt: `Photo ${id}` }))
const frames = new Map<number, FrameRequestCallback>()
const mediaListeners = new Set<() => void>()
const intersections = new Set<TestIntersectionObserver>()
const resizes = new Set<TestResizeObserver>()
const originals = {
  frame: globalThis.requestAnimationFrame, cancel: globalThis.cancelAnimationFrame,
  windowFrame: window.requestAnimationFrame, windowCancel: window.cancelAnimationFrame,
  media: window.matchMedia, intersection: globalThis.IntersectionObserver, resize: globalThis.ResizeObserver,
  now: Object.getOwnPropertyDescriptor(performance, 'now'),
  hidden: Object.getOwnPropertyDescriptor(document, 'hidden'),
  visibility: Object.getOwnPropertyDescriptor(document, 'visibilityState'),
}
let clock = 1000, nextFrame = 0, reduced = false, hidden = false

class TestIntersectionObserver {
  target: Element | null = null
  constructor(readonly callback: IntersectionObserverCallback) {}
  observe(target: Element) { this.target = target; intersections.add(this) }
  unobserve() { this.target = null; intersections.delete(this) }
  disconnect() { this.unobserve() }
  emit(isIntersecting: boolean) {
    this.callback([{ target: this.target, isIntersecting } as IntersectionObserverEntry], this as unknown as IntersectionObserver)
  }
}

class TestResizeObserver {
  target: Element | null = null
  constructor(readonly callback: ResizeObserverCallback) {}
  observe(target: Element) { this.target = target; resizes.add(this) }
  unobserve() { this.target = null; resizes.delete(this) }
  disconnect() { this.unobserve() }
}

beforeEach(() => {
  frames.clear(); mediaListeners.clear(); intersections.clear(); resizes.clear()
  clock = 1000; nextFrame = 0; reduced = false; hidden = false
  globalThis.requestAnimationFrame = window.requestAnimationFrame = callback => { frames.set(++nextFrame, callback); return nextFrame }
  globalThis.cancelAnimationFrame = window.cancelAnimationFrame = id => { frames.delete(id) }
  Object.defineProperty(performance, 'now', { configurable: true, value: () => clock })
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => hidden })
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => hidden ? 'hidden' : 'visible' })
  globalThis.IntersectionObserver = window.IntersectionObserver = TestIntersectionObserver as unknown as typeof IntersectionObserver
  globalThis.ResizeObserver = window.ResizeObserver = TestResizeObserver as unknown as typeof ResizeObserver
  window.matchMedia = query => ({
    media: query, get matches() { return reduced },
    addEventListener: (_type: string, listener: () => void) => { mediaListeners.add(listener) },
    removeEventListener: (_type: string, listener: () => void) => { mediaListeners.delete(listener) },
  }) as MediaQueryList
})

afterEach(() => {
  cleanup()
  assert.equal(frames.size, 0, 'unmount must cancel glide, spin and hover frames')
  assert.equal(mediaListeners.size, 0, 'unmount must remove motion preference listeners')
  assert.equal(intersections.size, 0, 'unmount must disconnect intersection observers')
  assert.equal(resizes.size, 0, 'unmount must disconnect resize observers')
  globalThis.requestAnimationFrame = originals.frame; globalThis.cancelAnimationFrame = originals.cancel
  window.requestAnimationFrame = originals.windowFrame; window.cancelAnimationFrame = originals.windowCancel
  window.matchMedia = originals.media
  globalThis.IntersectionObserver = window.IntersectionObserver = originals.intersection
  globalThis.ResizeObserver = window.ResizeObserver = originals.resize
  for (const [object, property, descriptor] of [[performance, 'now', originals.now], [document, 'hidden', originals.hidden], [document, 'visibilityState', originals.visibility]] as const) {
    if (descriptor) Object.defineProperty(object, property, descriptor)
    else Reflect.deleteProperty(object, property)
  }
})

function tick(milliseconds = 1000 / 60) {
  act(() => {
    clock += milliseconds
    const pending = [...frames.values()]
    frames.clear()
    for (const callback of pending) callback(clock)
  })
}

function settleFrames() {
  let attempts = 0
  while (frames.size && attempts++ < 360) tick()
  assert.equal(frames.size, 0, 'settled carousels with spin disabled must park their loop')
}

function trackIn(container: ParentNode) { return container.querySelector<HTMLElement>('.carousel-track')! }
function active(track: HTMLElement) { return Number(track.dataset.activeIndex) }
function transforms(container: ParentNode) { return [...container.querySelectorAll<HTMLElement>('.carousel-slot')].map(slot => slot.style.transform) }

function resize(container: ParentNode, width = 476) {
  const track = trackIn(container)
  const height = width * 340 / 476
  const bounds = { x: 0, y: 0, top: 0, left: 0, right: width, bottom: height, width, height, toJSON() {} }
  for (const element of [track, track.parentElement!]) {
    Object.defineProperty(element, 'getBoundingClientRect', { configurable: true, value: () => bounds })
    Object.defineProperty(element, 'clientWidth', { configurable: true, value: width })
  }
  act(() => {
    for (const observer of resizes) observer.callback([{ target: observer.target, contentRect: bounds } as ResizeObserverEntry], observer as unknown as ResizeObserver)
  })
}

function pointer(track: HTMLElement, type: string, clientX: number, options: { id?: number; primary?: boolean; button?: number; pointerType?: string } = {}) {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true, clientX, clientY: 170, button: options.button ?? 0 })
  Object.defineProperties(event, {
    pointerId: { value: options.id ?? 1 }, isPrimary: { value: options.primary ?? true },
    pointerType: { value: options.pointerType ?? 'mouse' }, timeStamp: { value: clock },
  })
  fireEvent(track, event)
}

test('keyboard rotation crosses the seam in the same direction and accumulates rapid commands', () => {
  const view = render(<Carousel items={items} initialIndex={4} float={0} sink={0} aria-label="Travel photos" />)
  const track = view.getByRole('group', { name: 'Travel photos' })
  assert.equal(track.getAttribute('aria-roledescription'), 'carousel')
  assert.equal(active(track), 4)
  const xOf = (transform: string) => Number(transform.match(/translate\((-?[\d.]+)px,\s*-?[\d.]+px\)/)![1])
  const before = xOf(transforms(view.container)[0])
  fireEvent.keyDown(track, { key: 'ArrowRight' })
  tick()
  assert.ok(xOf(transforms(view.container)[0]) < before, 'last-to-first navigation must continue forward, not reverse through four cards')
  settleFrames()
  assert.equal(active(track), 0)
  for (let count = 0; count < 3; count++) fireEvent.keyDown(track, { key: 'ArrowLeft' })
  settleFrames()
  assert.equal(active(track), 2, 'rapid commands must accumulate from the pending target')
  assert.ok(view.getByRole('status').textContent)
})

test('item changes retain the active identity and empty or single-item rings stay safe', () => {
  const view = render(<Carousel items={items.slice(0, 3)} initialIndex={99} float={0} sink={0} />)
  let track = trackIn(view.container)
  assert.equal(active(track), 2)
  assert.deepEqual([...view.container.querySelectorAll('img')].map(image => image.alt), ['Photo a', 'Photo b', 'Photo c'])
  view.rerender(<Carousel items={[items[2], items[0], items[1]]} float={0} sink={0} />)
  settleFrames()
  assert.equal(active(track), 0, 'reordering must retain photo c as the active item')
  view.rerender(<Carousel items={[]} spin={2} float={0} sink={0} />)
  track = trackIn(view.container)
  assert.equal(active(track), -1)
  fireEvent.keyDown(track, { key: 'ArrowRight' })
  pointer(track, 'pointerdown', 200)
  pointer(track, 'pointermove', 100)
  pointer(track, 'pointerup', 100)
  assert.equal(view.container.querySelectorAll('.carousel-slot').length, 0)
  settleFrames()
  assert.equal(frames.size, 0)
  view.rerender(<Carousel items={[items[0]]} spin={2} float={0} sink={0} />)
  fireEvent.keyDown(track, { key: 'ArrowLeft' })
  assert.equal(active(track), 0)
  settleFrames()
  assert.equal(frames.size, 0)
  assert.equal(/NaN|Infinity/.test(view.container.innerHTML), false)
})

test('one primary pointer owns the drag and cancel or lost capture never adds throw velocity', () => {
  const view = render(<Carousel items={items} initialIndex={0} float={0} sink={0} />)
  const track = trackIn(view.container)
  resize(view.container)
  pointer(track, 'pointerdown', 238, { button: 2 })
  pointer(track, 'pointermove', 98)
  pointer(track, 'pointerdown', 238, { id: 2, primary: false, pointerType: 'touch' })
  pointer(track, 'pointermove', 98, { id: 2 })
  assert.equal(active(track), 0)
  pointer(track, 'pointerdown', 238)
  pointer(track, 'pointermove', 98, { id: 2 })
  pointer(track, 'pointerup', 98, { id: 2 })
  assert.equal(active(track), 0)
  clock += 10
  pointer(track, 'pointermove', 70)
  pointer(track, 'pointercancel', 70)
  settleFrames()
  assert.equal(active(track), 1, 'a cancelled 1.2-card drag should settle locally without flick carry')
  pointer(track, 'pointerdown', 238)
  clock += 10
  pointer(track, 'pointermove', 70)
  pointer(track, 'lostpointercapture', 70)
  settleFrames()
  assert.equal(active(track), 2)
  assert.notEqual(track.dataset.held, 'true')
})

test('fresh short flicks carry, while pausing before release discards stale velocity', () => {
  const fresh = render(<Carousel items={items} initialIndex={0} float={0} sink={0} />)
  const first = trackIn(fresh.container)
  resize(fresh.container)
  pointer(first, 'pointerdown', 238)
  clock += 10
  pointer(first, 'pointermove', 196)
  pointer(first, 'pointerup', 196)
  settleFrames()
  assert.equal(active(first), 2)
  fresh.unmount()
  const stale = render(<Carousel items={items} initialIndex={0} float={0} sink={0} />)
  const second = trackIn(stale.container)
  resize(stale.container)
  pointer(second, 'pointerdown', 238)
  clock += 10
  pointer(second, 'pointermove', 196)
  clock += 150
  pointer(second, 'pointerup', 196)
  settleFrames()
  assert.equal(active(second), 0)
})

test('a swipe covers the same number of cards at full and half responsive scale', () => {
  const states: string[][] = []
  for (const width of [476, 238]) {
    const view = render(<Carousel items={items} initialIndex={0} float={0} sink={0} />)
    const track = trackIn(view.container)
    resize(view.container, width)
    const start = width / 2
    pointer(track, 'pointerdown', start)
    clock += 100
    pointer(track, 'pointermove', start - 140 * width / 476)
    pointer(track, 'pointercancel', start - 140 * width / 476)
    settleFrames()
    assert.equal(active(track), 1)
    states.push(transforms(view.container))
    view.unmount()
  }
  assert.deepEqual(states[0], states[1], 'responsive scaling must not double the drag distance needed')
})

test('reduced motion snaps navigation, stops spin, and cancels in-flight work on preference changes', () => {
  const view = render(<Carousel items={items} initialIndex={0} spin={2} reducedMotion float={0} sink={0} />)
  const track = trackIn(view.container)
  assert.equal(frames.size, 0)
  fireEvent.keyDown(track, { key: 'ArrowRight' })
  assert.equal(active(track), 1)
  assert.equal(frames.size, 0)
  resize(view.container)
  pointer(track, 'pointerdown', 238)
  assert.equal(track.dataset.held, 'true')
  clock += 100
  pointer(track, 'pointermove', 98)
  assert.equal(active(track), 2, 'reduced motion must retain direct pointer manipulation')
  clock += 150
  pointer(track, 'pointerup', 98)
  assert.equal(active(track), 2)
  assert.equal(frames.size, 0)
  act(() => track.blur())
  view.rerender(<Carousel items={items} spin={2} float={0} sink={0} />)
  tick(); tick()
  assert.ok(frames.size > 0)
  act(() => { reduced = true; for (const listener of mediaListeners) listener() })
  assert.equal(frames.size, 0)
  fireEvent.keyDown(track, { key: 'ArrowRight' })
  assert.equal(active(track), 3)
  pointer(track, 'pointerdown', 238)
  clock += 100
  pointer(track, 'pointermove', 378)
  assert.equal(active(track), 2, 'live system reduced motion must also allow dragging')
  clock += 150
  pointer(track, 'pointerup', 378)
  assert.equal(frames.size, 0)
  view.unmount()
  assert.equal(intersections.size, 0)
  assert.equal(resizes.size, 0)
})

test('automatic spin yields to hover, focus, dragging, document visibility, offscreen state and pause', () => {
  const view = render(<Carousel items={items} initialIndex={0} spin={2} float={0} sink={0} />)
  const track = trackIn(view.container)
  resize(view.container)
  const initial = transforms(view.container)
  tick(); tick(); tick()
  assert.notDeepEqual(transforms(view.container), initial)
  fireEvent.keyDown(track, { key: 'ArrowRight' })
  tick(1000)
  assert.equal(active(track), 1)
  assert.ok(transforms(view.container)[1].includes('translate(0.00px, 0.00px)'),
    'the settle must reach its target before spin is allowed to advance again')
  fireEvent.pointerEnter(track)
  settleFrames()
  const hovered = transforms(view.container)
  tick(100)
  assert.deepEqual(transforms(view.container), hovered)
  fireEvent.pointerLeave(track)
  tick(); tick()
  assert.ok(frames.size > 0)
  act(() => track.focus())
  settleFrames()
  const focused = transforms(view.container)
  tick(100)
  assert.deepEqual(transforms(view.container), focused)
  pointer(track, 'pointerdown', 238)
  tick(100)
  assert.deepEqual(transforms(view.container), focused)
  pointer(track, 'pointercancel', 238)
  settleFrames()
  act(() => track.blur())
  tick(); tick()
  act(() => { hidden = true; document.dispatchEvent(new Event('visibilitychange')) })
  assert.equal(frames.size, 0)
  const observer = [...intersections][0]
  act(() => observer.emit(false))
  act(() => { hidden = false; document.dispatchEvent(new Event('visibilitychange')) })
  assert.equal(frames.size, 0)
  act(() => observer.emit(true))
  tick(); tick()
  assert.ok(frames.size > 0)
  view.rerender(<Carousel items={items} spin={2} paused float={0} sink={0} />)
  assert.equal(frames.size, 0)
})

test('hover presses only its own card and returns to rest without moving the ring', () => {
  const view = render(<Carousel items={items} initialIndex={0} float={0} />)
  const card = view.container.querySelector<HTMLElement>('.carousel-card')!
  Object.defineProperty(card, 'getBoundingClientRect', { configurable: true, value: () => ({ left: 0, top: 0, width: 206, height: 292 }) })
  const ring = transforms(view.container)
  const rest = card.style.transform
  pointer(card, 'pointermove', 196)
  settleFrames()
  assert.notEqual(card.style.transform, rest)
  assert.deepEqual(transforms(view.container), ring, 'hover tilt belongs to the card, not the ring position')
  assert.equal(frames.size, 0, 'a steady hover should not retain an active RAF')
  fireEvent.pointerOut(card, { relatedTarget: null })
  settleFrames()
  assert.equal(card.style.transform, rest)
  pointer(card, 'pointermove', 196)
  tick()
  assert.ok(frames.size > 0)
  act(() => { hidden = true; document.dispatchEvent(new Event('visibilitychange')) })
  assert.equal(frames.size, 0)
  assert.equal(card.style.transform, rest)
})
