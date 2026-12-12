import { cp, glob, mkdir, mkdtemp, rename, rm, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { loadCatalog, skillCatalog } from './catalog.mjs'
import { buildComponents } from './components.mjs'
import { buildDesignSystems } from './design-systems.mjs'
import { buildFooter } from './site-footer.mjs'
import { read, writeJson } from './shared.mjs'

async function publishSkill(output, groups) {
  const skill = {
    name: '6owen-ui',
    description: 'Find and integrate React components and page templates from the 6owen-ui registry.',
    files: ['SKILL.md', 'references/catalog.md', 'agents/openai.yaml'],
  }
  const directory = join(output, '.well-known', 'skills')
  const reference = 'skills/6owen-ui/references/catalog.md'
  const markdown = skillCatalog(groups)
  // The GitHub Skills CLI reads this tracked reference without building the site.
  await mkdir('skills/6owen-ui/references', { recursive: true })
  const existing = await read(reference).catch(error => {
    if (error.code !== 'ENOENT') throw error
  })
  if (existing !== markdown) await writeFile(reference, markdown)
  for (const file of skill.files) {
    await cp(join('skills', skill.name, file), join(directory, skill.name, file))
  }
  await writeJson(join(directory, 'index.json'), { skills: [skill] })
}

async function copyStatic(output) {
  // Previous versions generated these folders inside the source tree.
  const generated = new Set([join('assets', 'components'), join('assets', 'site-footer')])
  for (const path of ['assets', 'docs']) {
    await cp(path, join(output, path), {
      recursive: true,
      filter: source => !generated.has(source) && !basename(source).startsWith('.'),
    })
  }
  for (const file of ['robots.txt', 'site.webmanifest']) await cp('site/' + file, join(output, file))
  // Source attributions and licenses referenced by the library documentation.
  for await (const file of glob('components/ui/**/*.{md,txt}')) await cp(file, join(output, file))
}

export async function buildSite(target = 'site') {
  if (!['site', 'components', 'design-systems'].includes(target)) throw new Error(`Unknown build target: ${target}`)
  const staging = await mkdtemp('.dist-')
  const output = join(staging, 'site')
  try {
    // The published folder uses normal directory permissions, unlike the private staging area.
    await mkdir(output)
    await copyStatic(output)
    const shared = {
      ...await buildFooter(output),
      brand: (await read('site/pages/brand.html')).trim(),
      theme: (await read('site/pages/theme.js')).trim(),
    }
    if (target !== 'design-systems') {
      const data = await loadCatalog()
      await buildComponents(output, data, shared)
      await publishSkill(output, data.groups)
      console.log(`Built ${data.catalog.length} component previews and registry items.`)
    }
    if (target !== 'components') await buildDesignSystems(output, shared)

    // A failed compilation leaves the last working site available to the dev server.
    if (target === 'site') {
      await rm('dist', { recursive: true, force: true })
      await rename(output, 'dist')
    } else {
      const folders = target === 'components' ? ['assets/components', 'r'] : ['design-systems']
      for (const name of [...folders, 'assets/site-footer']) await rm(join('dist', name), { recursive: true, force: true })
      await cp(output, 'dist', { recursive: true })
    }
    console.log(`Built ${target} in dist/.`)
  } finally {
    await rm(staging, { recursive: true, force: true })
  }
}

if (import.meta.main) await buildSite(process.argv[2])
