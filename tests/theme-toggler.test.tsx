import { test, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { act, cleanup, fireEvent, render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { ViewTransitionThemeToggler, type ViewTransitionTheme, type TransitionVariant } from '../components/ui/view-transition-theme-toggler'

const root = document.documentElement
const originalMedia = window.matchMedia
const originalAnimate = root.animate
const originalTransition = document.startViewTransition
let calls: { frames: Keyframe[] | PropertyIndexedKeyframes; options?: number | KeyframeAnimationOptions }[]
let starts = 0, cancels = 0, skips = 0
let finish: () => void
let rejectReady: (reason?: unknown) => void

beforeEach(() => {
  calls = []; starts = 0; cancels = 0; skips = 0
  root.className = ''; window.localStorage.clear()
  root.animate = (frames, options) => {
    calls.push({ frames: frames!, options })
    return { cancel: () => { cancels++ } } as Animation
  }
  document.startViewTransition = ((update: () => void) => {
    starts++
    const finished = new Promise<void>(resolve => { finish = resolve })
    const ready = new Promise<void>((resolve, reject) => {
      rejectReady = reject
      queueMicrotask(resolve)
    })
    update()
    return { ready, finished, updateCallbackDone: Promise.resolve(), skipTransition: () => { skips++; finish() } }
  }) as typeof document.startViewTransition
})
afterEach(() => {
  cleanup()
  assert.equal(root.hasAttribute('data-view-transition-theme'), false)
  assert.equal(root.style.getPropertyValue('--view-transition-theme-clip-from'), '')
  root.className = ''; window.localStorage.clear()
  window.matchMedia = originalMedia; root.animate = originalAnimate; document.startViewTransition = originalTransition
})
async function tick() { await act(async () => { await Promise.resolve() }) }

test('unsupported browsers switch and persist, with external changes reflected by both buttons', async () => {
  document.startViewTransition = undefined as unknown as typeof document.startViewTransition
  const events: string[] = []
  const view = render(<><ViewTransitionThemeToggler onThemeChange={theme => events.push(theme)} /><ViewTransitionThemeToggler /></>)
  const buttons = view.getAllByRole('button', { name: 'Toggle theme' })
  fireEvent.click(buttons[0]); await tick()
  assert.equal(root.classList.contains('dark'), true)
  assert.equal(window.localStorage.getItem('theme'), 'dark')
  assert.deepEqual(events, ['dark'])
  assert.ok(buttons.every(button => button.getAttribute('aria-pressed') === 'true'))
  act(() => root.classList.remove('dark')); await tick()
  assert.ok(buttons.every(button => button.getAttribute('aria-pressed') === 'false'))
})

test('controlled providers receive explicit themes and retain persistence ownership', async () => {
  root.classList.add('dark') // Deliberately out of sync with the controlled light theme.
  window.localStorage.setItem('theme', 'system')
  function Provider() {
    const [theme, setTheme] = useState<ViewTransitionTheme>('light')
    return <ViewTransitionThemeToggler theme={theme} onThemeChange={setTheme} duration={0} />
  }
  const view = render(<Provider />)
  fireEvent.click(view.getByRole('button')); await tick()
  assert.equal(root.classList.contains('dark'), true)
  assert.equal(view.getByRole('button').getAttribute('aria-pressed'), 'true')
  fireEvent.click(view.getByRole('button')); await tick()
  assert.equal(root.classList.contains('dark'), false)
  assert.equal(window.localStorage.getItem('theme'), 'system')
})

test('native keyboard activation, disabled state and cancelled clicks work without submitting a form', async () => {
  let submits = 0
  function KeyboardExample() {
    const [theme, setTheme] = useState<ViewTransitionTheme>('light')
    return <form onSubmit={event => { event.preventDefault(); submits++ }}><ViewTransitionThemeToggler theme={theme} onThemeChange={setTheme} duration={0} /></form>
  }
  const view = render(<KeyboardExample />)
  const user = userEvent.setup()
  view.getByRole('button').focus()
  await user.keyboard('{Enter}')
  assert.equal(root.classList.contains('dark'), true)
  await user.keyboard(' ')
  assert.equal(root.classList.contains('dark'), false)
  assert.equal(submits, 0)
  view.rerender(<ViewTransitionThemeToggler disabled duration={0} />)
  fireEvent.click(view.getByRole('button'))
  view.rerender(<ViewTransitionThemeToggler aria-disabled="true" duration={0} />)
  fireEvent.click(view.getByRole('button'))
  view.rerender(<ViewTransitionThemeToggler onClick={event => event.preventDefault()} duration={0} />)
  fireEvent.click(view.getByRole('button'))
  assert.equal(root.classList.contains('dark'), false)
})

test('reduced motion, zero duration and unavailable storage preserve immediate toggles', () => {
  window.matchMedia = query => ({ ...originalMedia(query), matches: true })
  const prototype = Object.getPrototypeOf(window.localStorage)
  const setItem = prototype.setItem
  prototype.setItem = () => { throw new Error('Storage blocked') }
  try {
    const view = render(<ViewTransitionThemeToggler />)
    fireEvent.click(view.getByRole('button'))
    assert.equal(root.classList.contains('dark'), true)
    window.matchMedia = originalMedia
    view.rerender(<ViewTransitionThemeToggler duration={0} />)
    fireEvent.click(view.getByRole('button'))
    assert.equal(root.classList.contains('dark'), false)
    assert.equal(starts, 0)
  } finally { prototype.setItem = setItem }
})

test('all seven reveals use the selected duration and viewport-centered percentage coordinates', async () => {
  for (const variant of ['circle', 'square', 'triangle', 'diamond', 'rectangle', 'hexagon', 'star'] as TransitionVariant[]) {
    const view = render(<ViewTransitionThemeToggler variant={variant} duration={650} fromCenter />)
    fireEvent.click(view.getByRole('button')); await tick()
    const call = calls.at(-1)!
    assert.equal((call.options as KeyframeAnimationOptions).duration, 650)
    assert.equal((call.options as KeyframeAnimationOptions).pseudoElement, '::view-transition-new(root)')
    const paths = (call.frames as PropertyIndexedKeyframes).clipPath as string[]
    assert.equal(paths.length, 2)
    assert.ok(paths.every(path => path.includes('%') && !path.includes('px')))
    if (variant !== 'star') assert.ok(paths[0].includes('50% 50%'))
    assert.equal(root.classList.contains('dark'), true)
    await act(async () => finish())
    assert.equal(root.hasAttribute('data-view-transition-theme'), false)
    view.unmount(); root.classList.remove('dark')
  }
})

test('transition ownership prevents repeat clicks and unrelated unmounts from cancelling it', async () => {
  const active = render(<ViewTransitionThemeToggler />)
  const passive = render(<ViewTransitionThemeToggler />)
  fireEvent.click(active.container.querySelector('button')!); await tick()
  fireEvent.click(active.container.querySelector('button')!)
  fireEvent.click(passive.container.querySelector('button')!)
  assert.equal(starts, 1)
  passive.unmount()
  assert.equal(root.hasAttribute('data-view-transition-theme'), true)
  active.unmount(); await tick()
  assert.equal(skips, 1)
  assert.equal(cancels, 1)
})

test('transition start failures and skipped snapshots recover without leaving the toggle locked', async () => {
  const start = document.startViewTransition
  document.startViewTransition = () => { throw new Error('Cannot capture') }
  const view = render(<ViewTransitionThemeToggler />)
  fireEvent.click(view.getByRole('button'))
  assert.equal(root.classList.contains('dark'), true)
  assert.equal(root.hasAttribute('data-view-transition-theme'), false)
  document.startViewTransition = start
  fireEvent.click(view.getByRole('button'))
  rejectReady(new Error('Hidden document')); await tick()
  assert.equal(root.classList.contains('dark'), false)
  assert.equal(root.hasAttribute('data-view-transition-theme'), false)
  fireEvent.click(view.getByRole('button')); await tick()
  assert.equal(starts, 2)
})

test('an embedded document changes locally without touching the containing page or storage', async () => {
  const frame = document.createElement('iframe'); document.body.append(frame)
  const doc = frame.contentDocument!
  const view = render(<ViewTransitionThemeToggler theme="light" onThemeChange={() => {}} duration={0} />, { container: doc.body })
  fireEvent.click(view.getByRole('button')); await tick()
  assert.equal(doc.documentElement.classList.contains('dark'), true)
  assert.equal(root.classList.contains('dark'), false)
  assert.equal(window.localStorage.getItem('theme'), null)
  view.unmount(); frame.remove()
})
