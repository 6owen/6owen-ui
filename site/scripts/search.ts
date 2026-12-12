import { icons } from './icons'
import { toggleTheme } from './theme'

interface Command {
  label: string
  group: string
  icon: keyof typeof icons
  hint?: string
  href?: string
  run?: () => void
}

export function initSearch() {
  const trigger = document.getElementById('nav-search-btn')!
  const dialog = document.querySelector<HTMLElement>('.cmdk-overlay')!
  const input = dialog.querySelector('input')!
  const list = document.getElementById('search-results')!
  const commands: Command[] = [
    { group: 'Pages', label: 'Design Systems', hint: 'Prompts and design rules', href: '/design-systems.html', icon: 'grid' },
    { group: 'Pages', label: '6owen-ui', hint: 'Home', href: '/', icon: 'grid' },
    { group: 'Docs', label: 'Introduction', href: '/detail.html?doc=introduction', icon: 'spark' },
    { group: 'Docs', label: 'Installation', href: '/detail.html?doc=installation', icon: 'grid' },
    { group: 'Docs', label: 'Accessibility', href: '/detail.html?doc=accessibility', icon: 'motion' },
    ...Object.entries(window.ComponentCatalog.byId).map(([id, item]): Command => ({
      group: item.category, label: item.name, hint: item.subcategory || 'Component',
      href: `/detail.html?t=${id}`, icon: 'motion',
    })),
    { group: 'Actions', label: 'View on GitHub', icon: 'github', run: () => window.open('https://github.com/6owen/6owen-ui', '_blank', 'noopener') },
    { group: 'Actions', label: 'Toggle dark mode', icon: 'moon', run: toggleTheme },
  ]
  let matches: Command[] = []
  let active = 0
  let previous: HTMLElement | null = null
  if (!/mac|iphone|ipad|ipod/i.test(navigator.platform)) document.getElementById('nav-search-kbd')!.textContent = 'Ctrl K'

  function highlight(index: number) {
    if (!matches.length) return
    active = (index + matches.length) % matches.length
    for (const option of list.querySelectorAll<HTMLElement>('.cmdk-item')) {
      const selected = Number(option.dataset.i) === active
      option.dataset.active = String(selected)
      option.setAttribute('aria-selected', String(selected))
      if (selected) {
        option.scrollIntoView({ block: 'nearest' })
        input.setAttribute('aria-activedescendant', option.id)
      }
    }
  }

  function render() {
    const query = input.value.trim().toLowerCase()
    matches = commands.filter(({ label, hint, group }) => [label, hint, group].join(' ').toLowerCase().includes(query))
    list.replaceChildren()
    input.removeAttribute('aria-activedescendant')
    if (!matches.length) {
      list.innerHTML = '<div class="cmdk-empty">No results</div>'
      return
    }
    matches.forEach((item, index) => {
      if (matches[index - 1]?.group !== item.group) {
        const heading = document.createElement('div')
        heading.className = 'cmdk-group-label'
        heading.textContent = item.group
        list.append(heading)
      }
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'cmdk-item'
      button.dataset.i = String(index)
      button.id = `search-option-${index}`
      button.setAttribute('role', 'option')
      button.tabIndex = -1
      button.innerHTML = `<span class="cmdk-item-ic" aria-hidden="true">${icons[item.icon]}</span>`
      for (const key of ['label', 'hint'] as const) {
        if (!item[key]) continue
        const text = document.createElement('span')
        text.className = 'cmdk-item-' + key
        text.textContent = item[key]
        button.append(text)
      }
      button.addEventListener('click', () => run(item))
      button.addEventListener('mousemove', () => { if (index !== active) highlight(index) })
      list.append(button)
    })
    list.scrollTop = 0
    highlight(0)
  }

  function toggle(open: boolean) {
    dialog.dataset.open = String(open)
    dialog.inert = !open
    if (!open) return previous?.focus({ preventScroll: true })
    previous = document.activeElement as HTMLElement
    input.value = ''
    render()
    input.focus()
  }
  function run(item?: Command) {
    if (!item) return
    toggle(false)
    if (item.href) location.assign(item.href)
    else item.run?.()
  }
  trigger.addEventListener('click', () => toggle(true))
  dialog.addEventListener('click', event => { if (event.target === dialog) toggle(false) })
  input.addEventListener('input', render)
  input.addEventListener('keydown', event => {
    if (event.isComposing) return
    switch (event.key) {
      case 'ArrowDown': highlight(active + 1); break
      case 'ArrowUp': highlight(active - 1); break
      case 'Enter': run(matches[active]); break
      case 'Escape': toggle(false); break
      case 'Tab': break
      default: return
    }
    event.preventDefault()
  })
  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault()
      toggle(dialog.inert)
    }
  })
}
