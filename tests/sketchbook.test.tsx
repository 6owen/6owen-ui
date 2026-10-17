import { afterEach, beforeEach, test } from "node:test"
import assert from "node:assert/strict"
import { createRef, StrictMode } from "react"
import { act, cleanup, fireEvent, render } from "@testing-library/react"
import { Sketchbook } from "../components/ui/sketchbook"
import type { SketchbookHandle, SketchbookPage } from "../components/ui/sketchbook"

const pages: SketchbookPage[] = [
  { id: "first", image: "/first.jpg", title: "First story", description: "First description", href: "/first" },
  { id: "second", image: "/second.jpg", title: "Second story", href: "https://example.com/second", external: true },
  { id: "third", image: "/third.jpg", title: "Third story" },
]
let reduced = false
let coarse = false
let clock = 0
let sequence = 0
let frames = new Map<number, FrameRequestCallback>()
const listeners = new Set<() => void>()
const originalRAF = globalThis.requestAnimationFrame
const originalCancel = globalThis.cancelAnimationFrame
const originalNow = performance.now.bind(performance)

class TestPointerEvent extends MouseEvent {
  pointerId: number
  pointerType: string
  isPrimary: boolean
  constructor(type: string, init: PointerEventInit = {}) {
    super(type, init)
    this.pointerId = init.pointerId ?? 1
    this.pointerType = init.pointerType ?? "mouse"
    this.isPrimary = init.isPrimary ?? true
  }
}
Object.defineProperty(window, "PointerEvent", { configurable: true, value: TestPointerEvent })
Object.defineProperty(globalThis, "PointerEvent", { configurable: true, value: TestPointerEvent })
Object.defineProperty(globalThis, "Image", { configurable: true, value: window.Image })

beforeEach(() => {
  reduced = false; coarse = false; clock = 0; sequence = 0; frames = new Map(); listeners.clear()
  performance.now = () => clock
  globalThis.requestAnimationFrame = callback => { const id = ++sequence; frames.set(id, callback); return id }
  globalThis.cancelAnimationFrame = id => { frames.delete(id) }
  window.matchMedia = query => ({
    get matches() { return query.includes("prefers-reduced-motion") ? reduced : coarse }, media: query,
    addEventListener(_event: string, callback: () => void) { listeners.add(callback) },
    removeEventListener(_event: string, callback: () => void) { listeners.delete(callback) },
    addListener() {}, removeListener() {}, dispatchEvent: () => true,
  } as MediaQueryList)
})
afterEach(() => {
  cleanup()
  globalThis.requestAnimationFrame = originalRAF
  globalThis.cancelAnimationFrame = originalCancel
  performance.now = originalNow
})

function advance(count = 120) {
  act(() => {
    for (let i = 0; i < count; i++) {
      clock += 16
      const batch = [...frames.values()]
      frames.clear()
      batch.forEach(callback => callback(clock))
    }
  })
}

function geometry(root: HTMLElement) {
  const book = root.querySelector<HTMLElement>(".sketchbook-book")!
  book.getBoundingClientRect = () => ({ left: 0, top: 0, right: 600, bottom: 533, width: 600, height: 533, x: 0, y: 0, toJSON() {} })
  return root.querySelector<HTMLElement>(".sketchbook-stage")!
}

test("original two-sided page turn completes, loops and scopes keyboard navigation", () => {
  const changes: number[] = []
  const view = render(<StrictMode><Sketchbook pages={pages} intro={false} tilt={false} onIndexChange={index => changes.push(index)} /></StrictMode>)
  const root = view.getByRole("region", { name: "Sketchbook" })
  fireEvent.click(view.getByRole("button", { name: "Next page" }))
  assert.equal(root.dataset.turning, "true")
  assert.ok(root.querySelector(".sketchbook-curl.next .sketchbook-face.front"))
  assert.ok(root.querySelector(".sketchbook-curl.next .sketchbook-face.back"))
  assert.equal(root.querySelector(".sketchbook-turn-layers")?.hasAttribute("inert"), true)
  advance()
  assert.equal(root.dataset.index, "1")
  assert.equal(root.dataset.turning, "false")
  assert.equal(frames.size, 0)
  assert.ok(view.getAllByRole("link", { name: "https://example.com/second" }).every(link => link.getAttribute("target") === "_blank"))
  fireEvent.keyDown(document.body, { key: "ArrowRight" }); advance()
  assert.equal(root.dataset.index, "1")
  fireEvent.keyDown(root, { key: "End" }); advance()
  assert.equal(root.dataset.index, "2")
  fireEvent.keyDown(root, { key: "ArrowRight" }); advance()
  assert.equal(root.dataset.index, "0")
  fireEvent.keyDown(root, { key: "ArrowLeft" }); advance()
  assert.equal(root.dataset.index, "2")
  fireEvent.keyDown(root, { key: "Home" }); advance()
  assert.equal(root.dataset.index, "0")
  assert.deepEqual(changes, [1, 2, 0, 2, 0])
})

test("a short drag springs back, a long drag completes and cancellation restores the page", () => {
  const view = render(<Sketchbook pages={pages} intro={false} tilt={false} />)
  const root = view.getByRole("region")
  const stage = geometry(root)
  fireEvent.pointerDown(stage, { clientX: 550, clientY: 150 })
  clock += 1000
  fireEvent.pointerMove(stage, { clientX: 520, clientY: 150 })
  assert.match(root.querySelector<HTMLElement>(".sketchbook-3d")!.style.getPropertyValue("--sketchbook-turn"), /^14\./)
  fireEvent.pointerUp(stage, { clientX: 520, clientY: 150 }); advance()
  assert.equal(root.dataset.index, "0")
  assert.equal(root.dataset.turning, "false")
  fireEvent.pointerDown(stage, { clientX: 550, clientY: 150 })
  clock += 1000
  fireEvent.pointerMove(stage, { clientX: 300, clientY: 150 })
  fireEvent.pointerUp(stage, { clientX: 300, clientY: 150 }); advance()
  assert.equal(root.dataset.index, "1")
  fireEvent.pointerDown(stage, { clientX: 550, clientY: 150 })
  clock += 1000
  fireEvent.pointerMove(stage, { clientX: 200, clientY: 150 })
  fireEvent.pointerCancel(stage); advance()
  assert.equal(root.dataset.index, "1")
  assert.equal(frames.size, 0)
})

test("tap turns but page links and vertical touch gestures preserve native interaction", () => {
  const view = render(<Sketchbook pages={pages} intro={false} tilt={false} />)
  const root = view.getByRole("region")
  const stage = geometry(root)
  fireEvent.pointerDown(view.getAllByRole("link", { name: "/first" })[0], { clientX: 550, clientY: 150 })
  assert.equal(root.dataset.turning, "false")
  fireEvent.pointerDown(stage, { clientX: 550, clientY: 150, pointerType: "touch" })
  clock += 200
  fireEvent.pointerMove(stage, { clientX: 549, clientY: 240, pointerType: "touch" })
  fireEvent.pointerUp(stage, { clientX: 549, clientY: 240, pointerType: "touch" }); advance()
  assert.equal(root.dataset.index, "0")
  fireEvent.pointerDown(stage, { clientX: 550, clientY: 150 })
  fireEvent.pointerUp(stage, { clientX: 550, clientY: 150 }); advance()
  assert.equal(root.dataset.index, "1")
})

test("rapid navigation settles pending turns and independent instances do not interfere", () => {
  const first = createRef<SketchbookHandle>()
  const view = render(<><Sketchbook ref={first} pages={pages} intro={false} aria-label="First" /><Sketchbook pages={pages} intro={false} aria-label="Second" /></>)
  const root = view.getByRole("region", { name: "First" })
  act(() => { first.current!.next(); first.current!.next(); first.current!.next(); first.current!.previous() })
  advance()
  assert.equal(root.dataset.index, "2")
  assert.equal(view.getByRole("region", { name: "Second" }).dataset.index, "0")
  act(() => first.current!.goTo(Number.NaN)); advance()
  assert.equal(root.dataset.index, "0")
})

test("collection changes clamp and cancel motion; empty/single and non-looping bounds work", () => {
  const ref = createRef<SketchbookHandle>()
  const view = render(<Sketchbook ref={ref} pages={pages} intro={false} loop={false} defaultIndex={99} />)
  const root = view.getByRole("region")
  assert.equal(root.dataset.index, "2")
  assert.equal(view.getByRole("button", { name: "Next page" }).hasAttribute("disabled"), true)
  act(() => ref.current!.previous())
  view.rerender(<Sketchbook ref={ref} pages={pages.slice(0, 1)} intro={false} loop={false} />)
  advance()
  assert.equal(root.dataset.index, "0")
  assert.equal(root.dataset.turning, "false")
  assert.equal(view.getByRole("button", { name: "Previous page" }).hasAttribute("disabled"), true)
  view.rerender(<Sketchbook ref={ref} pages={[]} intro={false} />)
  act(() => { ref.current!.next(); ref.current!.goTo(3) }); advance()
  assert.equal(root.dataset.index, "0")
  assert.match(root.textContent!, /Page 0 of 0/)
})

test("reduced motion changes settle the sheet and stop tilt; unmount cleans frames and listeners", () => {
  const ref = createRef<SketchbookHandle>()
  const view = render(<Sketchbook ref={ref} pages={pages} intro={false} />)
  const root = view.getByRole("region")
  const stage = geometry(root)
  fireEvent.pointerMove(stage, { clientX: 550, clientY: 150 })
  advance(20)
  assert.notEqual(root.querySelector<HTMLElement>(".sketchbook-3d")!.style.getPropertyValue("--sketchbook-ry"), "0.00deg")
  act(() => ref.current!.next())
  act(() => { reduced = true; listeners.forEach(listener => listener()) })
  assert.equal(root.dataset.index, "1")
  assert.equal(root.dataset.turning, "false")
  assert.equal(root.querySelector<HTMLElement>(".sketchbook-3d")!.style.getPropertyValue("--sketchbook-ry"), "0.00deg")
  act(() => ref.current!.next())
  assert.equal(root.dataset.index, "2")
  view.unmount()
  assert.equal(frames.size, 0)
  assert.equal(listeners.size, 0)
})

test("opening sweep visits a full loop and returns to the selected spread", () => {
  const ref = createRef<SketchbookHandle>()
  const view = render(<Sketchbook ref={ref} pages={pages} defaultIndex={1} intro={false} />)
  const root = view.getByRole("region")
  act(() => ref.current!.replayIntro())
  assert.equal(root.dataset.intro, "true")
  advance()
  assert.equal(root.dataset.index, "1")
  assert.equal(root.dataset.intro, "false")
  assert.equal(root.dataset.turning, "false")
  assert.equal(frames.size, 0)
  coarse = true
  act(() => ref.current!.replayIntro())
  assert.equal(root.dataset.intro, "false")
})
