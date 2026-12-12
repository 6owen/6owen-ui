import { afterEach, beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { StrictMode } from 'react'
import { Mesh } from 'three'
import { act, cleanup, render } from '@testing-library/react'
import { MetalBadge } from '../components/ui/metal-badge'
import { renderers } from './mocks/metal-badge-renderer'

Object.defineProperty(globalThis, 'DOMParser', { configurable: true, value: window.DOMParser })
Object.defineProperty(globalThis, 'XMLSerializer', { configurable: true, value: window.XMLSerializer })
const valid = '<svg xmlns="http://www.w3.org/2000/svg"><rect width="100" height="100"/></svg>'
let frames: Map<number, FrameRequestCallback>
let nextFrame = 0
beforeEach(() => {
  renderers.length = 0
  frames = new Map()
  globalThis.requestAnimationFrame = callback => { const id = ++nextFrame; frames.set(id, callback); return id }
  globalThis.cancelAnimationFrame = id => { frames.delete(id) }
})
afterEach(cleanup)

test('a valid SVG recovers after a conversion error', () => {
  const view = render(<MetalBadge svg="<invalid/>" />)
  assert.ok(view.queryByRole('alert'))
  view.rerender(<MetalBadge svg={valid} />)
  assert.ok(!view.queryByRole('alert'), 'valid SVG must clear the previous conversion error')
  assert.equal(view.container.querySelectorAll('canvas').length, 1)
})

test('material changes and SVG replacements reuse one WebGL renderer', () => {
  const view = render(<MetalBadge svg={valid} autoRotate={false} />)
  const renderer = renderers[0]
  view.rerender(<MetalBadge svg={valid} finish="gold" roughness={0.4} autoRotate={false} />)
  view.rerender(<MetalBadge svg={valid.replace('100', '90')} finish="gold" autoRotate={false} />)
  assert.equal(renderers.length, 1)
  view.unmount()
  assert.equal(renderer.disposed, 1)
  assert.equal(renderer.lost, 1)
  assert.equal(frames.size, 0)
})

test('Strict Mode teardown releases all renderers, canvases and pending frames', () => {
  const view = render(<StrictMode><MetalBadge svg={valid} /></StrictMode>)
  assert.equal(view.container.querySelectorAll('canvas').length, 1)
  view.unmount()
  assert.equal(frames.size, 0)
  assert.ok(renderers.every(renderer => renderer.disposed === 1 && renderer.lost === 1))
})

test('a stationary badge does not run a permanent render loop', () => {
  const view = render(<MetalBadge svg={valid} autoRotate={false} />)
  for (let i = 0; i < 4 && frames.size; i++) {
    const callbacks = [...frames.entries()]
    frames.clear()
    act(() => callbacks.forEach(([, callback]) => callback(i * 16)))
  }
  assert.equal(frames.size, 0)
  view.unmount()
})

test('replacing SVG 30 times releases every previous model and keeps one renderer', () => {
  const view = render(<MetalBadge svg={valid} autoRotate={false} />)
  let geometries = 0, materials = 0
  for (let i = 0; i < 30; i++) {
    act(() => { const pending = [...frames.values()]; frames.clear(); pending.forEach(callback => callback(i * 16)) })
    const model = renderers[0].lastScene!.getObjectByName('metal-badge-model')!
    model.traverse(node => {
      if (!(node instanceof Mesh)) return
      node.geometry.addEventListener('dispose', () => geometries++)
      for (const material of Array.isArray(node.material) ? node.material : [node.material]) material.addEventListener('dispose', () => materials++)
    })
    view.rerender(<MetalBadge svg={valid.replace('100', String(70 + i))} autoRotate={false} />)
    assert.equal(geometries, i + 1)
    assert.equal(materials, i + 1)
  }
  view.unmount()
  assert.equal(renderers.length, 1)
  assert.equal(renderers[0].disposed, 1)
  assert.equal(frames.size, 0)
})
