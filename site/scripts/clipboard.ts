const timers = new WeakMap<HTMLElement, number>()

function showCopied(button: HTMLElement) {
  button.dataset.copied = 'true'
  const swap = button.querySelector<HTMLElement>('.tt-swap')
  if (swap) swap.dataset.state = 'copied'
  clearTimeout(timers.get(button))
  timers.set(button, window.setTimeout(() => {
    delete button.dataset.copied
    if (swap) timers.set(button, window.setTimeout(() => { swap.dataset.state = 'copy' }, 200))
  }, matchMedia('(hover: none)').matches ? 2000 : 1600))
}

function legacyCopy(text: string) {
  const field = document.createElement('textarea')
  const focus = document.activeElement as HTMLElement | null
  field.className = 'visually-hidden'
  field.value = text
  document.body.append(field)
  field.select()
  try {
    if (!document.execCommand('copy')) throw new Error('Copy unavailable')
  } finally {
    field.remove()
    focus?.focus({ preventScroll: true })
  }
}

export async function copy(button: HTMLElement, source: string | Promise<string | undefined>) {
  const status = document.getElementById('copy-status')!
  try {
    const text = typeof source === 'string' ? source : await source
    if (!text) throw new Error('No source')
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      legacyCopy(text)
    }
    status.textContent = 'Copied to clipboard'
    showCopied(button)
  } catch {
    status.textContent = 'Unable to copy. Try again or select the source text.'
    status.classList.remove('visually-hidden')
    clearTimeout(timers.get(status))
    timers.set(status, window.setTimeout(() => status.classList.add('visually-hidden'), 3000))
  }
}

export function initCopyTooltips() {
  const buttons = document.querySelectorAll('.card-copy')
  if (!buttons.length) return
  const tooltip = document.createElement('span')
  tooltip.className = 'card-copy-tooltip'
  tooltip.setAttribute('aria-hidden', 'true')
  tooltip.innerHTML = '<span class="tt-text">Cop<span class="tt-swap" data-state="copy"><span class="tt-label tt-a">y code</span><span class="tt-label tt-b">ied</span></span></span>'
  // Measure the two labels once, including for buttons in hidden source panels.
  document.body.append(tooltip)
  for (const key of ['a', 'b']) {
    const label = tooltip.querySelector<HTMLElement>('.tt-' + key)!
    label.style.position = 'static'
    document.documentElement.style.setProperty('--tt-w-' + key, label.getBoundingClientRect().width + 'px')
    label.style.removeProperty('position')
  }
  tooltip.remove()
  for (const button of buttons) button.append(tooltip.cloneNode(true))
}
