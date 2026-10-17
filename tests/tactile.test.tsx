import { afterEach, test } from "node:test"
import assert from "node:assert/strict"
import { createRef } from "react"
import { cleanup, fireEvent, render } from "@testing-library/react"
import { GameButton } from "../components/ui/game-button"
import { PortholeAvatar } from "../components/ui/porthole-avatar"

afterEach(cleanup)

test("button keeps native events and refs, and blocks disabled/loading activation", () => {
  let presses = 0
  const ref = createRef<HTMLButtonElement>()
  const onClick = () => presses++
  const view = render(<GameButton ref={ref} onClick={onClick}>Refresh</GameButton>)
  const button = view.getByRole("button", { name: "Refresh" })
  assert.equal(ref.current, button)
  assert.equal(ref.current!.type, "button", "standalone control does not accidentally submit a form")
  fireEvent.click(button)
  assert.equal(presses, 1)
  for (const state of [{ disabled: true }, { loading: true }, { "aria-disabled": true }] as const) {
    view.rerender(<GameButton ref={ref} onClick={onClick} {...state}>Refresh</GameButton>)
    assert.equal(ref.current!.disabled, true)
    fireEvent.click(button)
    assert.equal(presses, 1)
  }
  view.rerender(<GameButton ref={ref} type="submit" onClick={onClick}>Refresh</GameButton>)
  assert.equal(ref.current!.type, "submit")
  assert.equal(button.hasAttribute("aria-busy"), false)
  fireEvent.click(button)
  assert.equal(presses, 2)
})

test("portrait loading, failure and source replacement expose the correct fallback", () => {
  const view = render(<PortholeAvatar src="/first.webp" name="Alex Rivera" />)
  const avatar = view.getByRole("img", { name: "Alex Rivera" })
  const image = () => avatar.querySelector("img")!
  assert.equal(avatar.dataset.status, "loading")
  assert.equal(view.queryByText("AR"), null)
  fireEvent.load(image())
  assert.equal(avatar.dataset.status, "loaded")
  assert.equal(image().style.opacity, "1")
  view.rerender(<PortholeAvatar src="/second.webp" name="Alex Rivera" />)
  assert.equal(avatar.dataset.status, "loading")
  fireEvent.error(image())
  assert.equal(avatar.dataset.status, "error")
  assert.equal(image().style.opacity, "0")
  assert.ok(view.getByText("AR"))
  view.rerender(<PortholeAvatar src="/third.webp" name="Alex Rivera" loading />)
  fireEvent.load(image())
  assert.equal(avatar.dataset.status, "loading")
  view.rerender(<PortholeAvatar src="/third.webp" name="Alex Rivera" />)
  assert.equal(avatar.dataset.status, "loaded")
  assert.equal(avatar.hasAttribute("aria-busy"), false)
})

test("avatars keep independent fallbacks, decorative semantics and consumer refs", () => {
  const ref = createRef<HTMLSpanElement>()
  const view = render(<><PortholeAvatar ref={ref} name="Sam Lee" fallback="SL!" /><PortholeAvatar alt="Empty porthole" /><PortholeAvatar name="Decoration" alt="" /></>)
  assert.equal(view.getAllByRole("img").length, 2)
  assert.equal(ref.current, view.getByRole("img", { name: "Sam Lee" }))
  assert.ok(view.getByText("SL!"))
  assert.equal(view.getByRole("img", { name: "Empty porthole" }).textContent, "")
  assert.equal(view.queryByRole("img", { name: "Decoration" }), null)
})
