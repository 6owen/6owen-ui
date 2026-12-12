import { writeFile } from 'node:fs/promises'
import { bundle, escape, fill, read, version } from './shared.mjs'
import { buildRegistry } from './catalog.mjs'
import { buildPreviews } from './previews.mjs'

const slug = label => label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const copyIcon = `<svg class="icon-copy" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
  <svg class="icon-check" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`

function card({ id, title, description, category, subcategory, sequence }) {
  const sub = subcategory ? ` data-subcategory="${escape(subcategory)}" data-subcat="${slug(subcategory)}"` : ''
  return `<article class="card" data-proto-card tabindex="0" data-category="${escape(category)}" data-cat="${slug(category)}"${sub} data-seq="${sequence}">
    <div class="card-stage"><div data-component-preview="${id}" data-compact></div></div>
    <div class="card-meta"><div class="card-title">${escape(title)}</div><div class="card-subtitle">${escape(description)}</div></div>
    <button type="button" class="card-copy" aria-label="Copy ${escape(title)} code" data-copy-key="${id}">${copyIcon}</button>
  </article>`
}

function subfilters(category, items) {
  const labels = [...new Set(items.map(item => item.subcategory).filter(Boolean))]
  if (!labels.length) return ''
  const all = category === 'Template' ? 'All templates' : 'All backgrounds'
  const buttons = [all, ...labels].map((label, index) =>
    `<button type="button" class="cards-subfilter" data-subfilter="${index ? slug(label) : 'all'}" aria-pressed="${!index}">${escape(label)}</button>`)
  return `<div class="cards-subfilters" id="${slug(category)}-filters" data-subfilters-for="${slug(category)}" role="group" aria-label="${escape(category)} type" hidden>
    ${buttons.join('\n    ')}
  </div>`
}

function home({ groups, display }) {
  const [first, ...rest] = groups.keys()
  const filters = [first, 'All', ...rest].map(label =>
    `<button type="button" class="cards-filter" data-filter="${slug(label)}" data-active="${label === 'All'}" role="tab" aria-selected="${label === 'All'}"><span class="cards-filter-label">${escape(label)}</span></button>`)
  return {
    filters: filters.join('\n'),
    subfilters: ['Template', 'Background'].map(name => subfilters(name, groups.get(name) ?? [])).join('\n'),
    cards: display.map(card).join('\n'),
  }
}

function navigation([category, items]) {
  const subgroups = Map.groupBy(items, item => item.subcategory)
  const children = [...subgroups].map(([label, entries]) => {
    const links = entries.map(({ id, title }) =>
      `<a class="docs-link" href="?t=${id}" data-slug="${id}"><span class="docs-link-label">${escape(title)}</span></a>`).join('\n')
    return label ? `<div class="docs-subcategory"><div class="docs-subcategory-title">${escape(label)}</div>${links}</div>` : links
  })
  return `<div class="docs-category">
    <div class="docs-category-title">${escape(category)}</div>
    <div class="docs-category-items">${children.join('\n')}</div>
  </div>`
}

function install({ id, title, exportName, component, usage, setup, source }) {
  const path = component.replace(/\.tsx$/, '')
  const example = path.startsWith('components/') ? `import { ${exportName} } from "@/${path}"` : null
  return `<div class="skill-section">
    <h2 class="skill-section-title">${escape(title)}</h2>
    <div class="skill-command"><div class="skill-code-row"><code data-registry-install="${id}">npx shadcn@latest add https://6owen-ui.netlify.app/r/${id}.json</code></div></div>
    ${example ? `<p class="skill-section-note"><code>${escape(example)}</code></p>` : ''}
    <p class="skill-section-note"><code>${escape(usage)}</code></p>
    ${setup ? `<p class="skill-section-note">${escape(setup)}</p>` : ''}
    <p class="skill-section-note"><a href="?t=${id}">Preview and source code</a> · <a href="${escape(source)}" target="_blank" rel="noreferrer">Original reference</a></p>
  </div>`
}

function detail({ groups, display }) {
  return {
    firstTitle: escape(display[0].title),
    firstDescription: escape(display[0].description),
    navigation: [...groups].map(navigation).join('\n'),
    install: display.map(install).join('\n'),
    codePanels: ['CSS', 'React'].map(label => {
      const key = label.toLowerCase()
      return `<div class="detail-panel" id="panel-${key}" role="tabpanel" aria-labelledby="tab-${key}" data-detail-panel="${key}" hidden>
        <div class="detail-code"><div class="detail-code-scroll"><pre><code id="detail-${key}"></code></pre></div></div>
        <button type="button" class="detail-code-copy card-copy" data-copy-target="${key}" aria-label="Copy ${label}">${copyIcon}</button>
      </div>`
    }).join('\n'),
  }
}

export async function buildComponents(output, data, shared) {
  const assets = output + '/assets'
  await Promise.all([
    buildRegistry(output, data),
    buildPreviews(output, data.catalog),
    bundle({ entryPoints: ['site/scripts/main.ts'], outfile: assets + '/site.js', external: ['/assets/*'] }),
  ])
  const layout = await read('site/pages/layout.html')
  const values = {
    ...shared,
    styleVersion: await version(assets + '/site.css'),
    scriptVersion: await version(assets + '/site.js'),
    previewVersion: await version(assets + '/components/preview.js'),
    catalogVersion: await version(assets + '/components/catalog.js'),
  }
  const index = fill(await read('site/pages/home.html'), home(data))
  const details = fill(await read('site/pages/detail.html'), detail(data))
  await writeFile(`${output}/index.html`, fill(layout, {
    ...values, bodyClass: 'is-home', title: '6owen-ui — React component collection', content: index,
  }))
  await writeFile(`${output}/detail.html`, fill(layout, {
    ...values, bodyClass: 'is-detail', title: 'Components — 6owen-ui', content: details,
  }))
}
