import { afterEach, beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { createRef, StrictMode } from 'react'
import { act, cleanup, render } from '@testing-library/react'
import NoiseDefault, { Noise } from '../components/ui/noise'

const originals = {
  getContext: Object.getOwnPropertyDescriptor(window.HTMLCanvasElement.prototype, 'getContext')!,
  intersectionObserver: Object.getOwnPropertyDescriptor(globalThis, 'IntersectionObserver'),
  visibilityState: Object.getOwnPropertyDescriptor(document, 'visibilityState'),
  requestAnimationFrame: window.requestAnimationFrame,
  cancelAnimationFrame: window.cancelAnimationFrame,
  matchMedia: window.matchMedia,
}
let frames: Map<number, FrameRequestCallback>
let observers: FakeObserver[]
let mediaListeners: Set<() => void>
let hidden: boolean
let reducedMotion: boolean
let draws: number[][]
let nextFrame: number

class FakeObserver {
  target: Element | null = null
  disconnected = false
  constructor(private callback: IntersectionObserverCallback) { observers.push(this) }
  observe(target: Element) { this.target = target }
  disconnect() { this.disconnected = true }
  emit(isIntersecting: boolean) {
    this.callback([{ target: this.target, isIntersecting } as IntersectionObserverEntry], this as unknown as IntersectionObserver)
  }
}

beforeEach(() => {
  frames = new Map()
  observers = []
  mediaListeners = new Set()
  hidden = false
  reducedMotion = false
  draws = []
  nextFrame = 1
  Object.defineProperty(window.HTMLCanvasElement.prototype, 'getContext', {
    configurable: true,
    value: () => ({
      createImageData: (width: number, height: number) => ({ width, height, data: new Uint8ClampedArray(16) }),
      putImageData: (image: ImageData) => draws.push([...image.data]),
    }),
  })
  Object.defineProperty(globalThis, 'IntersectionObserver', { configurable: true, value: FakeObserver })
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => hidden ? 'hidden' : 'visible' })
  window.requestAnimationFrame = callback => { const id = nextFrame++; frames.set(id, callback); return id }
  window.cancelAnimationFrame = id => { frames.delete(id) }
  window.matchMedia = () => ({
    get matches() { return reducedMotion },
    addEventListener: (_: string, listener: () => void) => mediaListeners.add(listener),
    removeEventListener: (_: string, listener: () => void) => mediaListeners.delete(listener),
  }) as unknown as MediaQueryList
})

afterEach(() => {
  cleanup()
  Object.defineProperty(window.HTMLCanvasElement.prototype, 'getContext', originals.getContext)
  if (originals.intersectionObserver) Object.defineProperty(globalThis, 'IntersectionObserver', originals.intersectionObserver)
  else Reflect.deleteProperty(globalThis, 'IntersectionObserver')
  if (originals.visibilityState) Object.defineProperty(document, 'visibilityState', originals.visibilityState)
  else Reflect.deleteProperty(document, 'visibilityState')
  window.requestAnimationFrame = originals.requestAnimationFrame
  window.cancelAnimationFrame = originals.cancelAnimationFrame
  window.matchMedia = originals.matchMedia
})

function advanceFrame() {
  const entry = frames.entries().next().value
  assert.ok(entry, 'an animation frame should be pending')
  frames.delete(entry[0])
  act(() => entry[1](0))
}

test('Noise retains source default sampling and grayscale alpha while supporting a static overlay and ref', () => {
  assert.equal(NoiseDefault, Noise)
  const ref = createRef<HTMLCanvasElement>()
  const view = render(<Noise paused ref={ref} className="custom-noise" />)
  const canvas = view.container.querySelector('canvas')!
  assert.equal(ref.current, canvas)
  assert.equal(canvas.width, 1024)
  assert.equal(canvas.height, 1024)
  assert.equal(canvas.getAttribute('aria-hidden'), 'true')
  assert.equal(canvas.style.pointerEvents, 'none')
  assert.equal(canvas.tabIndex, -1)
  assert.ok(canvas.classList.contains('noise-canvas'))
  assert.ok(canvas.classList.contains('custom-noise'))
  assert.equal(draws.length, 1)
  for (let i = 0; i < draws[0].length; i += 4) {
    assert.equal(draws[0][i], draws[0][i + 1])
    assert.equal(draws[0][i], draws[0][i + 2])
    assert.equal(draws[0][i + 3], 15)
  }
  act(() => observers[0].emit(true))
  assert.equal(frames.size, 0)
})

test('Noise schedules one loop, honors refresh cadence and cancels it while offscreen or hidden', () => {
  const view = render(<Noise />)
  assert.equal(frames.size, 0)
  act(() => observers[0].emit(true))
  assert.equal(frames.size, 1)
  advanceFrame()
  assert.equal(draws.length, 1)
  advanceFrame()
  assert.equal(draws.length, 2)
  act(() => observers[0].emit(false))
  assert.equal(frames.size, 0)
  act(() => observers[0].emit(true))
  assert.equal(frames.size, 1)
  act(() => { hidden = true; document.dispatchEvent(new Event('visibilitychange')) })
  assert.equal(frames.size, 0)
  act(() => { hidden = false; document.dispatchEvent(new Event('visibilitychange')) })
  assert.equal(frames.size, 1)
  view.unmount()
  assert.equal(frames.size, 0)
  assert.ok(observers.every(observer => observer.disconnected))
  assert.equal(mediaListeners.size, 0)
  act(() => { document.dispatchEvent(new Event('visibilitychange')); observers[0].emit(true) })
  assert.equal(frames.size, 0)
})

test('reduced motion and explicit pause retain a frame without leaking loops across StrictMode updates', () => {
  reducedMotion = true
  const view = render(<StrictMode><Noise /></StrictMode>)
  act(() => observers.at(-1)!.emit(true))
  assert.equal(frames.size, 0)
  assert.equal(observers.filter(observer => !observer.disconnected).length, 1)
  act(() => { reducedMotion = false; for (const notify of mediaListeners) notify() })
  assert.equal(frames.size, 1)
  act(() => { reducedMotion = true; for (const notify of mediaListeners) notify() })
  assert.equal(frames.size, 0)
  view.rerender(<StrictMode><Noise respectReducedMotion={false} /></StrictMode>)
  act(() => observers.at(-1)!.emit(true))
  assert.equal(frames.size, 1)
  view.rerender(<StrictMode><Noise respectReducedMotion={false} paused /></StrictMode>)
  act(() => observers.at(-1)!.emit(true))
  assert.equal(frames.size, 0)
  assert.equal(observers.filter(observer => !observer.disconnected).length, 1)
  view.unmount()
  assert.equal(mediaListeners.size, 0)
})

test('density and magnification affect samples; invalid inputs and zero alpha stay safe', () => {
  const view = render(<Noise paused patternSize={125} patternScaleX={2} patternScaleY={4} patternAlpha={400} />)
  const canvas = view.container.querySelector('canvas')!
  assert.equal(canvas.width, 256)
  assert.equal(canvas.height, 128)
  assert.equal(draws.at(-1)![3], 255)
  view.rerender(<Noise patternSize={Infinity} patternScaleX={0} patternScaleY={-1} patternRefreshInterval={0} patternAlpha={0} />)
  assert.equal(canvas.width, 1024)
  assert.equal(canvas.height, 1024)
  act(() => observers.at(-1)!.emit(true))
  assert.equal(frames.size, 0)
  assert.equal(draws.at(-1)![3], 0)
})
