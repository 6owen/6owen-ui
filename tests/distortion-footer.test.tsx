import { test, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { DistortionFooter, DistortionTextPanel } from '../components/ui/distortion-footer'
import { updateDistortionField } from '../components/ui/distortion-footer/field'

type Instance = { options: { text: string; textColor: string; paused: boolean }; destroyed: number; paused: boolean[] }
let probe: { instances: Instance[]; fail: boolean }
const listeners = new Set<() => void>()
const originalMedia = window.matchMedia
let dark = false
beforeEach(() => {
  probe = { instances: [], fail: false }; dark = false
  Object.assign(globalThis, { distortionProbe: probe })
  window.matchMedia = query => ({ media: query, get matches() { return dark },
    addEventListener: (_type: string, fn: () => void) => listeners.add(fn),
    removeEventListener: (_type: string, fn: () => void) => listeners.delete(fn),
  }) as MediaQueryList
})
afterEach(() => {
  cleanup()
  for (const instance of probe.instances) assert.equal(instance.destroyed, 1, 'every effect must be destroyed exactly once')
  assert.equal(listeners.size, 0, 'theme listeners must be removed')
  window.matchMedia = originalMedia
})
const flush = async () => { await act(async () => { await new Promise(resolve => setTimeout(resolve, 0)) }) }

test('pointer impulses remain finite at the grid origin and settle instead of injecting forever', () => {
  const data = new Float32Array(4 * 15 * 15)
  const mouse = { x: 0, y: 0, vX: 0.2, vY: -0.15 }
  let amplitude = updateDistortionField(data, 15, mouse)
  assert.ok(amplitude > 0)
  assert.ok([...data].every(Number.isFinite))
  for (let i = 0; i < 240; i++) amplitude = updateDistortionField(data, 15, mouse)
  assert.ok(amplitude < 0.0001)
  assert.ok(Math.abs(mouse.vX) + Math.abs(mouse.vY) < 0.00001)
})

test('distant grid cells stay unchanged and relaxation follows elapsed time', () => {
  const a = new Float32Array(4 * 15 * 15); a[0] = 10
  const b = a.slice()
  const mouse = { x: 10, y: 10, vX: 0, vY: 0 }
  updateDistortionField(a, 15, mouse, 1 / 30)
  updateDistortionField(b, 15, mouse, 1 / 60); updateDistortionField(b, 15, mouse, 1 / 60)
  assert.ok(Math.abs(a[0] - b[0]) < 0.00001)
  assert.equal(a[4], 0)
})

test('theme changes remain local, repaint the panel and track the system preference', async () => {
  const rootTheme = document.documentElement.getAttribute('data-theme')
  const view = render(<DistortionFooter />)
  await flush()
  fireEvent.click(view.getByRole('button', { name: 'Dark theme' }))
  await flush()
  assert.equal(view.getByRole('contentinfo').getAttribute('data-theme'), 'dark')
  assert.equal(probe.instances.at(-1)!.options.textColor, '#ffffff')
  assert.equal(document.documentElement.getAttribute('data-theme'), rootTheme)
  fireEvent.click(view.getByRole('button', { name: 'System theme' }))
  act(() => { dark = true; for (const listener of listeners) listener() })
  await flush()
  assert.equal(view.getByRole('contentinfo').getAttribute('data-theme'), 'dark')
  assert.equal(view.getByRole('button', { name: 'System theme' }).getAttribute('aria-pressed'), 'true')
})

test('controlled themes report changes and wait for their owner to supply the new value', async () => {
  const requests: string[] = []
  const view = render(<DistortionFooter theme="light" onThemeChange={value => requests.push(value)} />)
  await flush()
  fireEvent.click(view.getByRole('button', { name: 'Dark theme' }))
  assert.deepEqual(requests, ['dark'])
  assert.equal(view.getByRole('contentinfo').getAttribute('data-theme'), 'light')
  view.rerender(<DistortionFooter theme="dark" />)
  await flush()
  assert.equal(view.getByRole('contentinfo').getAttribute('data-theme'), 'dark')
})

test('text changes release the old effect, while pause changes reuse the mounted effect', async () => {
  const view = render(<DistortionTextPanel text="FIRST" />)
  await flush()
  view.rerender(<DistortionTextPanel text="FIRST" paused />)
  assert.equal(probe.instances.length, 1)
  assert.deepEqual(probe.instances[0].paused, [true])
  view.rerender(<DistortionTextPanel text="SECOND" />)
  await flush()
  assert.equal(probe.instances[0].destroyed, 1)
  assert.equal(probe.instances.at(-1)!.options.text, 'SECOND')
})

test('unmount during the dynamic import cannot allocate an orphan renderer', async () => {
  const view = render(<DistortionTextPanel />)
  view.unmount()
  await flush()
  assert.equal(probe.instances.length, 0)
})

test('WebGL failure leaves readable branded text and configured links', async () => {
  probe.fail = true
  const view = render(<DistortionFooter text="ACME" links={[{ label: 'Privacy', href: '/privacy' }]} />)
  await flush()
  assert.equal(view.getByRole('img', { name: 'ACME' }).getAttribute('data-renderer'), 'static')
  assert.equal(view.getByRole('link', { name: 'Privacy' }).getAttribute('href'), '/privacy')
})
