import { test, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { act, cleanup, render } from '@testing-library/react'
import { BrickyardFooter } from '../components/ui/brickyard-footer'

const observers = new Set<Observer>()
const original = globalThis.IntersectionObserver
class Observer {
  target: Element | null = null
  constructor(readonly callback: (entries: { isIntersecting: boolean }[]) => void) { observers.add(this) }
  observe(target: Element) { this.target = target }
  disconnect() { observers.delete(this) }
}
type Instance = { element: HTMLElement; disposed: number; options: { paused: boolean }; paused: boolean[] }
let probe: { instances: Instance[]; fail: boolean }
beforeEach(() => {
  probe = { instances: [], fail: false }
  Object.assign(globalThis, { brickyardProbe: probe, IntersectionObserver: Observer })
})
afterEach(() => {
  cleanup()
  assert.equal(observers.size, 0, 'unmount must disconnect initialization observers')
  for (const instance of probe.instances) if (!probe.fail) assert.equal(instance.disposed, 1, 'each mounted scene must be disposed exactly once')
  globalThis.IntersectionObserver = original
})
async function enter() {
  await act(async () => {
    for (const observer of [...observers]) observer.callback([{ isIntersecting: true }])
    await new Promise(resolve => setTimeout(resolve, 0))
  })
}

test('keeps scenes lazy, applies pause changes during initialization, and cleans up per instance', async () => {
  const first = render(<BrickyardFooter brandName="First" />)
  const second = render(<BrickyardFooter brandName="Second" paused />)
  assert.equal(probe.instances.length, 0)
  first.rerender(<BrickyardFooter brandName="First" paused />)
  await enter()
  assert.equal(probe.instances.length, 2)
  assert.ok(probe.instances.every(instance => instance.options.paused))
  assert.notEqual(probe.instances[0].element, probe.instances[1].element)
  first.rerender(<BrickyardFooter brandName="First" />)
  assert.deepEqual(probe.instances[0].paused, [false])
  first.unmount()
  assert.equal(probe.instances[0].disposed, 1)
  assert.equal(probe.instances[1].disposed, 0)
  second.unmount()
})

test('unmounting between visibility and the dynamic import cannot create an orphan scene', async () => {
  const view = render(<BrickyardFooter />)
  act(() => {
    for (const observer of [...observers]) observer.callback([{ isIntersecting: true }])
    view.unmount()
  })
  await act(async () => { await new Promise(resolve => setTimeout(resolve, 0)) })
  assert.equal(probe.instances.length, 0)
})

test('WebGL failure keeps configured links and exposes a static accessible footer', async () => {
  probe.fail = true
  const view = render(<BrickyardFooter brandName="Fallback" groups={[{ title: 'Contact', links: [{ label: 'Email us', href: 'mailto:hello@example.com' }] }]} />)
  await enter()
  assert.equal(view.getByRole('link', { name: 'Email us' }).getAttribute('href'), 'mailto:hello@example.com')
  assert.equal(view.getByRole('contentinfo').getAttribute('data-brickyard-state'), 'fallback')
  assert.ok(view.getByRole('button', { name: /Roll the die/ }).hasAttribute('disabled'))
  assert.match(view.getByRole('status').textContent!, /links remain available/)
})

test('a separate brand home link preserves navigation alongside the dice action', async () => {
  const view = render(<BrickyardFooter brandName="6owen-ui" brandHref="/" tagline="Components I collect, refine, and use." />)
  assert.equal(view.getByRole('link', { name: '6owen-ui home' }).getAttribute('href'), '/')
  assert.ok(view.getByRole('button', { name: 'Roll the die to build with 6owen-ui' }))
  assert.ok(view.getByText('Components I collect, refine, and use.'))
  await enter()
})
