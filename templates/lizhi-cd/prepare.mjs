import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

const media = new URL('./media.json', import.meta.url)
const source = new URL('./source/', import.meta.url)

export async function restore(directory, pack = media) {
  await cp(source, directory, { recursive: true })
  const files = JSON.parse(await readFile(pack, 'utf8'))
  await Promise.all(Object.entries(files).map(async ([path, data]) => {
    if (!/^(?:[\w-]+\/)*[\w-]+\.(?:ico|jpg|png|wav|webp)$/.test(path)) throw new Error(`Invalid CD asset: ${path}`)
    const file = join(directory, path)
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, Buffer.from(data, 'base64'))
  }))
}

// Only the gallery copy runs below a shared origin. Keep the upstream files untouched.
async function preparePreview(directory, pack) {
  await restore(directory, pack)
  await cp(new URL('./visitors.json', import.meta.url), join(directory, 'visitors.json'))
  async function edit(path, replacements) {
    const file = join(directory, path)
    let text = await readFile(file, 'utf8')
    for (const [from, to] of replacements) {
      const updated = text.replaceAll(from, to)
      if (updated === text) throw new Error(`Unexpected CD template revision in ${path}: ${from}`)
      text = updated
    }
    await writeFile(file, text)
  }
  await edit('index.html', [['href="/', 'href="./'], ['src="/', 'src="./']])
  await edit('manifest.webmanifest', [['"/', '"./']])
  await edit('media/catalog.json', [['"/media/', '"./media/']])
  await edit('assets/index-Cp19RGpE.css', [['url(/media/', 'url(../media/']])
  await edit('assets/ContactDialog-Dh6qiaLC.js', [
    ['`/media/', '`./media/'],
    ['`/api/contact`', '`./api/contact`'],
  ])
  await edit('assets/index-9ASE4ylj.js', [
    ['Re=function(e){return`/`+e}', 'Re=e=>new URL(e,document.baseURI).href'],
    ['`/media/', '`./media/'],
    ['`/assets/alac.worker-', '`./alac.worker-'],
    ['`/api/audio/`', 'new URL("api/audio/",document.baseURI).href'],
    ['`/api/visitors`', '`./visitors.json`'],
    ['`/api/visit', '`./visitors.json'],
    // A gallery card must not fetch music, resume playback or install a site-wide worker.
    ['preload:`auto`,input:null', 'preload:`none`,input:null'],
    ['t&&navigator.onLine&&jo()', 't&&window===window.top&&navigator.onLine&&jo()'],
    [/,`serviceWorker`in navigator&&window\.addEventListener\(`load`,[^;]+(?=;export\{)/g, ''],
  ])
  await rm(join(directory, 'sw.js'))
}

if (import.meta.main) {
  const [pack, directory] = process.argv.slice(2)
  if (directory) await preparePreview(directory, pack)
  else await restore(join(import.meta.dirname, 'dist'))
}
