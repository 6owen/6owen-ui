import { afterEach, test } from "node:test"
import assert from "node:assert/strict"
import { StrictMode } from "react"
import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react"
import { PaperBook, PaperBookContents } from "../components/ui/paper-book"

Object.defineProperty(globalThis, "SVGElement", { configurable: true, value: window.SVGElement })
let hostWidth = 960
Object.defineProperty(HTMLElement.prototype, "clientWidth", { configurable: true, get: () => hostWidth })
window.matchMedia = query => ({ matches: query.includes("prefers-reduced-motion"), media: query,
  addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => true })
afterEach(cleanup)

const art = { cover: "/cover.png", insideCover: "/inside.png", paper: "/paper.png" }
const pages = [
  <PaperBookContents key="toc" entries={[{ title: "Final chapter", page: 4 }]} />,
  <p key="2">First chapter</p>, <p key="3">Illustration</p>, <p key="4">Final chapter body</p>,
]
const settle = async () => { await act(async () => { await new Promise(resolve => setTimeout(resolve, 40)) }) }

test("open, directory jump, bounds, keyboard, rewind and restored cover focus", async () => {
  const changes: boolean[] = []
  const view = render(<StrictMode><PaperBook {...art} pages={pages} onOpenChange={open => changes.push(open)} /></StrictMode>)
  const root = view.container.querySelector<HTMLElement>(".paper-book")!
  const cover = view.getByRole("button", { name: "Open Highlighted Projects" })
  fireEvent.click(cover)
  await settle()
  assert.equal(root.dataset.open, "true")
  assert.equal(document.activeElement, view.getByRole("button", { name: "Close Highlighted Projects" }))
  await waitFor(() => assert.ok(view.getByRole("button", { name: /Final chapter\s*4/ })))
  const directory = view.getByRole("button", { name: /Final chapter\s*4/ })
  directory.focus(); fireEvent.click(directory)
  await waitFor(() => assert.equal(root.dataset.spread, "2"))
  assert.equal(document.activeElement, view.getByRole("button", { name: "Close Highlighted Projects" }))
  assert.equal(view.getByRole("button", { name: "Next spread" }).hasAttribute("disabled"), true)
  fireEvent.keyDown(root, { key: "ArrowRight" }); await settle()
  assert.equal(root.dataset.spread, "2")
  fireEvent.keyDown(root, { key: "Home" }); await waitFor(() => assert.equal(root.dataset.spread, "0"))
  fireEvent.keyDown(root, { key: "End" }); await waitFor(() => assert.equal(root.dataset.spread, "2"))
  fireEvent.keyDown(root, { key: "Escape" }); await waitFor(() => assert.equal(root.dataset.open, "false"))
  assert.equal(root.dataset.spread, "0")
  assert.equal(document.activeElement, cover)
  assert.deepEqual(changes, [true, false])
})

test("shrinking pages clamps the spread and unmount disconnects the layout observer", async () => {
  let disconnected = false
  const Observer = globalThis.ResizeObserver
  globalThis.ResizeObserver = class { observe() {} unobserve() {} disconnect() { disconnected = true } }
  try {
    const view = render(<PaperBook {...art} pages={pages} defaultOpen />)
    const root = view.container.querySelector<HTMLElement>(".paper-book")!
    fireEvent.keyDown(root, { key: "End" }); await waitFor(() => assert.equal(root.dataset.spread, "2"))
    view.rerender(<PaperBook {...art} pages={[]} defaultOpen />)
    await settle()
    assert.equal(root.dataset.spread, "0")
    assert.equal(view.getByRole("button", { name: "Next spread" }).hasAttribute("disabled"), true)
    fireEvent.keyDown(root, { key: "Escape" })
    view.unmount()
    await settle()
    assert.ok(disconnected)
  } finally { globalThis.ResizeObserver = Observer }
})

test("narrow hosts show readable stacked pages instead of a miniature spread", async () => {
  hostWidth = 360
  try {
    const view = render(<PaperBook {...art} pages={pages} defaultOpen />)
    await settle()
    const root = view.container.querySelector<HTMLElement>(".paper-book")!
    assert.equal(root.dataset.mobileReader, "true")
    assert.equal(root.querySelector<HTMLElement>(".paper-book-viewport")!.hidden, true)
    assert.equal(root.querySelectorAll(".paper-book-mobile-page").length, 4)
    assert.ok(view.getByRole("region", { name: "Page 4" }))
    fireEvent.click(view.getByRole("button", { name: /Final chapter\s*4/ }))
    await waitFor(() => assert.equal(root.dataset.spread, "2"))
    fireEvent.keyDown(root, { key: "Escape" })
    await waitFor(() => assert.equal(root.dataset.open, "false"))
  } finally { hostWidth = 960 }
})
