import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { once } from 'node:events'
import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { test } from 'node:test'
import express from 'express'
import { hash, read, readJson } from '../build/shared.mjs'
import { streamTrack } from '../templates/lizhi-cd/server.mjs'
import { installBlock } from './install.mjs'

test('the installed CD player restores the original offline manifest and every versioned asset', async t => {
  const root = join(await installBlock(t, 'lizhi-cd-template'), 'templates/lizhi-cd')
  execFileSync(process.execPath, ['prepare.mjs'], { cwd: root })
  const dir = join(root, 'dist')
  const worker = await read(join(dir, 'sw.js'))
  const files = JSON.parse(worker.match(/self\.files=(\[.*?\]);/)[1])
  assert.equal(files.length, 50)
  for (const file of files) {
    const [path, digest] = file.split('?v=')
    const bytes = await readFile(join(dir, path === '/' ? 'index.html' : path))
    if (digest) assert.equal(hash(bytes), digest, file)
    else assert.deepEqual(bytes, await readFile(join(root, 'source', path === '/' ? 'index.html' : path)))
  }
  assert.equal(hash(await readFile(join(dir, 'media/player.jpg'))), '28dfd41f1f7a')
  assert.equal((await readdir(join(dir, 'media/effects'))).length, 7)
  const { albums } = await readJson(join(dir, 'media/catalog.json'))
  assert.equal(albums.length, 21)
  assert.equal(albums.flatMap(album => album.tracks).length, 269)
})

test('the gallery confines the CD player to its own directory without music preloads or a root worker', async () => {
  const dir = 'dist/assets/components/lizhi-cd'
  const html = await read(dir + '-template.html')
  assert.match(html, /<base href="\.\/lizhi-cd\/">/)
  const script = await read(join(dir, html.match(/<script type="module" crossorigin src="([^"]+)"/)[1]))
  assert.match(script, /preload:`none`,input:null/)
  assert.doesNotMatch(script, /serviceWorker\.register/)
  assert.doesNotMatch(script, /`\/(?:api|media|assets)\//)
  assert.deepEqual(await readJson(join(dir, 'visitors.json')), await readJson('templates/lizhi-cd/visitors.json'))
  assert.ok(!(await readdir(dir)).includes('sw.js'))
  const { albums } = await readJson(join(dir, 'media/catalog.json'))
  for (const { artwork } of albums) {
    assert.match(artwork.cover, /^\.\/media\/covers\//)
    assert.ok((await readFile(join(dir, artwork.cover))).length)
  }
})

test('the local player only forwards catalogued audio and the requested byte range', async t => {
  const app = express()
  app.get('/api/audio/:file', streamTrack)
  const server = app.listen(0, '127.0.0.1')
  t.after(() => server.close())
  await once(server, 'listening')
  const url = `http://127.0.0.1:${server.address().port}/api/audio/`
  const request = globalThis.fetch
  const upstream = t.mock.method(globalThis, 'fetch', async (url, { headers, redirect }) => {
    assert.equal(url, 'https://zhuang.bi/api/audio/cd01-t01.aac.m4a')
    assert.deepEqual(headers, { range: 'bytes=1-3' })
    assert.equal(redirect, 'error')
    return new Response('abc', { status: 206, headers: { 'Content-Range': 'bytes 1-3/10', 'Content-Type': 'audio/mp4' } })
  })
  assert.equal((await request(url + 'cd99-t01.aac.m4a')).status, 404)
  assert.equal((await request(url + 'cd01-t01.aac.m4a', { headers: { range: 'bytes=-' } })).status, 416)
  const res = await request(url + 'cd01-t01.aac.m4a', { headers: { range: 'bytes=1-3', cookie: 'private=1' } })
  assert.equal(res.status, 206)
  assert.equal(res.headers.get('content-range'), 'bytes 1-3/10')
  assert.equal(await res.text(), 'abc')
  assert.equal(upstream.mock.callCount(), 1)
})
