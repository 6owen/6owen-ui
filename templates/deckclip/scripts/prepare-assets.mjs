import { mkdir, readFile, writeFile } from "node:fs/promises"
import { resolve } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const source = new URL("../content/media.json", import.meta.url)
const destination = new URL("../public/assets/components/deckclip-media/", import.meta.url)

export async function prepareDeckAssets(pack = source, target = destination) {
  const directory = target instanceof URL ? fileURLToPath(target) : resolve(target)
  const files = Object.entries(JSON.parse(await readFile(pack, "utf8")))
  if (files.some(([name]) => !/^[\w][\w.-]*\.(?:png|jpe?g|webp|avif|svg|ico|gif|woff2?|mp4|webm)$/i.test(name))) {
    throw new Error("Invalid filename in Deck media pack")
  }
  await mkdir(directory, { recursive: true })
  await Promise.all(files.map(([name, value]) => writeFile(resolve(directory, name), Buffer.from(value, "base64"))))
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  await prepareDeckAssets(process.argv[2], process.argv[3])
}
