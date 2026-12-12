import { copy } from './clipboard'
import { dropdown } from './navigation'

export function initHome(grid: HTMLElement) {
  const cards = grid.querySelectorAll<HTMLElement>('.card')
  const filters = document.querySelectorAll<HTMLButtonElement>('[data-filter]')
  const groups = document.querySelectorAll<HTMLElement>('[data-subfilters-for]')
  let category = 'all'

  function filterCards(subcategory: string) {
    for (const card of cards) {
      card.hidden = (category !== 'all' && card.dataset.cat !== category)
        || (subcategory !== 'all' && card.dataset.subcat !== subcategory)
    }
    for (const group of groups) {
      group.hidden = group.dataset.subfiltersFor !== category
      for (const button of group.querySelectorAll<HTMLElement>('[data-subfilter]')) {
        button.setAttribute('aria-pressed', String(button.dataset.subfilter === subcategory))
      }
    }
  }

  for (const filter of filters) filter.addEventListener('click', () => {
    category = filter.dataset.filter!
    for (const button of filters) {
      button.dataset.active = String(button === filter)
      button.setAttribute('aria-selected', button.dataset.active)
    }
    filterCards('all')
  })
  for (const button of document.querySelectorAll<HTMLElement>('[data-subfilter]')) {
    button.addEventListener('click', () => filterCards(button.dataset.subfilter!))
  }

  const close = dropdown(document.getElementById('cards-sort-btn')!, document.getElementById('cards-sort-menu')!)
  const options = document.querySelectorAll<HTMLElement>('[data-sort]')
  for (const option of options) option.addEventListener('click', () => {
    for (const item of options) item.setAttribute('aria-checked', String(item === option))
    // CSS order keeps focused controls, React roots and their internal state intact.
    const sort = option.dataset.sort
    for (const card of cards) {
      const sequence = Number(card.dataset.seq)
      card.style.order = sort === 'default' ? '' : String(sort === 'newest' ? -sequence : sequence)
    }
    close()
  })

  for (const card of cards) {
    const button = card.querySelector<HTMLButtonElement>('[data-copy-key]')!
    const id = button.dataset.copyKey!
    const open = () => location.assign(`detail.html?t=${id}`)
    card.addEventListener('click', event => {
      if (!(event.target as Element).closest('button,a,input,textarea,select,label')) open()
    })
    card.addEventListener('keydown', event => {
      if (event.target === card && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault()
        open()
      }
    })
    button.addEventListener('click', () => copy(button, window.ComponentCatalog.loadSource(id).then(item => item?.css)))
  }
}
