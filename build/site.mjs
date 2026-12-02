import { cp, glob, mkdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

await import('./components.mjs')
await import('./design-systems.mjs')
await import('./site-footer.mjs')

// Publish only the active component library, not the repository or upstream demos.
const output = 'dist'
await rm(output, { recursive: true, force: true })
await mkdir(output, { recursive: true })

for (const path of ['index.html', 'detail.html', 'design-systems.html', 'design-systems', 'robots.txt', 'site.webmanifest', 'assets', 'r', 'docs']) {
  await cp(path, join(output, path), {
    recursive: true,
    filter: source => !source.split(/[\\/]/).some(part => part.startsWith('.')),
  })
}

// Keep source attribution and license links used by the component documentation.
for await (const path of glob('components/ui/**/*.md')) {
  const destination = join(output, path)
  await mkdir(dirname(destination), { recursive: true })
  await cp(path, destination)
}

// The Skills CLI discovers multi-file skills from this index at the site origin.
const skill = {
  name: '6owen-ui',
  description: 'Find and integrate React components and page templates from the 6owen-ui registry.',
  files: ['SKILL.md', 'references/catalog.md', 'agents/openai.yaml'],
}
const discoveryDir = join(output, '.well-known', 'skills')
for (const file of skill.files) {
  const destination = join(discoveryDir, skill.name, file)
  await mkdir(dirname(destination), { recursive: true })
  await cp(join('skills', skill.name, file), destination)
}
await writeFile(join(discoveryDir, 'index.json'), JSON.stringify({ skills: [skill] }, null, 2) + '\n')

console.log(`Static site ready in ${output}/.`)
