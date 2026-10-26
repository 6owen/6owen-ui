import { test, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { Watcher, EyeTracker } from '../components/ui/eye-tracker'

const frames = new Map<number, FrameRequestCallback>()
const timers = new Map<number, { due: number; run: () => void }>()
const observers = new Set<TestObserver>()
const mediaListeners = new Set<() => void>()
const originals = {
  frame: globalThis.requestAnimationFrame, cancel: globalThis.cancelAnimationFrame,
  windowFrame: window.requestAnimationFrame, windowCancel: window.cancelAnimationFrame,
  timeout: globalThis.setTimeout, clearTimeout: globalThis.clearTimeout,
  windowTimeout: window.setTimeout, windowClearTimeout: window.clearTimeout,
  observer: globalThis.IntersectionObserver, media: window.matchMedia,
  now: Object.getOwnPropertyDescriptor(performance, 'now'),
  hidden: Object.getOwnPropertyDescriptor(document, 'hidden'),
  visibility: Object.getOwnPropertyDescriptor(document, 'visibilityState'),
  random: Math.random,
}
let clock = 1000, sequence = 0, reduced = false, hidden = false

class TestObserver {
  target: Element | null = null
  constructor(readonly callback: IntersectionObserverCallback) {}
  observe(target: Element) { this.target = target; observers.add(this) }
  unobserve() { this.target = null; observers.delete(this) }
  disconnect() { this.unobserve() }
  emit(isIntersecting: boolean) {
    this.callback([{ target: this.target, isIntersecting } as IntersectionObserverEntry], this as unknown as IntersectionObserver)
  }
}

beforeEach(() => {
  frames.clear(); timers.clear(); observers.clear(); mediaListeners.clear()
  clock = 1000; sequence = 0; reduced = false; hidden = false
  globalThis.requestAnimationFrame = window.requestAnimationFrame = callback => { frames.set(++sequence, callback); return sequence }
  globalThis.cancelAnimationFrame = window.cancelAnimationFrame = id => { frames.delete(id) }
  const schedule = (callback: (...args: unknown[]) => void, delay = 0, ...args: unknown[]) => {
    const id = ++sequence
    timers.set(id, { due: clock + Math.max(0, delay), run: () => callback(...args) })
    return id
  }
  globalThis.setTimeout = schedule as unknown as typeof setTimeout
  window.setTimeout = schedule as unknown as typeof window.setTimeout
  globalThis.clearTimeout = window.clearTimeout = ((id: number) => { timers.delete(id) }) as typeof window.clearTimeout
  Object.defineProperty(performance, 'now', { configurable: true, value: () => clock })
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => hidden })
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => hidden ? 'hidden' : 'visible' })
  globalThis.IntersectionObserver = window.IntersectionObserver = TestObserver as unknown as typeof IntersectionObserver
  window.matchMedia = query => ({
    media: query, get matches() { return reduced },
    addEventListener: (_event: string, listener: () => void) => { mediaListeners.add(listener) },
    removeEventListener: (_event: string, listener: () => void) => { mediaListeners.delete(listener) },
  }) as MediaQueryList
  Math.random = () => 0.25
})

afterEach(() => {
  cleanup()
  assert.equal(frames.size, 0, 'unmount must cancel animation frames')
  assert.equal(timers.size, 0, 'unmount must clear blink, glance and bubble timers')
  assert.equal(observers.size, 0, 'unmount must disconnect visibility observers')
  assert.equal(mediaListeners.size, 0, 'unmount must remove motion preference listeners')
  globalThis.requestAnimationFrame = originals.frame; globalThis.cancelAnimationFrame = originals.cancel
  window.requestAnimationFrame = originals.windowFrame; window.cancelAnimationFrame = originals.windowCancel
  globalThis.setTimeout = originals.timeout; globalThis.clearTimeout = originals.clearTimeout
  window.setTimeout = originals.windowTimeout; window.clearTimeout = originals.windowClearTimeout
  globalThis.IntersectionObserver = window.IntersectionObserver = originals.observer
  window.matchMedia = originals.media; Math.random = originals.random
  for (const [object, property, descriptor] of [[performance, 'now', originals.now], [document, 'hidden', originals.hidden], [document, 'visibilityState', originals.visibility]] as const) {
    if (descriptor) Object.defineProperty(object, property, descriptor)
    else Reflect.deleteProperty(object, property)
  }
})

function tick() {
  act(() => {
    clock += 1000 / 60
    const pending = [...frames.values()]
    frames.clear()
    for (const callback of pending) callback(clock)
  })
}

function settle() {
  let attempts = 0
  while (frames.size && attempts++ < 360) tick()
  assert.equal(frames.size, 0, 'the eye animation must park after settling')
}

function advance(milliseconds: number) {
  const end = clock + milliseconds
  let attempts = 0
  while (attempts++ < 1000) {
    const next = [...timers].sort((a, b) => a[1].due - b[1].due)[0]
    if (!next || next[1].due > end) break
    clock = Math.max(clock, next[1].due)
    timers.delete(next[0])
    act(next[1].run)
  }
  assert.ok(attempts < 1000, 'timers must not recurse without advancing time')
  clock = end
}

function rect(element: Element, left: number, top: number, width: number, height: number) {
  Object.defineProperty(element, 'getBoundingClientRect', { configurable: true, value: () => ({ x: left, y: top, left, top, right: left + width, bottom: top + height, width, height, toJSON() {} }) })
}

function point(target: EventTarget, x: number, y: number, type = 'pointermove') {
  act(() => target.dispatchEvent(new MouseEvent(type, { bubbles: true, clientX: x, clientY: y })))
}

function eyeTransforms(container: ParentNode) {
  return [...container.querySelectorAll('.eye-tracker-eye')].map(eye => eye.parentElement!.getAttribute('transform'))
}

function setupScope() {
  const view = render(<div data-eye-tracker-scope><Watcher /></div>)
  const scope = view.container.firstElementChild!
  const tracker = view.container.querySelector('[data-eye-tracker]')!
  rect(scope, 0, 0, 400, 300); rect(tracker, 150, 100, 100, 100)
  settle()
  return { ...view, scope, tracker }
}

test('the eyes follow only their local scope and return to center when it is left', () => {
  assert.equal(EyeTracker, Watcher)
  const view = setupScope()
  const initial = eyeTransforms(view.container)
  point(window, 390, 30)
  settle()
  assert.deepEqual(eyeTransforms(view.container), initial, 'a global pointer event must not animate unrelated cards')
  point(view.scope, 390, 30)
  settle()
  assert.notDeepEqual(eyeTransforms(view.container), initial)
  const widths = [...view.container.querySelectorAll('.eye-tracker-eye')].map(eye => Number(eye.getAttribute('width')))
  assert.notEqual(widths[0], widths[1], 'a sideways turn should foreshorten the farther eye')
  point(view.scope, 410, 30, 'pointerleave')
  settle()
  assert.deepEqual(eyeTransforms(view.container), initial)
})

test('separate shapes have unique clipping ids and keep body and clipping outlines aligned', () => {
  const view = render(<><Watcher shape="Cube" /><Watcher shape="Hexagon" /></>)
  const roots = [...view.container.querySelectorAll('[data-eye-tracker]')]
  const ids = roots.map(root => root.querySelector('clipPath')!.id)
  assert.equal(new Set(ids).size, 2)
  for (const root of roots) {
    const clip = root.querySelector('clipPath')!
    assert.equal(root.querySelector('[clip-path]')!.getAttribute('clip-path'), `url(#${clip.id})`)
    assert.equal(root.querySelector('.eye-tracker-body')!.getAttribute('d'), clip.querySelector('path')!.getAttribute('d'))
  }
  view.rerender(<><Watcher shape="Pill" /><Watcher shape="Hex flat" /></>)
  settle()
  for (const root of view.container.querySelectorAll('[data-eye-tracker]')) {
    assert.equal(root.querySelector('.eye-tracker-body')!.getAttribute('d'), root.querySelector('clipPath path')!.getAttribute('d'))
    assert.equal(root.innerHTML.includes('NaN'), false)
  }
  const settledPaths = [...view.container.querySelectorAll('.eye-tracker-body')].map(body => body.getAttribute('d'))
  for (const idle of [true, false]) {
    view.rerender(<><Watcher shape="Pill" idle={idle} /><Watcher shape="Hex flat" idle={idle} /></>)
    const currentRoots = [...view.container.querySelectorAll('[data-eye-tracker]')]
    assert.deepEqual(currentRoots.map(root => root.querySelector('.eye-tracker-body')!.getAttribute('d')), settledPaths,
      'remounting the face when idle changes must retain its current shape')
    assert.deepEqual(currentRoots.map(root => root.querySelector('clipPath path')!.getAttribute('d')), settledPaths)
  }
})

test('pokes replace the message, announce a complete line, and mode switches cancel speech work', () => {
  const view = render(<Watcher />)
  const button = view.getByRole('button')
  assert.equal(button.tagName, 'BUTTON')
  assert.ok(button.getAttribute('aria-label'))
  fireEvent.click(button)
  const live = view.container.querySelector('[role="status"], [aria-live="polite"]')!
  const first = live.textContent!
  assert.ok(first.trim().length > 3, 'assistive technology should receive the whole sentence immediately')
  advance(60)
  fireEvent.click(button)
  const second = live.textContent!
  assert.notEqual(second, first, 'consecutive pokes should select a different complete phrase')
  advance(1000)
  assert.equal(live.textContent, second, 'stale typing must not overwrite the replacement announcement')
  view.rerender(<Watcher idle />)
  assert.equal(view.queryByRole('button'), null)
  assert.equal(view.container.querySelector('.eye-tracker-say'), null)
  assert.ok(view.getByRole('img'))
  view.unmount()
  assert.equal(timers.size, 0)
  assert.equal(frames.size, 0)
})

test('reduced motion stays centered and live preferences stop animation and autonomous timers', () => {
  const view = render(<div data-eye-tracker-scope><Watcher reducedMotion /></div>)
  const scope = view.container.firstElementChild!
  const root = view.container.querySelector('[data-eye-tracker]')!
  rect(scope, 0, 0, 400, 300); rect(root, 150, 100, 100, 100)
  const initial = eyeTransforms(view.container)
  point(scope, 380, 60)
  assert.deepEqual(eyeTransforms(view.container), initial)
  assert.equal(frames.size, 0)
  assert.equal(timers.size, 0)
  view.rerender(<div data-eye-tracker-scope><Watcher /></div>)
  point(scope, 20, 270)
  tick()
  assert.ok(frames.size > 0)
  act(() => { reduced = true; for (const listener of mediaListeners) listener() })
  assert.equal(frames.size, 0)
  assert.equal(timers.size, 0)
  assert.deepEqual(eyeTransforms(view.container), initial)
})

test('idle mode ignores the pointer and uses a scheduled glance that settles back to center', () => {
  const view = render(<div data-eye-tracker-scope><Watcher idle /></div>)
  const scope = view.container.firstElementChild!
  const root = view.container.querySelector('[data-eye-tracker]')!
  rect(scope, 0, 0, 400, 300); rect(root, 150, 100, 100, 100)
  settle()
  const initial = eyeTransforms(view.container)
  point(scope, 380, 30)
  settle()
  assert.deepEqual(eyeTransforms(view.container), initial)
  assert.equal(view.queryByRole('button'), null)
  advance(5000)
  for (let index = 0; index < 12; index++) tick()
  assert.notDeepEqual(eyeTransforms(view.container), initial)
  advance(1000)
  settle()
  assert.deepEqual(eyeTransforms(view.container), initial)
})

test('hidden, offscreen, and paused trackers suspend work and resume only when active', () => {
  const view = setupScope()
  point(view.scope, 390, 25)
  tick()
  assert.ok(frames.size > 0)
  act(() => { hidden = true; document.dispatchEvent(new Event('visibilitychange')) })
  assert.equal(frames.size, 0)
  assert.equal(timers.size, 0)
  const observer = [...observers][0]
  act(() => observer.emit(false))
  act(() => { hidden = false; document.dispatchEvent(new Event('visibilitychange')) })
  assert.equal(frames.size, 0, 'visibility alone must not resume an offscreen tracker')
  assert.equal(timers.size, 0)
  act(() => observer.emit(true))
  assert.ok(frames.size > 0 || timers.size > 0)
  view.rerender(<div data-eye-tracker-scope><Watcher paused /></div>)
  assert.equal(frames.size, 0)
  assert.equal(timers.size, 0)
})

test('enabling reduced motion during a shape morph finishes at the new outline without reverting', () => {
  // JSDOM has no SVG hit testing. Supply circular native-API fixtures to exercise
  // the real morph loop and cancellation rather than its unsupported-API fallback.
  const svgPrototype = window.SVGSVGElement.prototype
  const pathPrototype = Object.getPrototypeOf(document.createElementNS('http://www.w3.org/2000/svg', 'path'))
  const pointDescriptor = Object.getOwnPropertyDescriptor(svgPrototype, 'createSVGPoint')
  const fillDescriptor = Object.getOwnPropertyDescriptor(pathPrototype, 'isPointInFill')
  Object.defineProperty(svgPrototype, 'createSVGPoint', { configurable: true, value: () => ({ x: 0, y: 0 }) })
  Object.defineProperty(pathPrototype, 'isPointInFill', { configurable: true, value(this: SVGPathElement, point: { x: number; y: number }) {
    const radius = this.getAttribute('d')?.startsWith('M50 7') ? 43 : 50
    return Math.hypot(point.x - 50, point.y - 50) <= radius
  } })
  try {
    const reference = render(<Watcher shape="Circle" reducedMotion />)
    const destination = reference.container.querySelector('.eye-tracker-body')!.getAttribute('d')
    reference.unmount()
    const view = render(<Watcher shape="Ball" />)
    const body = view.container.querySelector('.eye-tracker-body')!
    const initial = body.getAttribute('d')
    // Two prop updates can arrive before the first morph frame. The second
    // transition must start at the visible Ball, never the unseen Circle target.
    view.rerender(<Watcher shape="Circle" />)
    view.rerender(<Watcher shape="Ball" />)
    assert.equal(body.getAttribute('d'), initial)
    tick()
    const firstPoint = body.getAttribute('d')!.match(/^M(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/)!
    assert.ok(Math.abs(Number(firstPoint[2])) < 0.02, 'the first frame must retain the visible ball radius')
    assert.equal(body.getAttribute('d'), view.container.querySelector('clipPath path')!.getAttribute('d'))
    settle()
    assert.equal(body.getAttribute('d'), initial)
    view.rerender(<Watcher shape="Circle" />)
    tick()
    assert.ok(frames.size > 0)
    assert.notEqual(body.getAttribute('d'), initial)
    assert.notEqual(body.getAttribute('d'), destination, 'fixture must reach an intermediate animated outline')
    assert.equal(body.getAttribute('d'), view.container.querySelector('clipPath path')!.getAttribute('d'))
    view.rerender(<Watcher shape="Circle" reducedMotion />)
    assert.equal(frames.size, 0)
    assert.equal(timers.size, 0)
    assert.equal(body.getAttribute('d'), destination)
    view.rerender(<Watcher shape="Circle" reducedMotion eyes="Dots" />)
    assert.equal(body.getAttribute('d'), destination, 'later React renders must retain the completed target shape')
  } finally {
    if (pointDescriptor) Object.defineProperty(svgPrototype, 'createSVGPoint', pointDescriptor)
    else Reflect.deleteProperty(svgPrototype, 'createSVGPoint')
    if (fillDescriptor) Object.defineProperty(pathPrototype, 'isPointInFill', fillDescriptor)
    else Reflect.deleteProperty(pathPrototype, 'isPointInFill')
  }
})
