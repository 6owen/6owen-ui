import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, mkdir, writeFile, rm } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import { build } from 'esbuild'
import { render, fireEvent, act, cleanup } from '@testing-library/react'
import { TemplateLandingPage } from '../components/ui/template-landing-page'
import copy from '../components/ui/template-landing-page/copy.json'

test('the installed page keeps its content and demo input behavior without a server', () => {
  const view = render(<TemplateLandingPage />)
  try {
    assert.equal(view.container.querySelectorAll('.cromma-page > header').length, 1)
    assert.equal(view.container.querySelectorAll('.cromma-page > footer').length, 1)
    assert.equal(view.container.querySelectorAll('.conversation-loop').length, 4)
    const input = view.container.querySelector<HTMLTextAreaElement>('#cromma-username')!
    const send = view.container.querySelector<HTMLButtonElement>('[data-cromma-send]')!
    const notice = view.container.querySelector<HTMLElement>('[role="status"]')!
    assert.equal(send.disabled, true)
    fireEvent.input(input, { target: { value: '制作一个排班应用' } })
    assert.equal(send.disabled, false)
    fireEvent.keyDown(input, { key: 'Enter', isComposing: true })
    assert.equal(notice.hidden, true, 'IME confirmation must not submit the input')
    fireEvent.click(send)
    assert.equal(notice.hidden, false)
    assert.equal(notice.textContent, copy.nav.comingSoon)
    fireEvent.input(input, { target: { value: '  ' } })
    assert.equal(send.disabled, true)
    for (const image of view.container.querySelectorAll('img')) {
      assert.match(image.getAttribute('src') || '', /^data:image\//, 'installed images must not rely on the gallery server')
    }
  } finally { cleanup() }
})

test('Maker selection, keyboard navigation, pause and remount keep independent state', () => {
  let view = render(<TemplateLandingPage />)
  try {
    const maker = view.container.querySelector<HTMLElement>('.network-maker-section')!
    const cafe = maker.querySelector<HTMLButtonElement>('[data-value="cafe"]')!
    fireEvent.click(cafe)
    assert.equal(cafe.getAttribute('aria-selected'), 'true')
    assert.ok(maker.querySelector('.conversation-loop-track')!.textContent!.includes(copy.apps.cafe.ask))
    fireEvent.keyDown(cafe, { key: 'ArrowRight' })
    assert.equal(maker.querySelector('[data-value="fitness"]')!.getAttribute('aria-selected'), 'true')
    const pause = maker.querySelector<HTMLButtonElement>('.conversation-loop-heading button[aria-pressed]')!
    fireEvent.click(pause)
    assert.equal(pause.getAttribute('aria-pressed'), 'true')
    assert.equal(pause.getAttribute('aria-label'), copy.network.play)
    cleanup()
    assert.equal(document.querySelectorAll('[data-bubble-surface]').length, 0)
    act(() => document.dispatchEvent(new Event('cromma:messages')))
    view = render(<TemplateLandingPage />)
    assert.equal(view.container.querySelector('.network-maker-controls [aria-selected="true"]')!.getAttribute('data-value'), 'florist')
    assert.equal(view.container.querySelector('.network-maker-section .conversation-loop-heading button[aria-pressed]')!.getAttribute('aria-pressed'), 'false')
  } finally { cleanup() }
})

test('registry source reconstructs and compiles independently with local media', async () => {
  const registry = JSON.parse(await readFile('r/template-landing-page.json', 'utf8'))
  const temp = resolve('node_modules/.cache/template-landing-page-install')
  await rm(temp, { recursive: true, force: true })
  try {
    for (const file of registry.files) {
      assert.equal(file.content, await readFile(file.path, 'utf8'), `${file.path} registry must match source`)
      const destination = resolve(temp, file.target.replace(/^~\//, ''))
      await mkdir(dirname(destination), { recursive: true })
      await writeFile(destination, file.content)
    }
    const result = await build({ entryPoints: [resolve(temp, 'components/ui/template-landing-page.tsx')], write: false, bundle: true, packages: 'external', platform: 'browser', jsx: 'automatic', loader: { '.css': 'empty' } })
    assert.ok(result.outputFiles[0].text.includes('data:image/webp;base64,'))
    assert.ok(!result.outputFiles[0].text.includes('next/'))
    await writeFile(resolve(temp, 'input.css'), '@import "tailwindcss" source(none);\n@import "./components/ui/template-landing-page.css";\n')
    execFileSync(process.execPath, [resolve('node_modules/@tailwindcss/cli/dist/index.mjs'), '-i', resolve(temp, 'input.css'), '-o', resolve(temp, 'output.css'), '--minify'], { stdio: 'pipe' })
    const css = await readFile(resolve(temp, 'output.css'), 'utf8')
    assert.ok(css.includes('data:font/woff2;base64,'))
    assert.ok(css.includes('.network-maker-section'))
    assert.ok(!css.includes('/cromma/'), 'font must be portable outside the gallery')
    const preview = await readFile('assets/components/template-landing-page.html', 'utf8')
    for (const url of preview.matchAll(/(?:src|href)="\.\/([^"?]+)/g)) {
      assert.ok((await readFile(`assets/components/${url[1]}`)).length > 0)
    }
  } finally { await rm(temp, { recursive: true, force: true }) }
})
