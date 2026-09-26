import { afterEach, beforeEach, test } from "node:test"
import assert from "node:assert/strict"
import { StrictMode } from "react"
import { act, cleanup, render } from "@testing-library/react"
import { gsap } from "gsap"
import { MouseTail } from "../components/ui/mouse-tail"
import { MouseTailGSAP } from "../components/ui/mouse-tail-gsap"

let frames: Map<number, FrameRequestCallback>, mediaListeners: Set<() => void>, observers: Observer[]
let reduced = false, hidden = false, nextId = 0, clock = 100
class Observer {
  disconnected = false
  constructor(readonly callback: IntersectionObserverCallback) { observers.push(this) }
  observe() {}
  disconnect() { this.disconnected = true }
  emit(isIntersecting: boolean) { this.callback([{ isIntersecting } as IntersectionObserverEntry], this as unknown as IntersectionObserver) }
}
beforeEach(() => {
  frames = new Map(); mediaListeners = new Set(); observers = []
  reduced = false; hidden = false; nextId = 0; clock = 100
  gsap.ticker.sleep()
  globalThis.requestAnimationFrame = fn => { frames.set(++nextId, fn); return nextId }
  globalThis.cancelAnimationFrame = id => { frames.delete(id) }
  Object.defineProperty(globalThis, "IntersectionObserver", { configurable: true, value: Observer })
  Object.defineProperty(document, "hidden", { configurable: true, get: () => hidden })
  window.matchMedia = () => ({ get matches() { return reduced }, addEventListener: (_: string, fn: () => void) => mediaListeners.add(fn), removeEventListener: (_: string, fn: () => void) => mediaListeners.delete(fn) }) as unknown as MediaQueryList
  window.HTMLElement.prototype.getBoundingClientRect = () => ({ left: 100, top: 80, width: 600, height: 400 }) as DOMRect
})
afterEach(() => { cleanup(); gsap.ticker.sleep() })
function pointer(target: EventTarget, x: number, y: number, pointerType = "mouse") {
  act(() => {
    const event = new MouseEvent("pointermove", { clientX: x, clientY: y, bubbles: true })
    Object.defineProperty(event, "pointerType", { value: pointerType })
    target.dispatchEvent(event)
  })
  gsap.ticker.sleep()
}
function advance() {
  const queued = [...frames.entries()]; frames.clear(); clock += 40
  act(() => queued.forEach(([, fn]) => fn(clock)))
}

for (const [name, Component] of [["GSAP", MouseTailGSAP]] as const) {
  test(`${name}: container coordinates, independent instances and click-through layers`, () => {
    let clicks = 0
    const view = render(<><section><Component scope="container" /><button onClick={() => clicks++}>Content</button></section><section><Component scope="container" /></section></>)
    const [first, second] = view.container.querySelectorAll<HTMLElement>(".mouse-tail")
    const ring = first.querySelector<HTMLElement>(".mouse-tail__ring")!
    const otherRing = second.querySelector<HTMLElement>(".mouse-tail__ring")!
    pointer(window, 200, 180)
    assert.notEqual(ring.style.visibility, "visible")
    pointer(first.parentElement!, 220, 170)
    assert.equal(ring.style.transform, "translate(120px, 90px) translate(-50%, -50%)")
    assert.equal(ring.style.visibility, "visible")
    assert.notEqual(otherRing.style.visibility, "visible")
    assert.equal(first.getAttribute("aria-hidden"), "true")
    assert.equal(first.style.pointerEvents, "none")
    act(() => view.getByRole("button").click()); assert.equal(clicks, 1)
    act(() => first.parentElement!.dispatchEvent(new Event("pointerleave")))
    assert.equal(ring.style.visibility, "hidden")
    pointer(first.parentElement!, 220, 170, "touch"); assert.equal(ring.style.visibility, "hidden")
    view.unmount()
    assert.equal(frames.size, 0); assert.equal(mediaListeners.size, 0)
    assert.ok(observers.every(observer => observer.disconnected))
    assert.equal(gsap.globalTimeline.getChildren().length, 0)
  })

  test(`${name}: StrictMode, pause, reduced motion, visibility and offscreen cleanup`, () => {
    const view = render(<StrictMode><Component /></StrictMode>)
    const layer = view.container.querySelector<HTMLElement>(".mouse-tail")!
    const ring = layer.querySelector<HTMLElement>(".mouse-tail__ring")!
    assert.equal(mediaListeners.size, 1)
    pointer(window, 300, 250); assert.equal(ring.style.visibility, "visible")
    act(() => { reduced = true; mediaListeners.forEach(fn => fn()) })
    pointer(window, 320, 250); assert.equal(ring.style.visibility, "hidden")
    act(() => { reduced = false; mediaListeners.forEach(fn => fn()) })
    pointer(window, 340, 250); assert.equal(ring.style.visibility, "visible")
    act(() => { hidden = true; document.dispatchEvent(new Event("visibilitychange")) })
    pointer(window, 350, 250); assert.equal(ring.style.visibility, "hidden")
    act(() => { hidden = false; document.dispatchEvent(new Event("visibilitychange")) })
    pointer(window, 340, 250); assert.equal(ring.style.visibility, "visible")
    act(() => observers.at(-1)!.emit(false))
    pointer(window, 350, 250); assert.equal(ring.style.visibility, "hidden")
    act(() => observers.at(-1)!.emit(true))
    pointer(window, 350, 250); assert.equal(ring.style.visibility, "visible")
    view.rerender(<StrictMode><Component paused /></StrictMode>)
    pointer(window, 360, 250); assert.equal(ring.style.visibility, "hidden")
    assert.equal(frames.size, 0); assert.equal(gsap.globalTimeline.getChildren().length, 0)
    view.unmount(); assert.equal(mediaListeners.size, 0)
  })
}

test("GSAP follows the pointer with a soft segment chain and fades/pauses after idle", async () => {
  const view = render(<MouseTailGSAP />)
  pointer(window, 200, 180)
  pointer(window, 400, 240)
  act(() => { gsap.globalTimeline.time(gsap.globalTimeline.time() + 0.04) })
  const line = view.container.querySelector("line")!
  const x = Number(line.getAttribute("x1"))
  assert.ok(x > 100 && x < 300, `expected a following position, got ${x}`)
  assert.equal(line.getAttribute("x2"), "300")
  assert.equal(line.style.strokeOpacity, "0.01")
  await new Promise(resolve => setTimeout(resolve, 240))
  assert.equal(line.style.strokeOpacity, "0")
  assert.equal(gsap.globalTimeline.getChildren().filter(animation => animation.isActive()).length, 0)
  view.unmount()
  assert.equal(gsap.globalTimeline.getChildren().length, 0)
})

test("Vue port draws an immediate, fine currentColor stroke with local coordinates and no ring", () => {
  const view = render(<><section><MouseTail scope="container" /></section><section><MouseTail scope="container" /></section></>)
  const [first, second] = view.container.querySelectorAll<HTMLElement>(".mouse-tail")
  const path = first.querySelector("path")!, other = second.querySelector("path")!
  pointer(window, 220, 170); assert.ok(!path.getAttribute("d"))
  pointer(first.parentElement!, 220, 170)
  assert.match(path.getAttribute("d")!, /^M.+Q.+Z$/)
  assert.doesNotMatch(path.getAttribute("d")!, /NaN|undefined/)
  const start = path.getAttribute("d")!.match(/^M\s+([-\d.]+)\s+([-\d.]+)/)!
  assert.ok(Math.abs(Number(start[1]) - 120) < 18, "uses local x and an 18px stroke")
  assert.ok(Math.abs(Number(start[2]) - 90) < 18, "uses local y and an 18px stroke")
  assert.equal(path.getAttribute("opacity"), "0.1")
  assert.equal(path.getAttribute("fill"), "currentColor")
  assert.equal(path.getAttribute("stroke"), "currentColor")
  assert.equal(first.querySelector(".mouse-tail__ring"), null)
  assert.equal(first.getAttribute("aria-hidden"), "true")
  assert.equal(first.style.pointerEvents, "none")
  assert.ok(!other.getAttribute("d"))
  act(() => first.parentElement!.dispatchEvent(new Event("pointerleave")))
  assert.equal(path.getAttribute("d"), "")
  pointer(first.parentElement!, 220, 170, "touch"); assert.equal(path.getAttribute("d"), "")
  view.unmount(); assert.equal(frames.size, 0); assert.equal(mediaListeners.size, 0)
})

test("Vue port decays to the original final point, and stops on pause, reduced motion or invisibility", () => {
  const view = render(<StrictMode><MouseTail /></StrictMode>)
  const path = view.container.querySelector("path")!
  assert.equal(mediaListeners.size, 1)
  for (let i = 0; i < 10; i++) pointer(window, 200 + i * 15, 180 + i * 8)
  const fullStroke = path.getAttribute("d")!
  for (let i = 0; i < 100 && frames.size; i++) advance()
  assert.equal(frames.size, 0)
  assert.ok(path.getAttribute("d")); assert.notEqual(path.getAttribute("d"), fullStroke)
  act(() => { reduced = true; mediaListeners.forEach(fn => fn()) })
  pointer(window, 300, 250); assert.equal(path.getAttribute("d"), "")
  act(() => { reduced = false; mediaListeners.forEach(fn => fn()) })
  pointer(window, 300, 250); assert.ok(path.getAttribute("d"))
  act(() => { hidden = true; document.dispatchEvent(new Event("visibilitychange")) })
  pointer(window, 300, 250); assert.equal(path.getAttribute("d"), "")
  act(() => { hidden = false; document.dispatchEvent(new Event("visibilitychange")) })
  pointer(window, 300, 250); assert.ok(path.getAttribute("d"))
  act(() => observers.at(-1)!.emit(false))
  pointer(window, 300, 250); assert.equal(path.getAttribute("d"), "")
  act(() => observers.at(-1)!.emit(true))
  pointer(window, 300, 250); assert.ok(path.getAttribute("d"))
  view.rerender(<StrictMode><MouseTail paused /></StrictMode>)
  pointer(window, 300, 250); assert.equal(path.getAttribute("d"), ""); assert.equal(frames.size, 0)
  view.unmount(); assert.equal(mediaListeners.size, 0)
  assert.ok(observers.every(observer => observer.disconnected))
})

function space(target: EventTarget = document, repeat = false) {
  const event = new KeyboardEvent("keydown", { key: " ", bubbles: true, composed: true, cancelable: true, repeat })
  act(() => { target.dispatchEvent(event) })
  return event
}

test("Space toggles only the active surface, preserves editable controls and is removed on unmount", () => {
  const view = render(<StrictMode><section><MouseTail scope="container" /><input aria-label="Note" /><button>Action</button><div contentEditable data-testid="editor" /></section><section><MouseTail scope="container" /></section></StrictMode>)
  const [first, second] = view.container.querySelectorAll<HTMLElement>(".mouse-tail")
  const svg = first.querySelector("svg")!, other = second.querySelector("svg")!
  assert.equal(space().defaultPrevented, false)
  pointer(first.parentElement!, 220, 170)
  assert.equal(space(view.getByLabelText("Note")).defaultPrevented, false)
  assert.equal(space(view.getByRole("button")).defaultPrevented, false)
  assert.equal(space(view.getByTestId("editor")).defaultPrevented, false)
  assert.equal(svg.style.display, "")
  assert.equal(space().defaultPrevented, true); assert.equal(svg.style.display, "none")
  assert.equal(other.style.display, "")
  space(document, true); assert.equal(svg.style.display, "none")
  space(); assert.equal(svg.style.display, "")
  view.unmount(); assert.equal(space().defaultPrevented, false)
})

test("Space can be disabled for applications that own the shortcut", () => {
  const view = render(<MouseTail toggleOnSpace={false} />)
  pointer(window, 220, 170)
  assert.equal(space().defaultPrevented, false)
  assert.equal(view.container.querySelector("svg")!.style.display, "")
})
