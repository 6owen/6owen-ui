import { afterEach, test } from "node:test"
import assert from "node:assert/strict"
import { StrictMode } from "react"
import { cleanup, fireEvent, render, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { GridHero, GridHeroItem } from "../components/ui/grid-hero"
import { GridHeroHeader } from "../components/ui/grid-hero-header"
import { CapsuleButton, capsuleButtonVariants } from "../components/ui/capsule-button"

Object.defineProperty(globalThis, "SVGElement", { configurable: true, value: window.SVGElement })
window.matchMedia = query => ({ matches: query.includes("prefers-reduced-motion"), media: query,
  addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => true })
afterEach(cleanup)

test("language menu changes header labels and keeps links semantic", async () => {
  const user = userEvent.setup()
  const changes: string[] = []
  const view = render(<StrictMode><GridHeroHeader brandName="Studio" brandHref="/" blogHref="/journal" onOrganize={() => {}} onLocaleChange={value => changes.push(value)} /></StrictMode>)
  assert.equal(view.getByRole("link", { name: "Blog" }).getAttribute("href"), "/journal")
  await user.click(view.getByRole("button", { name: "Language: English" }))
  await user.click(await view.findByRole("menuitemradio", { name: "中文" }))
  assert.ok(view.getByRole("button", { name: "整理" }))
  assert.ok(view.getByRole("link", { name: "博客" }))
  assert.deepEqual(changes, ["zh"])
  await user.click(view.getByRole("button", { name: "语言: 中文" }))
  assert.equal((await view.findByRole("menuitemradio", { name: "中文" })).getAttribute("aria-checked"), "true")
  await user.keyboard("{Escape}")
  await waitFor(() => assert.equal(document.activeElement, view.getByRole("button", { name: "语言: 中文" })))
})

test("controlled locale stays under host control", async () => {
  const user = userEvent.setup()
  const requested: string[] = []
  const view = render(<GridHeroHeader locale="en" onLocaleChange={value => requested.push(value)} />)
  await user.click(view.getByRole("button", { name: "Language: English" }))
  await user.click(await view.findByRole("menuitemradio", { name: "中文" }))
  assert.deepEqual(requested, ["zh"])
  assert.ok(view.getByRole("button", { name: "Language: English" }))
  view.rerender(<GridHeroHeader locale="zh" />)
  assert.ok(view.getByRole("button", { name: "语言: 中文" }))
})

test("desktop pan, keyboard movement, nested controls and Organize reset", async () => {
  let organized = 0
  const view = render(<StrictMode><GridHero onOrganize={() => organized++}>
    <GridHeroItem label="Example card" width={280} height={400}><button>Inner control</button></GridHeroItem>
  </GridHero></StrictMode>)
  const desktop = view.getByRole("region", { name: "Portfolio desktop" })
  const pans: number[] = []
  Object.defineProperty(desktop, "clientWidth", { value: 800 })
  desktop.scrollBy = options => pans.push((options as ScrollToOptions).left!)
  let resetScroll: ScrollToOptions | undefined
  desktop.scrollTo = options => { resetScroll = options as ScrollToOptions }
  fireEvent.click(view.getByRole("button", { name: "Move desktop right" }))
  fireEvent.click(view.getByRole("button", { name: "Move desktop left" }))
  assert.deepEqual(pans, [560, -560])
  const item = view.getByRole("group", { name: "Example card" })
  item.focus(); fireEvent.keyDown(item, { key: "ArrowRight", shiftKey: true })
  await waitFor(() => assert.match(item.style.transform, /40px/))
  fireEvent.keyDown(view.getByRole("button", { name: "Inner control" }), { key: "ArrowRight" })
  assert.match(item.style.transform, /40px/)
  fireEvent.click(view.getByRole("button", { name: "Organize" }))
  await waitFor(() => assert.equal(item.style.transform, "none"))
  assert.equal(organized, 1)
  assert.deepEqual(resetScroll, { left: 0, top: 0, behavior: "instant" })
})

test("disabled Base UI button blocks actions; styled anchor remains a link", async () => {
  const user = userEvent.setup()
  let presses = 0
  const view = render(<><CapsuleButton disabled onClick={() => presses++}>Disabled action</CapsuleButton><a className={capsuleButtonVariants({ variant: "dark" })} href="/journal">Journal</a></>)
  await user.click(view.getByRole("button", { name: "Disabled action" }))
  assert.equal(presses, 0)
  assert.equal(view.getByRole("link", { name: "Journal" }).getAttribute("href"), "/journal")
})
