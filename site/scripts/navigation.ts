import { initTheme } from './theme'

export function dropdown(trigger: HTMLElement, menu: HTMLElement, onOpen?: () => void) {
  let timer: number
  function close() {
    if (menu.inert) return
    trigger.setAttribute('aria-expanded', 'false')
    menu.inert = true
    menu.classList.remove('is-open')
    menu.classList.add('is-closing')
    timer = window.setTimeout(() => menu.classList.remove('is-closing'), 150)
  }
  trigger.addEventListener('click', () => {
    if (!menu.inert) return close()
    clearTimeout(timer)
    menu.inert = false
    menu.classList.remove('is-closing')
    trigger.setAttribute('aria-expanded', 'true')
    onOpen?.()
    menu.classList.add('is-open')
  })
  document.addEventListener('click', event => {
    const target = event.target as Node
    if (!menu.contains(target) && !trigger.contains(target)) close()
  })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.inert) {
      close()
      trigger.focus()
    }
  })
  menu.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    const option = (event.target as Element).closest<HTMLElement>('div[role^="menuitem"]')
    if (option) {
      event.preventDefault()
      option.click()
    }
  })
  return close
}

function appearanceMenu() {
  const menu = document.getElementById('more-menu')!
  const slide = document.getElementById('pm-slide')!
  const appearance = document.getElementById('pm-appearance')!
  function show(page: string) {
    slide.dataset.page = page
    for (const panel of slide.querySelectorAll<HTMLElement>('[data-page-id]')) {
      panel.inert = panel.dataset.pageId !== page
      if (!panel.inert) slide.style.height = panel.offsetHeight + 'px'
    }
  }
  const close = dropdown(document.getElementById('more-btn')!, menu, () => show('1'))
  document.getElementById('pm-support')!.addEventListener('click', close)
  appearance.addEventListener('click', () => {
    show('3')
    menu.querySelector<HTMLElement>('[aria-checked="true"]')?.focus()
  })
  function back() {
    show('1')
    appearance.focus()
  }
  document.getElementById('pm-back')!.addEventListener('click', back)
  initTheme(back)
  window.addEventListener('resize', () => { if (!menu.inert) show(slide.dataset.page!) })
}

function mobileMenu() {
  const trigger = document.getElementById('nav-burger')!
  const menu = document.getElementById('mobile-menu')!
  let timer: number
  function toggle(open: boolean) {
    if (menu.inert === !open) return
    clearTimeout(timer)
    document.body.classList.toggle('menu-closing', !open)
    document.body.classList.toggle('menu-open', open)
    trigger.setAttribute('aria-expanded', String(open))
    trigger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
    menu.inert = !open
    if (!open) timer = window.setTimeout(() => document.body.classList.remove('menu-closing'), 300)
  }
  trigger.addEventListener('click', () => toggle(menu.inert))
  document.getElementById('mobile-menu-backdrop')!.addEventListener('click', () => toggle(false))
  menu.addEventListener('click', event => { if ((event.target as Element).closest('a')) toggle(false) })
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.inert) {
      toggle(false)
      trigger.focus()
    }
  })
  window.addEventListener('resize', () => { if (innerWidth > 639) toggle(false) })
}

export function initNavigation() {
  appearanceMenu()
  mobileMenu()
  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
    link.addEventListener('click', event => {
      const target = document.getElementById(link.hash.slice(1))
      if (!target) return
      event.preventDefault()
      target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    })
  }
}
