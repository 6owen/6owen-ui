import express from 'express'
import { join } from 'node:path'
import { pipeline } from 'node:stream/promises'
import catalog from './source/media/catalog.json' with { type: 'json' }
import visitors from './visitors.json' with { type: 'json' }
import { restore } from './prepare.mjs'

const tracks = new Set(catalog.albums.flatMap(({ audio, tracks }) => tracks.flatMap(({ id }) =>
  Object.values(audio).map(codec => id + (codec === 'mp3' ? '.mp3' : `.${codec}.m4a`))
)))

// The player uses Web Audio and an ALAC worker, both of which need same-origin streams.
// Only pass through byte ranges for the exact tracks listed in the copied catalog.
export async function streamTrack(req, res) {
  const { file } = req.params
  if (!tracks.has(file)) return res.sendStatus(404)
  const range = req.headers.range
  if (range && !/^bytes=(?:\d+-\d*|-\d+)$/.test(range)) return res.sendStatus(416)
  const controller = new AbortController()
  res.on('close', () => controller.abort())
  try {
    const upstream = await fetch(`https://zhuang.bi/api/audio/${file}`, {
      method: req.method, headers: range ? { range } : {}, redirect: 'error',
      signal: controller.signal,
    })
    if (!upstream.ok) {
      await upstream.body?.cancel()
      return res.sendStatus(upstream.status)
    }
    res.status(upstream.status)
    for (const name of ['accept-ranges', 'content-range', 'content-length', 'content-type', 'cache-control']) {
      const value = upstream.headers.get(name)
      if (value) res.set(name, value)
    }
    if (upstream.body) await pipeline(upstream.body, res)
    else res.end()
  } catch {
    if (!res.headersSent && !res.destroyed) res.sendStatus(502)
    else res.destroy()
  }
}

if (import.meta.main) {
  const directory = join(import.meta.dirname, 'dist')
  await restore(directory)
  const app = express()
  app.use(express.static(directory))
  app.get('/api/audio/:file', streamTrack)
  app.get(['/api/visit', '/api/visitors'], (_, res) => res.json(visitors))
  const server = app.listen(Number(process.env.PORT ?? 0), '127.0.0.1', () =>
    console.log(`李志的 CD 机 http://127.0.0.1:${server.address().port}/?astra`))
}
