import { afterEach, beforeEach, test } from "node:test"
import assert from "node:assert/strict"
import { StrictMode } from "react"
import { act, cleanup, render } from "@testing-library/react"
import { CurlyCursor } from "../components/ui/curly-cursor"

let frames: Map<number, FrameRequestCallback>, observers: Observer[], mediaListeners: Set<() => void>
let reduced = false, hidden = false, nextId = 0, strokes = 0, clock = 0
let points: number[][] = []
class Observer {
  disconnected = false
  constructor(readonly callback: IntersectionObserverCallback) { observers.push(this) }
  observe() {}
  disconnect() { this.disconnected = true }
  emit(isIntersecting: boolean) { this.callback([{ isIntersecting } as IntersectionObserverEntry], this as unknown as IntersectionObserver) }
}
beforeEach(() => {
  frames = new Map(); observers = []; mediaListeners = new Set()
  reduced = false; hidden = false; nextId = 0; strokes = 0; points = []; clock = performance.now()
  globalThis.requestAnimationFrame = callback => { frames.set(++nextId, callback); return nextId }
  globalThis.cancelAnimationFrame = id => { frames.delete(id) }
  Object.defineProperty(globalThis, "IntersectionObserver", { configurable: true, value: Observer })
  Object.defineProperty(document, "hidden", { configurable: true, get: () => hidden })
  window.matchMedia = () => ({ get matches() { return reduced }, addEventListener: (_: string, fn: () => void) => mediaListeners.add(fn), removeEventListener: (_: string, fn: () => void) => mediaListeners.delete(fn) }) as unknown as MediaQueryList
  window.HTMLCanvasElement.prototype.getBoundingClientRect = () => ({ left: 100, top: 80, width: 400, height: 300 }) as DOMRect
  window.HTMLCanvasElement.prototype.getContext = (() => ({
    setTransform() {}, clearRect() {}, beginPath() {}, moveTo(x: number, y: number) { points.push([x, y]) },
    quadraticCurveTo() {}, lineTo() {}, stroke() { strokes++ },
  })) as unknown as typeof window.HTMLCanvasElement.prototype.getContext
})
afterEach(cleanup)
function advance() {
  const entry = frames.entries().next().value!
  assert.ok(entry, "animation should be scheduled")
  frames.delete(entry[0]); clock += 100; act(() => entry[1](clock))
}

test("container cursor tracks local coordinates and leaves outside pointers and clicks alone", () => {
  const view = render(<div><CurlyCursor scope="container" intro={false} /><button>Content</button></div>)
  advance(); assert.equal(strokes, 0)
  act(() => window.dispatchEvent(new MouseEvent("pointermove", { clientX: 900, clientY: 700 })))
  advance(); assert.equal(strokes, 0)
  const canvas = view.container.querySelector("canvas")!
  act(() => canvas.parentElement!.dispatchEvent(new MouseEvent("pointermove", { clientX: 220, clientY: 170, bubbles: true })))
  advance(); assert.ok(strokes > 0)
  assert.deepEqual(points.at(-1), [120, 90])
  assert.equal(canvas.getAttribute("aria-hidden"), "true")
  assert.equal(canvas.style.pointerEvents, "none")
  view.unmount(); assert.equal(frames.size, 0); assert.equal(mediaListeners.size, 0)
  assert.ok(observers.every(observer => observer.disconnected))
})

test("one animation loop survives StrictMode, pause changes, visibility and reduced motion", () => {
  const view = render(<StrictMode><CurlyCursor /></StrictMode>)
  assert.equal(frames.size, 1)
  act(() => observers.at(-1)!.emit(false)); assert.equal(frames.size, 0)
  act(() => observers.at(-1)!.emit(true)); assert.equal(frames.size, 1)
  act(() => { reduced = true; for (const fn of mediaListeners) fn() }); assert.equal(frames.size, 0)
  act(() => { reduced = false; for (const fn of mediaListeners) fn() }); assert.equal(frames.size, 1)
  act(() => { hidden = true; document.dispatchEvent(new Event("visibilitychange")) }); assert.equal(frames.size, 0)
  act(() => { hidden = false; document.dispatchEvent(new Event("visibilitychange")) }); assert.equal(frames.size, 1)
  view.rerender(<StrictMode><CurlyCursor paused /></StrictMode>); assert.equal(frames.size, 0)
  view.unmount(); assert.equal(frames.size, 0); assert.equal(mediaListeners.size, 0)
})
