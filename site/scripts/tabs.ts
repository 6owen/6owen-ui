export function positionIndicators() {
  for (const indicator of document.querySelectorAll<HTMLElement>('[data-tab-indicator]')) {
    const active = indicator.parentElement!.querySelector<HTMLElement>('[aria-selected="true"], [aria-pressed="true"]')
    if (!active?.offsetWidth) continue
    indicator.style.width = active.offsetWidth + 'px'
    indicator.style.transform = `translateX(${active.offsetLeft}px)`
  }
}

window.addEventListener('resize', positionIndicators)
document.fonts?.ready.then(positionIndicators)

export function bindTabs(selector: string, onSelect?: (tab: HTMLButtonElement, panel: HTMLElement) => void) {
  const tabs = [...document.querySelectorAll<HTMLButtonElement>(`${selector} [role="tab"]`)]
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')!)!)

  function select(target: HTMLButtonElement) {
    tabs.forEach((tab, index) => {
      tab.setAttribute('aria-selected', String(tab === target))
      tab.tabIndex = tab === target ? 0 : -1
      panels[index].hidden = tab !== target
    })
    onSelect?.(target, panels[tabs.indexOf(target)])
    positionIndicators()
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab))
    tab.addEventListener('keydown', event => {
      const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }[event.key]
      if (next === undefined || event.isComposing) return
      event.preventDefault()
      const target = tabs[(next + tabs.length) % tabs.length]
      select(target)
      target.focus()
    })
  })
  const initial = tabs.find(tab => tab.getAttribute('aria-selected') === 'true') ?? tabs[0]
  select(initial)
  return () => select(initial)
}
