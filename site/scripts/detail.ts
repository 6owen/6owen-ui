import { copy } from './clipboard'
import { bindScrollFade } from './scroll-fade'
import { bindTabs, positionIndicators } from './tabs'

// Only scroll the link list. scrollIntoView can also move the outer document.
function revealLink(sidebar: HTMLElement, link: HTMLElement) {
  const view = sidebar.getBoundingClientRect()
  const item = link.getBoundingClientRect()
  if (item.top < view.top) sidebar.scrollTop += item.top - view.top
  else if (item.bottom > view.bottom) sidebar.scrollTop += item.bottom - view.bottom
  if (item.left < view.left) sidebar.scrollLeft += item.left - view.left
  else if (item.right > view.right) sidebar.scrollLeft += item.right - view.right
}

export function initDetail() {
  const { byId, aliases, loadSource } = window.ComponentCatalog
  // Preview navigation follows the gallery order; the sidebar also groups related styles.
  const ids = Object.keys(byId)
  const main = document.querySelector<HTMLElement>('.docs-main')!
  const card = document.querySelector<HTMLElement>('#detail-stage .card')!
  const preview = document.getElementById('detail-preview')!
  const docs = document.getElementById('detail-doc')!
  const sidebar = document.querySelector<HTMLElement>('.docs-sidebar')!
  const articles = [...docs.querySelectorAll<HTMLElement>('[data-doc].doc-article')]
  const links = sidebar.querySelectorAll<HTMLAnchorElement>('.docs-link')
  const previous = document.querySelector<HTMLButtonElement>('#detail-prev')!
  const next = document.querySelector<HTMLButtonElement>('#detail-next')!
  const open = document.querySelector<HTMLAnchorElement>('#detail-open-site')!
  const prompt = document.getElementById('agent-prompt')!
  const css = document.getElementById('detail-css')!
  const react = document.getElementById('detail-react')!
  const resetTabs = bindTabs('.detail-tabs')
  let current = ''

  function renderSource(id: string) {
    const item = byId[id]
    css.textContent = item.css ?? '/* Loading source… */'
    react.textContent = item.react ?? '/* Loading source… */'
    loadSource(id).then(source => {
      if (current !== id || !source) return
      css.textContent = source.css!
      react.textContent = source.react!
    }).catch(() => {
      if (current === id) css.textContent = react.textContent = '/* Source could not load. Select this component again to retry. */'
    })
  }

  function select(params: URLSearchParams, push = false, resetTab = true) {
    const article = articles.find(el => el.dataset.doc === params.get('doc'))
    const key = params.get('t') || ''
    const slug = Object.hasOwn(aliases, key) ? aliases[key] : key
    const id = Object.hasOwn(byId, slug) ? slug : ids[0]
    const item = byId[id]
    current = article ? '' : id
    docs.hidden = !article
    main.classList.toggle('is-doc', !!article)
    for (const doc of articles) doc.hidden = doc !== article
    for (const link of links) {
      const active = article ? link.dataset.doc === article.dataset.doc : link.dataset.slug === id
      link.classList.toggle('is-active', active)
      if (active) {
        link.setAttribute('aria-current', 'page')
        revealLink(sidebar, link)
      } else link.removeAttribute('aria-current')
    }
    const title = article ? article.dataset.title! : item.name
    document.title = `${title} — 6owen-ui`
    document.getElementById('detail-title')!.textContent = title
    document.getElementById('detail-sub')!.textContent = article ? article.dataset.subtitle! : item.description
    const query = article ? `?doc=${article.dataset.doc}` : `?t=${id}`
    if (push) history.pushState(null, '', query)
    else if (location.search !== query) history.replaceState(null, '', query)

    // A short page may otherwise be entirely above the viewport after a long article.
    if (push && main.getBoundingClientRect().bottom < 0) window.scrollTo(0, 0)
    if (article) {
      delete preview.dataset.componentPreview
      return
    }
    if (resetTab) resetTabs()
    if (preview.dataset.componentPreview !== id) {
      if (preview.dataset.previewState === 'ready') {
        card.style.setProperty('--previous-width', getComputedStyle(card).maxWidth)
      }
      card.dataset.cat = item.category.toLowerCase()
      preview.dataset.componentPreview = id
    }
    open.hidden = !item.previewUrl
    if (item.previewUrl) open.href = item.previewUrl
    else open.removeAttribute('href')
    previous.disabled = id === ids[0]
    next.disabled = id === ids.at(-1)
    prompt.textContent = [
      `Add ${item.name} from 6owen-ui using ${item.stack || 'shadcn Base UI and Tailwind CSS v4'}.`,
      `npx shadcn@latest add ${location.origin}/${item.registry}`,
      `Usage: ${item.usage}`,
      `Docs: ${location.origin}/detail.html?t=${id}`,
    ].join('\n')
    renderSource(id)
    positionIndicators()
  }

  function move(offset: number) {
    const id = ids[ids.indexOf(current) + offset]
    if (id) select(new URLSearchParams({ t: id }), true, false)
  }
  previous.addEventListener('click', () => move(-1))
  next.addEventListener('click', () => move(1))
  for (const link of document.querySelectorAll<HTMLAnchorElement>('.docs-link, a[data-doc]')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
      event.preventDefault()
      select(new URLSearchParams(link.search), true)
    })
  }
  const promptButton = document.querySelector<HTMLElement>('[data-prompt-target]')!
  promptButton.addEventListener('click', () => copy(promptButton, prompt.textContent))
  for (const button of document.querySelectorAll<HTMLElement>('.detail-code-copy')) {
    const key = button.dataset.copyTarget === 'react' ? 'react' : 'css'
    button.addEventListener('click', () => copy(button, byId[current][key] ?? loadSource(current).then(item => item?.[key])))
  }
  for (const command of document.querySelectorAll<HTMLElement>('[data-registry-install]')) {
    command.textContent = `npx shadcn@latest add ${location.origin}/r/${command.dataset.registryInstall}.json`
  }
  bindScrollFade(sidebar)
  const route = () => select(new URLSearchParams(location.search))
  window.addEventListener('popstate', route)
  route()
}
