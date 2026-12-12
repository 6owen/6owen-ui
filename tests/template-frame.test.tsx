import assert from 'node:assert/strict'
import { test } from 'node:test'
import { render } from '@testing-library/react'
import Lizhi from '../components/preview/templates/lizhi-cd-template'
import Studio from '../components/preview/templates/studio-landing-template'
import Landing from '../components/preview/templates/template-landing-page'
import Winkfold from '../components/preview/templates/winkfold-template'
import ZedLike from '../components/preview/templates/zedlike-template'

test('template thumbnails resize without remounting and full pages remain interactive', () => {
  const original = globalThis.ResizeObserver
  let fit!: () => void
  let observers = 0
  globalThis.ResizeObserver = class {
    constructor(callback: () => void) { fit = callback }
    observe() { observers++ }
    disconnect() { observers-- }
  } as unknown as typeof ResizeObserver

  try {
    for (const [Preview, id, width, clipboard] of [
      [Lizhi, 'lizhi-cd-template', 888, false],
      [Studio, 'studio-landing-template', 1100, false],
      [Landing, 'template-landing-page', 1440, false],
      [Winkfold, 'winkfold-template', 1440, true],
      [ZedLike, 'zedlike-template', 1200, true],
    ] as const) {
      const view = render(<Preview compact />)
      const frame = view.container.querySelector('iframe')!
      assert.equal(frame.getAttribute('src'), `/assets/components/${id}.html`)
      assert.equal(frame.getAttribute('allow'), clipboard ? 'clipboard-write' : null)
      assert.equal(frame.tabIndex, -1)
      assert.ok(frame.parentElement!.hasAttribute('inert'))
      Object.defineProperty(frame.parentElement, 'clientWidth', { value: width / 4 })
      Object.defineProperty(frame.parentElement, 'clientHeight', { value: 260 })
      fit()
      assert.equal(frame.style.transform, 'scale(0.25)')
      if (Preview === Lizhi) assert.equal(frame.style.height, '1040px')
      assert.equal(observers, 1)
      view.rerender(<Preview />)
      assert.ok(view.container.querySelector('iframe') === frame)
      assert.equal(frame.parentElement!.hasAttribute('inert'), false)
      assert.equal(frame.hasAttribute('tabindex'), false)
      assert.equal(frame.style.transform, '')
      assert.equal(frame.style.height, '')
      assert.equal(observers, 0)
      view.unmount()
    }
  } finally { globalThis.ResizeObserver = original }
})
