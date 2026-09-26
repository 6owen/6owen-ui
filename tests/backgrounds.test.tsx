import { after, afterEach, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRef } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { BackgroundImageTexture } from '../components/ui/bg-image-texture'
import { TextureOverlay } from '../components/ui/texture-overlay'

let stylesheet: HTMLStyleElement
before(() => {
  stylesheet = document.createElement('style')
  stylesheet.textContent = readFileSync('components/ui/bg-image-texture.css', 'utf8')
    + readFileSync('components/ui/texture-overlay.css', 'utf8')
  document.head.appendChild(stylesheet)
})
afterEach(cleanup)
after(() => stylesheet.remove())

test('image textures retain their positioning class alongside multiple custom bg-* classes', () => {
  const { container } = render(<BackgroundImageTexture className="bg-image-texture-hero bg-image-texture-swatch bg-slate-50">Content</BackgroundImageTexture>)
  const root = container.firstElementChild as HTMLElement
  for (const name of ['bg-image-texture', 'bg-image-texture-hero', 'bg-image-texture-swatch', 'bg-slate-50']) {
    assert.ok(root.classList.contains(name), `missing class: ${name}`)
  }
  assert.equal(getComputedStyle(root).position, 'relative')
  const layer = root.querySelector<HTMLElement>('[aria-hidden="true"]')!
  assert.equal(getComputedStyle(layer).position, 'absolute')
  assert.equal(getComputedStyle(layer).pointerEvents, 'none')
  assert.equal(getComputedStyle(layer).inset, '0px')
})

test('image textures forward their ref, native attributes, style and DOM events', () => {
  const ref = createRef<HTMLDivElement>()
  let clicks = 0
  render(<BackgroundImageTexture ref={ref} id="texture-surface" role="region" aria-label="Textured surface" data-owner="host" style={{ borderRadius: 16 }} onClick={() => clicks++}>
    <button type="button">Continue</button>
  </BackgroundImageTexture>)
  const root = screen.getByRole('region', { name: 'Textured surface' })
  assert.equal(ref.current, root)
  assert.equal(root.id, 'texture-surface')
  assert.equal(root.dataset.owner, 'host')
  assert.equal(root.style.borderRadius, '16px')
  fireEvent.click(screen.getByRole('button', { name: 'Continue' }))
  assert.equal(clicks, 1)
})

test('zero opacity and none remove only the texture while content remains visible and usable', () => {
  let clicks = 0
  const children = <button type="button" onClick={() => clicks++}>Keep working</button>
  const view = render(<BackgroundImageTexture opacity={0}>{children}</BackgroundImageTexture>)
  for (const variant of ['fabric-of-squares', 'none'] as const) {
    view.rerender(<BackgroundImageTexture variant={variant} opacity={0}>{children}</BackgroundImageTexture>)
    const button = screen.getByRole('button', { name: 'Keep working' })
    for (let element: HTMLElement | null = button; element && element !== view.container; element = element.parentElement) {
      const style = getComputedStyle(element)
      assert.notEqual(style.opacity, '0')
      assert.notEqual(style.display, 'none')
      assert.notEqual(style.visibility, 'hidden')
    }
    fireEvent.click(button)
    const layer = view.container.querySelector<HTMLElement>('[aria-hidden="true"]')
    if (variant === 'none') assert.equal(layer, null)
    else assert.equal(layer?.style.opacity, '0')
  }
  assert.equal(clicks, 2)
  view.rerender(<BackgroundImageTexture variant="none">{0}</BackgroundImageTexture>)
  assert.equal(view.container.textContent, '0')
})

test('decorative layers are hidden from assistive technology and normalize invalid opacity', () => {
  const view = render(<BackgroundImageTexture />)
  for (const [opacity, expected] of [[-2, '0'], [3, '1'], [Number.NaN, '0.5'], [Infinity, '0.5']] as const) {
    view.rerender(<BackgroundImageTexture variant="grid-noise" opacity={opacity}>Content</BackgroundImageTexture>)
    const layer = view.container.querySelector<HTMLElement>('[data-texture="grid-noise"]')!
    assert.equal(layer.getAttribute('aria-hidden'), 'true')
    assert.equal(layer.style.opacity, expected)
    assert.equal(getComputedStyle(layer).pointerEvents, 'none')
    assert.equal((view.container.firstElementChild as HTMLElement).style.opacity, '')
  }
  for (const [opacity, expected] of [[-2, '0'], [3, '1'], [Number.NaN, '1']] as const) {
    view.rerender(<TextureOverlay texture="grid" opacity={opacity} />)
    const layer = view.container.firstElementChild as HTMLElement
    assert.equal(layer.getAttribute('aria-hidden'), 'true')
    assert.equal(layer.style.opacity, expected)
    assert.equal(getComputedStyle(layer).pointerEvents, 'none')
  }
  view.rerender(<TextureOverlay texture="none" />)
  assert.equal(view.container.childElementCount, 0)
})
