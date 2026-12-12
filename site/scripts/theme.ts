const key = '6owen-ui:theme'
const system = matchMedia('(prefers-color-scheme: dark)')
const options = document.querySelectorAll<HTMLElement>('[data-theme-pref]')
const toggle = document.querySelector<HTMLButtonElement>('.theme-toggle')
const label = document.getElementById('pm-appearance-value')
let preference = 'system'
try {
  const stored = localStorage.getItem(key)
  if (stored === 'light' || stored === 'dark') preference = stored
} catch {}

function paint() {
  const dark = preference === 'dark' || (preference === 'system' && system.matches)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  toggle?.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`)
  if (label) label.textContent = preference[0].toUpperCase() + preference.slice(1)
  for (const option of options) option.setAttribute('aria-checked', String(option.dataset.themePref === preference))
}

function setTheme(next: string) {
  preference = next
  try {
    if (next === 'system') localStorage.removeItem(key)
    else localStorage.setItem(key, next)
  } catch {}
  paint()
}

export function toggleTheme() {
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark')
}

export function initTheme(onChoose?: () => void) {
  paint()
  system.addEventListener('change', paint)
  toggle?.addEventListener('click', toggleTheme)
  for (const option of options) option.addEventListener('click', () => {
    setTheme(option.dataset.themePref!)
    onChoose?.()
  })
}
