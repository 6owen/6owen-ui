import { afterEach, beforeEach, test } from "node:test"
import assert from "node:assert/strict"
import { createRef, StrictMode } from "react"
import { renderToString } from "react-dom/server"
import { act, cleanup, fireEvent, render } from "@testing-library/react"
import { PixelCat, PIXEL_CAT_SKINS, type PixelCatControls, type PixelCatProps, type CatLiveState } from "../components/ui/pixel-cat"
import { loadSkinSource } from "../components/ui/pixel-cat/skins"
import { demoCode, demoDefaults } from "../components/preview/pixel-cat-demo-config"
import PixelCatPreview from "../components/preview/pixel-cat-preview"

let loops: Map<number, () => void>, nextId = 0, reduced = false, hidden = false
let mediaListeners: Set<() => void>
const nativeInterval = globalThis.setInterval, nativeClear = globalThis.clearInterval, nativeRandom = Math.random
let audios: FakeAudio[]
class FakeAudio extends EventTarget {
  volume = 1; paused = false; released = false
  constructor(public src: string) { super(); audios.push(this) }
  play() { return Promise.resolve() }
  pause() { this.paused = true }
  removeAttribute(name: string) { if (name === "src") this.src = "" }
  load() { this.released = true }
}
beforeEach(() => {
  loops = new Map(); mediaListeners = new Set(); nextId = 0; reduced = false; hidden = false; audios = []
  globalThis.setInterval = ((fn: () => void) => { const id = ++nextId; loops.set(id, fn); return id }) as unknown as typeof setInterval
  globalThis.clearInterval = ((id: number) => loops.delete(id)) as unknown as typeof clearInterval
  Object.defineProperty(document, "hidden", { configurable: true, get: () => hidden })
  Object.defineProperty(globalThis, "Audio", { configurable: true, value: FakeAudio })
  window.matchMedia = () => ({ get matches() { return reduced }, addEventListener: (_: string, fn: () => void) => mediaListeners.add(fn), removeEventListener: (_: string, fn: () => void) => mediaListeners.delete(fn) }) as unknown as MediaQueryList
  Math.random = () => .05
  window.localStorage.clear()
})
afterEach(() => {
  cleanup(); globalThis.setInterval = nativeInterval; globalThis.clearInterval = nativeClear; Math.random = nativeRandom
})
const defaults: PixelCatProps = { persistPosition: false, seasonal: false, freerunChance: 0, bubbleChance: 0, initialPos: { x: 120, y: 160 } }
const catElement = () => document.querySelector<HTMLElement>("[data-pixel-cat-cat]")!
const tick = (count = 1) => act(() => { for (let i = 0; i < count; i++) for (const fn of loops.values()) fn() })
const move = (x: number, y: number) => act(() => { document.dispatchEvent(new MouseEvent("mousemove", { clientX: x, clientY: y, bubbles: true })) })

test("all 24 embedded skins are 256 by 128 PNG sheets and unknown coats fall back", async () => {
  assert.equal(PIXEL_CAT_SKINS.length, 24)
  for (const skin of PIXEL_CAT_SKINS) {
    const source = await loadSkinSource(skin.id)
    assert.match(source, /^data:image\/png;base64,/)
    const bytes = Buffer.from(source.split(",")[1], "base64")
    assert.equal(bytes.subarray(1, 4).toString(), "PNG")
    assert.equal(bytes.readUInt32BE(16), 256); assert.equal(bytes.readUInt32BE(20), 128)
  }
  assert.equal(await loadSkinSource("missing" as never), await loadSkinSource("classic"))
})

test("StrictMode owns one cat and timer; hidden tabs, reduced motion and unmount release the layer", () => {
  const view = render(<StrictMode><PixelCat {...defaults} reducedMotion="rest" /></StrictMode>)
  assert.equal(document.querySelectorAll("[data-pixel-cat-cat]").length, 1); assert.equal(loops.size, 1)
  assert.equal(catElement().style.pointerEvents, "none")
  act(() => { hidden = true; document.dispatchEvent(new Event("visibilitychange")) }); assert.equal(loops.size, 0)
  act(() => { hidden = false; document.dispatchEvent(new Event("visibilitychange")) }); assert.equal(loops.size, 1)
  act(() => { reduced = true; for (const fn of [...mediaListeners]) fn() })
  assert.equal(loops.size, 0); assert.equal(catElement(), null); assert.ok(document.querySelector("[data-pixel-cat-rest]"))
  assert.equal(document.querySelector("[data-pixel-cat-rest]")!.parentElement, document.body)
  act(() => { reduced = false; for (const fn of [...mediaListeners]) fn() })
  assert.equal(loops.size, 1); assert.equal(document.querySelector("[data-pixel-cat-rest]"), null)
  view.unmount(); assert.equal(loops.size, 0); assert.equal(mediaListeners.size, 0)
  assert.equal(document.querySelector("[data-pixel-cat-cat],[data-pixel-cat-bubble]"), null)
})

test("pointer following, pause and live appearance updates preserve the same instance", async () => {
  const view = render(<PixelCat {...defaults} />)
  const original = catElement(), start = parseFloat(original.style.left)
  move(700, 160); tick(25)
  assert.ok(parseFloat(original.style.left) > start + 80)
  view.rerender(<PixelCat {...defaults} paused scale={2} skin="calico" />)
  await act(async () => { await loadSkinSource("calico") })
  assert.equal(catElement(), original); assert.match(original.style.transform, /scale\(2\)/)
  assert.ok(original.style.backgroundImage.includes((await loadSkinSource("calico")).slice(0, 100)))
  const pausedAt = original.style.left; move(900, 400); tick(20); assert.equal(original.style.left, pausedAt)
  view.rerender(<PixelCat {...defaults} followCursor={false} />); tick(10); assert.equal(original.style.left, pausedAt)
  view.rerender(<PixelCat {...defaults} />); tick(20); assert.notEqual(original.style.left, pausedAt)
})

test("touch calls the cat on empty space but leaves controls alone", () => {
  render(<><PixelCat {...defaults} /><button>Normal button</button></>)
  const original = catElement().style.left
  const touch = (target: EventTarget) => { const e = new MouseEvent("pointerdown", { clientX: 600, clientY: 160, bubbles: true }); Object.defineProperty(e, "pointerType", { value: "touch" }); act(() => { target.dispatchEvent(e) }) }
  touch(document.querySelector("button")!); tick(15); assert.equal(catElement().style.left, original)
  touch(document.body); tick(20); assert.notEqual(catElement().style.left, original)
})

test("imperative speech uses text, keyboard petting fires the event and sleep can be disabled live", () => {
  const controls = createRef<PixelCatControls>(); let pets = 0
  const live = { current: {} as CatLiveState }
  const props = { ...defaults, ref: controls, followCursor: false, idleThreshold: 100, pettable: true, liveStateRef: live, onPet: () => pets++ }
  const view = render(<PixelCat {...props} />)
  controls.current!.say("<img src=x onerror=alert(1)>", { duration: 2000 }); tick()
  const bubble = document.querySelector("[data-pixel-cat-bubble]")!
  assert.equal(bubble.querySelector("img"), null); assert.ok(bubble.textContent?.includes("<img"))
  fireEvent.keyDown(catElement(), { key: "Enter" }); assert.equal(pets, 1)
  tick(160); assert.equal(live.current.state, "sleeping")
  view.rerender(<PixelCat {...props} sleepEnabled={false} />); tick(); assert.notEqual(live.current.state, "sleeping")
})

test("strict avoidance zones block crossing a full-height barrier", () => {
  render(<PixelCat {...defaults} zones={[{ id: "barrier", type: "avoid", rect: { left: 260, top: 0, right: 350, bottom: 1000 } }]} />)
  move(650, 160)
  for (let i = 0; i < 100; i++) { tick(); assert.ok(parseFloat(catElement().style.left) + 16 < 260) }
})

test("unmount releases sounds created by the instance", () => {
  const view = render(<PixelCat {...defaults} meow />)
  move(700, 160); tick(25)
  assert.ok(audios.length > 0)
  view.unmount()
  assert.ok(audios.every(audio => audio.paused && audio.released && audio.src === ""))
})

test("large speech bubbles fit a narrow viewport", () => {
  const controls = createRef<PixelCatControls>()
  const width = window.innerWidth
  Object.defineProperty(window, "innerWidth", { configurable: true, value: 240 })
  try {
    render(<PixelCat {...defaults} ref={controls} scale={5} bubbleScale={2} followCursor={false} />)
    const bubble = document.querySelector<HTMLElement>("[data-pixel-cat-bubble]")!
    Object.defineProperty(bubble, "offsetWidth", { value: 150 })
    Object.defineProperty(bubble, "offsetHeight", { value: 50 })
    controls.current!.say("A long thought in a small window."); tick()
    const scale = Number(bubble.style.transform.match(/scale\(([^)]+)\)/)![1])
    const center = parseFloat(bubble.style.left)
    assert.ok(center - 150 * scale / 2 >= 5)
    assert.ok(center + 150 * scale / 2 <= 235)
  } finally { Object.defineProperty(window, "innerWidth", { configurable: true, value: width }) }
})

test("SSR is quiet and generated JSX safely preserves configured text and options", () => {
  assert.equal(renderToString(<PixelCat {...defaults} />), "")
  const code = demoCode({ ...demoDefaults, skin: "black", bubbleText: 'Hello "human"\n</script>', paused: true })
  assert.ok(code.includes('skin="black"')); assert.ok(code.includes('paused={true}'))
  assert.ok(code.includes(JSON.stringify(['Hello "human"', '</script>'])))
  assert.ok(!code.includes("assets/pixel-cat"))
})

test("detail preview follows the pointer outside its stage and removes the cat when hidden", () => {
  const getRect = HTMLElement.prototype.getBoundingClientRect
  let visible = true, offscreen = false
  HTMLElement.prototype.getBoundingClientRect = function () {
    if (this.classList.contains("pixel-cat-preview-stage")) return { x: 400, y: offscreen ? -500 : 100, left: 400, top: offscreen ? -500 : 100, width: visible ? 500 : 0, height: visible ? 260 : 0, right: 900, bottom: 360, toJSON() {} }
    return getRect.call(this)
  }
  try {
    const view = render(<PixelCatPreview />)
    assert.equal(view.container.querySelector("iframe"), null)
    assert.ok(view.getByRole("region", { name: "Customize Pixel Cat" }))
    assert.equal(catElement().parentElement, document.body)
    move(100, 230); tick(90)
    assert.ok(parseFloat(catElement().style.left) < 200, "cat leaves the preview to follow the page pointer")
    const original = catElement()
    fireEvent.click(view.getByRole("switch", { name: "Pause" }))
    const pausedAt = original.style.left
    move(800, 230); tick(20)
    assert.equal(original.style.left, pausedAt)
    assert.equal(catElement(), original, "Customize updates the existing cat")
    offscreen = true; fireEvent(window, new Event("resize"))
    assert.equal(catElement(), original, "scrolling away from the stage keeps the viewport cat")
    visible = false; fireEvent(window, new Event("resize"))
    assert.equal(catElement(), null, "switching to a hidden card releases its viewport layer")
    assert.equal(loops.size, 0)
    view.unmount()
  } finally { HTMLElement.prototype.getBoundingClientRect = getRect }
})

test("compact gallery preview creates one cat only while hovered", () => {
  const getRect = HTMLElement.prototype.getBoundingClientRect
  HTMLElement.prototype.getBoundingClientRect = () => ({ x: 0, y: 0, left: 0, top: 0, width: 300, height: 260, right: 300, bottom: 260, toJSON() {} })
  try {
    const view = render(<PixelCatPreview compact />)
    assert.equal(catElement(), null)
    const stage = view.container.querySelector(".pixel-cat-preview-stage")!
    fireEvent.pointerEnter(stage)
    assert.equal(document.querySelectorAll("[data-pixel-cat-cat]").length, 1)
    fireEvent.pointerLeave(stage)
    assert.equal(catElement(), null)
    assert.equal(loops.size, 0)
    view.unmount()
  } finally { HTMLElement.prototype.getBoundingClientRect = getRect }
})
