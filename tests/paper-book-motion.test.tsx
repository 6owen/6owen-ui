import { afterEach, test } from "node:test"
import assert from "node:assert/strict"
import { cleanup, fireEvent, render, waitFor } from "@testing-library/react"
import { PaperBook } from "../components/ui/paper-book"

Object.defineProperty(globalThis, "SVGElement", { configurable: true, value: window.SVGElement })
Object.defineProperty(HTMLElement.prototype, "clientWidth", { configurable: true, get: () => 720 })
afterEach(cleanup)
const art = { cover: "/cover.png", insideCover: "/inside.png", paper: "/paper.png" }
const pages = [<p key="1">Contents</p>, <p key="2">First chapter</p>, <p key="3">Illustration</p>, <p key="4">Final chapter</p>]

test("opening can be interrupted without a pause, resize or duplicate close callback", async () => {
  const changes: boolean[] = []
  const view = render(<PaperBook {...art} pages={pages} onOpenChange={open => changes.push(open)} />)
  const root = view.container.querySelector<HTMLElement>(".paper-book")!
  const viewport = root.querySelector<HTMLElement>(".paper-book-viewport")!
  const initialHeight = viewport.style.height
  assert.equal(initialHeight, "480px")
  const cover = view.getByRole("button", { name: "Open Highlighted Projects" })
  fireEvent.click(cover)
  assert.equal(root.dataset.phase, "opening")
  assert.equal(viewport.style.height, initialHeight)
  fireEvent.keyDown(root, { key: "Escape" })
  assert.equal(root.dataset.phase, "closing")
  fireEvent.keyDown(root, { key: "Escape" })
  await waitFor(() => assert.equal(root.dataset.phase, "closed"), { timeout: 2000 })
  assert.equal(viewport.style.height, initialHeight)
  assert.deepEqual(changes, [true, false])
  await waitFor(() => assert.ok(document.activeElement === cover, "focus returns to the book cover"))
})

test("closing during a multi-page turn waits for sheets, then closes and restores focus", async () => {
  const changes: boolean[] = []
  const view = render(<PaperBook {...art} pages={pages} onOpenChange={open => changes.push(open)} />)
  const root = view.container.querySelector<HTMLElement>(".paper-book")!
  const cover = view.getByRole("button", { name: "Open Highlighted Projects" })
  fireEvent.click(cover)
  await waitFor(() => assert.equal(root.dataset.phase, "open"), { timeout: 2000 })
  fireEvent.keyDown(root, { key: "End" })
  await waitFor(() => assert.equal(root.dataset.spread, "2"))
  fireEvent.click(view.getByRole("button", { name: "Close Highlighted Projects" }))
  assert.equal(root.dataset.phase, "rewinding")
  assert.deepEqual(changes, [true])
  await waitFor(() => assert.equal(root.dataset.phase, "closing"), { timeout: 2000 })
  assert.equal(root.dataset.spread, "0")
  assert.deepEqual(changes, [true])
  await waitFor(() => assert.equal(root.dataset.phase, "closed"), { timeout: 2000 })
  assert.deepEqual(changes, [true, false])
  await waitFor(() => assert.ok(document.activeElement === cover, "focus returns to the book cover"))
  assert.equal(root.querySelector<HTMLElement>(".paper-book-viewport")!.style.height, "480px")
})
