import { test, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { Bookshelf, type Book } from '../components/ui/bookshelf'
import { VinylShelf, type VinylRecord } from '../components/ui/vinyl-shelf'

const books: Book[] = ['First', 'Second', 'Third'].map(title => ({
  title, author: 'Author', spineColor: '#d3c7aa', spineInk: '#222',
  url: `https://example.com/books/${title}`,
}))
const records: VinylRecord[] = ['First', 'Second', 'Third'].map(title => ({
  title, artist: 'Artist', album: 'Album', year: 2026, genre: 'Pop',
  spineColor: '#d3c7aa', spineInk: '#222', url: `https://example.com/records/${title}`,
}))

afterEach(cleanup)

function assertSelection(container: HTMLElement, index: number, url: string) {
  const buttons = within(container).getAllByRole('button')
  assert.equal(buttons.filter(button => button.getAttribute('aria-pressed') === 'true').length, 1)
  assert.equal(buttons[index].getAttribute('aria-pressed'), 'true')
  assert.deepEqual(buttons.map(button => button.tabIndex), buttons.map((_, i) => i === index ? 0 : -1))
  assert.equal(within(container).getByRole('link').getAttribute('href'), url)
  return buttons[index]
}

test('bookshelf keyboard selection updates focus, cover and link and wraps at either end', () => {
  const { container } = render(<Bookshelf items={books} locale="en" />)
  let selected = assertSelection(container, 0, books[0].url!)
  fireEvent.keyDown(selected, { key: 'ArrowLeft' })
  selected = assertSelection(container, 2, books[2].url!)
  assert.equal(document.activeElement, selected)
  fireEvent.keyDown(selected, { key: 'ArrowRight' })
  selected = assertSelection(container, 0, books[0].url!)
  fireEvent.keyDown(selected, { key: 'End' })
  selected = assertSelection(container, 2, books[2].url!)
  fireEvent.keyDown(selected, { key: 'Home' })
  assertSelection(container, 0, books[0].url!)
})

test('bookshelf replacement and empty data reset selection without retaining a stale index', () => {
  const view = render(<Bookshelf items={books} />)
  fireEvent.click(screen.getAllByRole('button')[2])
  assertSelection(view.container, 2, books[2].url!)
  view.rerender(<Bookshelf items={[books[1]]} />)
  assertSelection(view.container, 0, books[1].url!)
  view.rerender(<Bookshelf items={[]} />)
  assert.equal(view.container.childElementCount, 0)
  view.rerender(<Bookshelf items={books} />)
  assertSelection(view.container, 0, books[0].url!)
})

test('CD shelf keyboard selection wraps and replacement starts at the new middle', () => {
  const view = render(<VinylShelf items={records} locale="en" />)
  let selected = assertSelection(view.container, 1, records[1].url!)
  fireEvent.keyDown(selected, { key: 'End' })
  selected = assertSelection(view.container, 2, records[2].url!)
  assert.equal(document.activeElement, selected)
  fireEvent.keyDown(selected, { key: 'ArrowRight' })
  selected = assertSelection(view.container, 0, records[0].url!)
  fireEvent.keyDown(selected, { key: 'Home' })
  selected = assertSelection(view.container, 0, records[0].url!)
  fireEvent.keyDown(selected, { key: 'ArrowLeft' })
  assertSelection(view.container, 2, records[2].url!)
  view.rerender(<VinylShelf items={[records[2]]} />)
  assertSelection(view.container, 0, records[2].url!)
  view.rerender(<VinylShelf items={[]} />)
  assert.equal(view.container.childElementCount, 0)
})

test('multiple CD shelves have independent selections and unique control IDs', () => {
  render(<><VinylShelf items={records} /><VinylShelf items={records} /></>)
  const [first, second] = screen.getAllByRole('region', { name: 'CD 架' })
  const buttons = screen.getAllByRole('button')
  assert.equal(new Set(buttons.map(button => button.id)).size, buttons.length)
  fireEvent.keyDown(within(first).getAllByRole('button')[1], { key: 'End' })
  assertSelection(first, 2, records[2].url!)
  assertSelection(second, 1, records[1].url!)
})
