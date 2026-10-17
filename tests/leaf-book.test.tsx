import { afterEach, test } from "node:test"
import assert from "node:assert/strict"
import { createRef, StrictMode } from "react"
import { act, cleanup, fireEvent, render, waitFor, within } from "@testing-library/react"
import { Euler, Vector3 } from "three"
import { LeafBook } from "../components/ui/leaf-book"
import type { LeafBookHandle } from "../components/ui/leaf-book"
import { CurlingSheet, fitCoverBounds } from "../components/ui/leaf-book-engine.js"

afterEach(cleanup)

test("curled sheets keep their spine attached and preserve row length in both directions", () => {
  for (const [width, height] of [[3.016, 4], [4, 3]]) for (const direction of [1, -1]) {
    const columns = 32, rows = 12
    const sheet = new CurlingSheet(width, height, columns, rows)
    sheet.reset(direction)
    for (const progress of [.05, .25, .5, .75, .95, 1]) {
      sheet.step(1 / 60, { progress, twist: -.14 * direction, grabV: .78, target: 1 })
      const metrics = sheet.metrics()
      assert(metrics.finite)
      assert(metrics.spineError < 1e-6)
      assert(metrics.minimumZ >= .0369, "paper stays above the underlying spread")
      for (let row = 0; row <= rows; row++) for (let col = 0; col < columns; col++) {
        const a = (row * (columns + 1) + col) * 3, b = a + 3
        const length = Math.hypot(sheet.positions[b] - sheet.positions[a], sheet.positions[b + 1] - sheet.positions[a + 1], sheet.positions[b + 2] - sheet.positions[a + 2])
        assert(Math.abs(length - width / columns) < 1e-6, "curl does not stretch the paper horizontally")
      }
    }
    assert(sheet.endpointError(1) < 1e-6, "the settled sheet aligns with the opposite spread")
    sheet.reset(direction)
    assert(sheet.endpointError(0) < 1e-6, "a cancelled turn returns to its original spread")
    sheet.dispose()
  }
})

test("cover fitting keeps the rotating book in frame on narrow and wide hosts", () => {
  const rotation = new Euler(.23, .38, -.035)
  for (const aspect of [.4, .75, 1.4, 2]) for (const progress of [0, .2, .5, .8, 1]) {
    const fit = fitCoverBounds(progress, 3.016, 4, aspect, 27, 11.5, rotation)
    assert(fit.scale > 0 && Number.isFinite(fit.scale))
    const angle = -Math.PI * progress
    for (const x of [0, 3.076]) for (const y of [-2.07, 2.07]) for (const z of [.1275, .1925]) {
      const point = new Vector3(x * Math.cos(angle) + z * Math.sin(angle) - fit.centerX, y, -x * Math.sin(angle) + z * Math.cos(angle)).applyEuler(rotation).multiplyScalar(fit.scale)
      const halfHeight = Math.tan(27 * Math.PI / 360) * (11.5 - point.z)
      assert(Math.abs(point.x) <= halfHeight * aspect, "horizontal cover bounds")
      assert(Math.abs(point.y + .12) <= halfHeight, "vertical cover bounds")
    }
  }
})

// Image loading failure exercises the public reader's fallback without mocking Three.js internals.
class UnavailableImage {
  onload: (() => void) | null = null
  onerror: (() => void) | null = null
  crossOrigin = ""
  set src(value: string) { if (value) queueMicrotask(() => this.onerror?.()) }
}
Object.defineProperty(globalThis, "Image", { configurable: true, writable: true, value: UnavailableImage })
Object.defineProperty(globalThis, "IntersectionObserver", { configurable: true, writable: true, value: undefined })
const pages = [1, 2, 3].map(index => ({ src: `/page-${index}.webp`, alt: `Photograph ${index}` }))
async function ready(root: HTMLElement) { await waitFor(() => assert.equal(root.dataset.mode, "images")) }

test("fallback reads odd-length collections through both covers and scopes keyboard input", async () => {
  const view = render(<LeafBook title="Summer" cover="/cover.webp" backCover="/back.webp" pages={pages} controls={false} />)
  const root = view.getByRole("region", { name: "Summer" })
  await ready(root)
  fireEvent.keyDown(document.body, { key: "ArrowRight" })
  assert.equal(root.dataset.closed, "true")
  fireEvent.click(view.getByRole("button", { name: "Open book" }))
  assert.equal(root.dataset.closed, "false")
  assert.equal(root.querySelectorAll(".leaf-book-images img").length, 2)
  fireEvent.keyDown(root, { key: "ArrowRight" })
  assert.equal(root.dataset.spread, "2")
  assert.equal(root.querySelectorAll(".leaf-book-images img").length, 1)
  fireEvent.keyDown(root, { key: "ArrowRight" })
  assert.equal(root.dataset.side, "back")
  assert.equal(view.queryByRole("button", { name: "Next page" }), null)
  fireEvent.click(view.getByRole("button", { name: "Open last spread" }))
  assert.equal(root.dataset.spread, "2")
  assert.equal(root.dataset.closed, "false")
  fireEvent.keyDown(root, { key: "Home" })
  assert.equal(root.dataset.side, "front")
  assert.equal(root.dataset.closed, "true")
})

test("independent readers, imperative navigation and changing collections stay isolated", async () => {
  const ref = createRef<LeafBookHandle>()
  const view = render(<><LeafBook ref={ref} title="First" cover="/first.webp" pages={pages} /><LeafBook title="Second" cover="/second.webp" pages={pages} /></>)
  const first = view.getByRole("region", { name: "First" }), second = view.getByRole("region", { name: "Second" })
  await ready(first); await ready(second)
  act(() => ref.current!.goTo(999))
  assert.equal(first.dataset.spread, "2")
  assert.equal(second.dataset.closed, "true")
  act(() => ref.current!.close())
  assert.equal(first.dataset.closed, "true")
  view.rerender(<LeafBook ref={ref} title="First" cover="/replacement.webp" pages={pages.slice(0, 1)} />)
  await ready(view.getByRole("region", { name: "First" }))
  act(() => ref.current!.goTo(-1))
  assert.equal(view.getByRole("region").dataset.spread, "0")
  assert.equal(view.getAllByRole("img").length, 1)
})

test("controls can be hidden while the image pages still provide fallback navigation", async () => {
  const view = render(<LeafBook title="Collection" cover="/cover.webp" pages={pages} defaultOpen controls={false} />)
  await ready(view.getByRole("region"))
  assert.equal(view.container.querySelector("header,footer,dialog"), null)
  assert.equal(view.queryByRole("group", { name: "Book controls" }), null)
  assert.equal(view.getAllByRole("img").length, 2)
  fireEvent.click(view.getByRole("button", { name: "Next page" }))
  assert.equal(view.getByRole("region").dataset.spread, "2")
  // The blank half of an odd-length spread still turns to the back cover.
  fireEvent.click(view.getByRole("button", { name: "Next page" }))
  assert.equal(view.getByRole("region").dataset.side, "back")
  view.rerender(<LeafBook title="Empty" cover="/cover.webp" pages={[]} />)
  await ready(view.getByRole("region"))
  assert.equal((view.getByRole("button", { name: "Open book" }) as HTMLButtonElement).disabled, true)
})

test("bottom controls navigate both covers and disable unavailable actions", async () => {
  const view = render(<LeafBook cover="/cover.webp" pages={pages} />)
  const root = view.getByRole("region")
  await ready(root)
  const bar = within(view.getByRole("group", { name: "Book controls" }))
  const previous = bar.getByRole("button", { name: "Previous page" }) as HTMLButtonElement
  const next = bar.getByRole("button", { name: "Next page" }) as HTMLButtonElement
  const close = bar.getByRole("button", { name: "Close book" }) as HTMLButtonElement
  assert.ok(previous.disabled && close.disabled && !next.disabled)
  fireEvent.click(next)
  assert.ok(bar.getByText("1–2 / 3"))
  assert.ok(!previous.disabled && !close.disabled)
  fireEvent.click(next)
  assert.ok(bar.getByText("3 / 3"))
  fireEvent.click(next)
  assert.ok(bar.getByText("Back cover"))
  assert.ok(next.disabled && !previous.disabled)
  fireEvent.click(previous)
  assert.equal(root.dataset.closed, "false")
  fireEvent.click(close)
  assert.equal(root.dataset.closed, "true")
  assert.equal(root.dataset.side, "front")
  view.rerender(<LeafBook cover="/cover.webp" pages={[]} />)
  await ready(root)
  assert.ok(previous.disabled && next.disabled && close.disabled)
})

test("unmount cancels pending image work and a StrictMode remount can load again", async () => {
  let pending = 0
  class PendingImage extends UnavailableImage {
    set src(value: string) { if (value) pending++; else pending-- }
  }
  globalThis.Image = PendingImage as unknown as typeof Image
  const view = render(<StrictMode><LeafBook cover="/cover.webp" pages={pages} /></StrictMode>)
  await waitFor(() => assert(pending > 0))
  view.unmount()
  assert.equal(pending, 0)
  globalThis.Image = UnavailableImage as unknown as typeof Image
  const next = render(<StrictMode><LeafBook cover="/cover.webp" pages={pages} /></StrictMode>)
  await ready(next.getByRole("region"))
  assert.equal(next.getByRole("region").querySelectorAll("canvas").length, 0)
})
