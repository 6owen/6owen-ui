import { test, afterEach } from "node:test"
import assert from "node:assert/strict"
import { useRef } from "react"
import { act, cleanup, fireEvent, render } from "@testing-library/react"
import { ScrollHideHeader } from "../components/ui/scroll-hide-header"
import { ScrollFadeHeader } from "../components/ui/scroll-fade-header"

const originalResizeObserver = globalThis.ResizeObserver
const originalCSS = globalThis.CSS
afterEach(() => {
  cleanup()
  globalThis.ResizeObserver = originalResizeObserver
  globalThis.CSS = originalCSS
})

async function tick() { await act(async () => { await new Promise(resolve => setTimeout(resolve, 60)) }) }
function measure(element: HTMLElement, height: number, content: number) {
  Object.defineProperties(element, { clientHeight: { configurable: true, value: height }, scrollHeight: { configurable: true, value: content } })
}
async function scroll(element: HTMLElement, top: number) {
  element.scrollTop = top
  fireEvent.scroll(element)
  await tick()
}

function HidePage({ disabled = false }: { disabled?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  return <div data-testid="page" ref={ref}>
    <ScrollHideHeader containerRef={ref} position="sticky" disabled={disabled}>
      <a href="#content">Navigation</a>
    </ScrollHideHeader>
    <main id="content">Content</main>
  </div>
}

test("header tracks its own container: top threshold, down hide, up reveal", async () => {
  const view = render(<HidePage />)
  const page = view.getByTestId("page")
  const header = view.container.querySelector("header")!
  measure(page, 400, 1800)
  await tick()
  await scroll(page, 120)
  assert.equal(header.dataset.hidden, "false")
  await scroll(page, 350)
  assert.equal(header.dataset.hidden, "true")
  await scroll(page, 340)
  assert.equal(header.dataset.hidden, "false")
  await scroll(page, 0)
  assert.equal(header.dataset.hidden, "false")
})

test("keyboard focus reveals hidden navigation and disabled keeps it visible", async () => {
  const view = render(<HidePage />)
  const page = view.getByTestId("page")
  const header = view.container.querySelector("header")!
  measure(page, 400, 1800)
  await tick()
  await scroll(page, 400)
  assert.equal(header.dataset.hidden, "true")
  act(() => view.getByRole("link").focus())
  assert.equal(header.dataset.hidden, "false")
  await scroll(page, 500)
  assert.equal(header.dataset.hidden, "false")
  act(() => view.getByRole("link").blur())
  assert.equal(header.dataset.hidden, "false")
  await scroll(page, 600)
  assert.equal(header.dataset.hidden, "true")
  view.rerender(<HidePage disabled />)
  assert.equal(header.dataset.hidden, "false")
  await scroll(page, 700)
  assert.equal(header.dataset.hidden, "false")
})

function fallbackObserver() {
  const observers: { callback: ResizeObserverCallback; disconnected: boolean; targets: Element[] }[] = []
  globalThis.CSS = { supports: () => false } as unknown as typeof CSS
  globalThis.ResizeObserver = class {
    record: typeof observers[number]
    constructor(callback: ResizeObserverCallback) { this.record = { callback, disconnected: false, targets: [] }; observers.push(this.record) }
    observe(element: Element) { this.record.targets.push(element) }
    unobserve() {}
    disconnect() { this.record.disconnected = true }
  } as unknown as typeof ResizeObserver
  return observers
}

test("fade shell has header/main/footer and fallback follows real overflow", () => {
  const observers = fallbackObserver()
  const view = render(<ScrollFadeHeader header="Navigation" footer="Footer"><p>Content</p></ScrollFadeHeader>)
  const main = view.getByRole("main")
  assert.equal(view.container.querySelector("header")?.textContent, "Navigation")
  assert.equal(view.container.querySelector("footer")?.textContent, "Footer")
  assert.equal(main.style.getPropertyValue("--scroll-fade-t"), "0px")
  assert.equal(main.style.getPropertyValue("--scroll-fade-b"), "0px", "no overflow must never fade")
  measure(main, 400, 1200)
  act(() => observers[0].callback([], {} as ResizeObserver))
  assert.equal(main.style.getPropertyValue("--scroll-fade-t"), "0px")
  assert.equal(main.style.getPropertyValue("--scroll-fade-b"), "40px")
  main.scrollTop = 300; fireEvent.scroll(main)
  assert.equal(main.style.getPropertyValue("--scroll-fade-t"), "40px")
  assert.equal(main.style.getPropertyValue("--scroll-fade-b"), "40px")
  main.scrollTop = 800; fireEvent.scroll(main)
  assert.equal(main.style.getPropertyValue("--scroll-fade-b"), "0px")
  measure(main, 400, 200)
  act(() => observers[0].callback([], {} as ResizeObserver))
  assert.equal(main.style.getPropertyValue("--scroll-fade-t"), "0px")
  assert.equal(main.style.getPropertyValue("--scroll-fade-b"), "0px")
  assert.equal(observers[0].targets.length, 2, "observe viewport and changing content")
  view.unmount()
  assert.equal(observers[0].disconnected, true)
  main.scrollTop = 200; fireEvent.scroll(main)
  assert.equal(main.style.getPropertyValue("--scroll-fade-t"), "0px", "unmount removes the scroll listener")
})

test("fade can be disabled and omitted footer leaves no empty landmark", () => {
  const observers = fallbackObserver()
  const view = render(<ScrollFadeHeader header="Navigation" fade={false}>Content</ScrollFadeHeader>)
  const main = view.getByRole("main")
  measure(main, 400, 1200)
  act(() => observers[0].callback([], {} as ResizeObserver))
  assert.ok(main.classList.contains("scroll-fade-none"))
  assert.equal(main.style.getPropertyValue("--scroll-fade-b"), "0px")
  assert.equal(view.container.querySelector("footer"), null)
  view.rerender(<ScrollFadeHeader header="Navigation" fadeSize={20}>Content</ScrollFadeHeader>)
  assert.equal(main.style.getPropertyValue("--scroll-fade-b"), "20px")
  assert.equal(observers[0].disconnected, true)
})

test("native scroll timeline path uses no fallback observer", () => {
  const observers = fallbackObserver()
  globalThis.CSS = { supports: () => true } as unknown as typeof CSS
  const view = render(<ScrollFadeHeader header="Navigation">Content</ScrollFadeHeader>)
  assert.equal(observers.length, 0)
  assert.equal(view.getByRole("main").style.getPropertyValue("--scroll-fade-b"), "")
})
