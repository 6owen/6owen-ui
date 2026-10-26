import { test, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { Sound } from '../components/ui/sound'
import { Seek } from '../components/ui/seek'

const frames = new Map<number, FrameRequestCallback>()
const listeners = new Set<() => void>()
const originalFrame = globalThis.requestAnimationFrame
const originalCancel = globalThis.cancelAnimationFrame
const originalMedia = window.matchMedia
const originalNow = Object.getOwnPropertyDescriptor(performance, 'now')
let sequence = 0, time = 1000, reduced = false
beforeEach(() => {
  sequence = 0; time = 1000; reduced = false; frames.clear(); listeners.clear()
  globalThis.requestAnimationFrame = callback => { frames.set(++sequence, callback); return sequence }
  globalThis.cancelAnimationFrame = id => { frames.delete(id) }
  Object.defineProperty(performance, 'now', { configurable: true, value: () => time })
  window.matchMedia = query => ({
    media: query, get matches() { return query.includes('reduced-motion') && reduced },
    addEventListener: (_event: string, callback: () => void) => { listeners.add(callback) },
    removeEventListener: (_event: string, callback: () => void) => { listeners.delete(callback) },
  }) as MediaQueryList
})
afterEach(() => {
  cleanup()
  assert.equal(frames.size, 0, 'unmount must cancel every pending frame')
  assert.equal(listeners.size, 0, 'unmount must remove preference listeners')
  globalThis.requestAnimationFrame = originalFrame; globalThis.cancelAnimationFrame = originalCancel
  window.matchMedia = originalMedia
  if (originalNow) Object.defineProperty(performance, 'now', originalNow)
  else Reflect.deleteProperty(performance, 'now')
})
async function wait(ms = 5) { await act(async () => { await new Promise(resolve => setTimeout(resolve, ms)) }) }
function settle() {
  let count = 0
  while (frames.size && count++ < 360) act(() => {
    time += 1000 / 60
    const pending = [...frames.values()]; frames.clear()
    for (const callback of pending) callback(time)
  })
  assert.equal(frames.size, 0, 'animation must stop at rest')
}

test('Seek opens, submits, retains nonempty blur, then clears and restores focus on Escape', async () => {
  let query = ''
  const view = render(<Seek reducedMotion onSearch={value => { query = value }} />)
  fireEvent.click(view.getByRole('button', { name: 'Search' }))
  await wait()
  const field = view.getByRole('searchbox')
  assert.equal(document.activeElement, field)
  assert.notEqual(field.getAttribute('inputmode'), 'none')
  fireEvent.change(field, { target: { value: 'mountain' } })
  fireEvent.keyDown(field, { key: 'Enter' })
  assert.equal(query, 'mountain')
  fireEvent.blur(field)
  assert.equal(view.container.querySelector('.seek')!.getAttribute('data-open'), 'true')
  fireEvent.keyDown(field, { key: 'Escape' })
  assert.equal((field as HTMLInputElement).value, '')
  assert.equal(document.activeElement, view.getByRole('button', { name: 'Search' }))
})

test('Seek controlled values, empty blur and disabled opening respect the host', async () => {
  const changed: string[] = []
  const view = render(<Seek value="fixed" reducedMotion onValueChange={value => changed.push(value)} />)
  fireEvent.click(view.getByRole('button'))
  await wait()
  const field = view.getByRole('searchbox')
  fireEvent.change(field, { target: { value: 'next' } })
  assert.deepEqual(changed, ['next'])
  assert.equal((field as HTMLInputElement).value, 'fixed')
  view.rerender(<Seek value="" reducedMotion />)
  fireEvent.blur(field)
  assert.ok(view.getByRole('button'))
  view.rerender(<Seek disabled reducedMotion />)
  fireEvent.click(view.getByRole('button'))
  await wait()
  assert.equal(view.container.querySelector('.seek')!.getAttribute('data-open'), 'false')
})

test('Sound exposes controlled transport and like callbacks without inventing audio playback', () => {
  const events: string[] = []
  const view = render(<Sound reducedMotion title="Custom track" artist="Artist" cover="/cover.webp" playing={false} liked={false}
    currentTime={75} duration={120} onPlayingChange={value => events.push(`play:${value}`)}
    onLikedChange={value => events.push(`like:${value}`)} onNext={() => events.push('next')} onRestart={() => events.push('restart')} />)
  assert.ok(view.getByText('Custom track'))
  fireEvent.click(view.getByRole('button', { name: 'Open the player' }))
  fireEvent.click(view.getByRole('button', { name: 'Play' }))
  assert.ok(view.getByRole('button', { name: 'Play' }), 'controlled state stays with the host')
  fireEvent.click(view.getByRole('button', { name: 'Add to liked songs' }))
  fireEvent.click(view.getByRole('button', { name: 'Next' }))
  fireEvent.click(view.getByRole('button', { name: 'Restart' }))
  assert.deepEqual(events, ['play:true', 'like:true', 'next', 'restart'])
  assert.ok(view.getByText('1:15'))
  fireEvent.keyDown(view.getByRole('button', { name: 'Collapse the player' }), { key: 'Escape' })
  assert.equal(view.getByRole('button', { name: 'Open the player' }).getAttribute('aria-expanded'), 'false')
})

test('Sound outside handling keeps interactions inside Shadow DOM open', async () => {
  const host = document.createElement('div'); document.body.append(host)
  const shadow = host.attachShadow({ mode: 'open' })
  const container = document.createElement('div'); shadow.append(container)
  const view = render(<Sound reducedMotion />, { container })
  fireEvent.click(view.getByRole('button', { name: 'Open the player' }))
  await wait()
  const play = view.getByRole('button', { name: 'Play' })
  act(() => play.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, composed: true })))
  assert.ok(view.getByRole('button', { name: 'Collapse the player' }))
  act(() => document.body.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, composed: true })))
  assert.ok(view.getByRole('button', { name: 'Open the player' }))
  view.unmount(); host.remove()
})

test('opening animations settle, live reduced motion snaps, and unmount cleans active work', async () => {
  const sound = render(<Sound />)
  fireEvent.click(sound.getByRole('button', { name: 'Open the player' }))
  assert.ok(frames.size > 0)
  settle()
  fireEvent.click(sound.getByRole('button', { name: 'Collapse the player' }))
  act(() => { reduced = true; for (const callback of listeners) callback() })
  assert.equal(frames.size, 0)
  sound.unmount()
  reduced = false
  const seek = render(<Seek />)
  settle()
  fireEvent.click(seek.getByRole('button'))
  await wait(100)
  assert.ok(frames.size > 0)
  seek.unmount()
  assert.equal(frames.size, 0)
})
