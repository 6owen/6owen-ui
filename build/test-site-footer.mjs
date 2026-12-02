import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { JSDOM } from 'jsdom'

const expected = JSON.parse(await readFile('tests/site-footer-links.json', 'utf8'))
const normalize = links => links.map(link => JSON.stringify(link)).sort()
const pages = ['index.html', 'detail.html', 'design-systems.html', 'design-systems/pierre/DESIGN-preview.html']
test('all published pages retain the existing footer links before JavaScript runs', async () => {
  for (const page of pages) {
    const dom = new JSDOM(await readFile(page, 'utf8'))
    const doc = dom.window.document
    const footer = doc.querySelector('[data-site-footer] footer')
    assert.ok(footer?.classList.contains('site-brickyard-footer'), page)
    assert.equal(doc.querySelectorAll('[data-site-footer]').length, 1, page)
    const links = [...footer.querySelectorAll('a')].map(link => ({
      href: link.getAttribute('href') || '', target: link.getAttribute('target') || '',
      rel: link.getAttribute('rel') || '', label: link.textContent.trim(),
    }))
    assert.deepEqual(normalize(links), normalize(expected), `all original labels, URLs, targets and rel values: ${page}`)
    assert.equal(footer.querySelectorAll('nav').length, 2)
    assert.equal(footer.querySelector('[data-brickyard-die]').getAttribute('aria-label'), 'Roll the die to build with 6owen-ui')
    assert.match(footer.querySelector('.brickyard-tagline').textContent, /Components I collect|Collected, studied/)
    assert.ok(footer.querySelector('.site-brickyard-credit').textContent.includes('Curated by'))
    assert.equal(doc.querySelectorAll('script[data-site-footer-asset]').length, 1)
    assert.equal(doc.querySelectorAll('link[data-site-footer-asset]').length, 1)
    assert.match(footer.querySelector('.brickyard-word').textContent, /^6owen-ui$/)
    dom.window.close()
    assert.equal(await readFile(`dist/${page}`, 'utf8'), await readFile(page, 'utf8'), `published page: ${page}`)
  }
})

test('footer generation is stable and the entry defers the interactive component', async () => {
  const before = await Promise.all(pages.map(page => readFile(page, 'utf8')))
  execFileSync(process.execPath, ['build/site-footer.mjs'], { stdio: 'pipe' })
  for (const [index, page] of pages.entries()) assert.equal(await readFile(page, 'utf8'), before[index], page)
  const entry = await readFile('assets/site-footer/footer.js', 'utf8')
  assert.ok(entry.includes('IntersectionObserver'))
  assert.match(entry, /import\(/)
  assert.ok(entry.length < 3000, `bootstrap stays small: ${entry.length} bytes`)
})
