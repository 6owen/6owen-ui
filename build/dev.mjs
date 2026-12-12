import { spawn } from 'node:child_process'
import { watch } from 'node:fs'
import express from 'express'
import { streamTrack } from '../templates/lizhi-cd/server.mjs'

const port = Number(process.env.PORT ?? 4173)
const host = '127.0.0.1'
const app = express()
app.use('/.well-known', express.static('dist/.well-known'))
app.use(express.static('dist'))
app.get('/assets/components/lizhi-cd/api/audio/:file', streamTrack)

// Use a fresh process for each build so edits to the build scripts also take effect.
let building = false
let queued = false
let timer
function rebuild() {
  if (building) {
    queued = true
    return
  }
  building = true
  spawn(process.execPath, ['build/site.mjs'], { stdio: 'inherit' }).once('exit', code => {
    building = false
    if (code) console.error('Build failed. Watching for changes…')
    else console.log(`6owen-ui preview at http://${host}:${server.address().port}/`)
    if (queued) {
      queued = false
      rebuild()
    }
  })
}

function schedule() {
  clearTimeout(timer)
  timer = setTimeout(rebuild, 150)
}

const sources = [
  'assets', 'build', 'components', 'design-systems', 'docs', 'site', 'skills/6owen-ui',
  'templates/deckclip/app', 'templates/deckclip/components', 'templates/deckclip/content', 'templates/deckclip/scripts',
  'templates/lizhi-cd/source',
]
for (const path of sources) {
  watch(path, { recursive: true }, (_, file) => {
    if (!file || file.startsWith('.') || file === 'references/catalog.md') return
    schedule()
  })
}
// Include registry config files without recursing into Next.js output or installed dependencies.
watch('templates/deckclip', (_, file) => {
  if (file === '.gitignore' || /\.(json|mjs)$/.test(file)) schedule()
})
watch('templates/lizhi-cd', (_, file) => {
  if (/\.(json|mjs|tsx)$/.test(file)) schedule()
})
watch('.', (_, file) => {
  if (file === 'tsconfig.json') schedule()
})
const server = app.listen(port, host, error => {
  if (error) {
    console.error(error.code === 'EADDRINUSE'
      ? `6owen-ui could not start. ${host}:${port} is already in use. Set PORT to use a different port.`
      : error)
    process.exit(1)
  }
  rebuild()
})
