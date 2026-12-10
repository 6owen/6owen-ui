import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"
import { createGunzip } from "node:zlib"
import { fileURLToPath } from "node:url"
import { loadIndex, readPage } from "./snapshots.mjs"

const templateRoot = fileURLToPath(new URL("../", import.meta.url))
const reference = join(templateRoot, "reference")
const roots = loadIndex(reference)

const [packArg, targetArg] = process.argv.slice(2)
const archive = resolve(packArg ?? join(reference, "media.json.gz.b64"))
const target = resolve(targetArg ?? join(templateRoot, "public"))
const assetDir = join(target, "rex-assets")
const prefix = targetArg ? "/assets/components/rex-site" : ""
const escapeAttribute = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char])

async function unpackAssets() {
  await rm(assetDir, { recursive: true, force: true })
  await mkdir(assetDir, { recursive: true })

  const compressed = Buffer.from(await readFile(archive, "ascii"), "base64")
  const chunks = []
  const inflate = createGunzip()
  inflate.end(compressed)
  for await (const chunk of inflate) chunks.push(chunk)

  const files = JSON.parse(Buffer.concat(chunks).toString("utf8"))
  for (const [name, contents] of Object.entries(files)) {
    if (!/^[a-z0-9][a-z0-9._-]*$/i.test(name)) throw new Error("Invalid Rex media filename")
    await writeFile(join(assetDir, name), Buffer.from(contents, "base64"))
  }
  await cp(join(reference, "styles"), assetDir, { recursive: true })
  await cp(join(templateRoot, "scripts", "interactions.js"), join(assetDir, "interactions.js"))
  const documents = Object.entries(roots.pages).filter(([route]) => route.startsWith("/rex/docs/"))
  const search = documents.map(([route, page]) => ({ title: page.title.replace(/ · Rex Docs$/, ""), href: prefix + route + "/" }))
  await writeFile(join(assetDir, "docs-index.json"), JSON.stringify(search) + "\n")
}

async function writeGalleryPages() {
  for (const route of Object.keys(roots.pages)) {
    const page = readPage(reference, roots, route, prefix)
    const css = page.stylesheets.map(name =>
      `<link rel="stylesheet" href="${prefix}/rex-assets/${escapeAttribute(name)}">`
    ).join("")
    const styles = page.headStyles.map(style => `<style>${style}</style>`).join("")
    const destination = join(target, route, "index.html")
    await mkdir(dirname(destination), { recursive: true })
    await writeFile(destination, `<!doctype html>
<html lang="${escapeAttribute(page.language)}" class="${escapeAttribute(page.htmlClass)}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${escapeAttribute(page.title)}</title><link rel="icon" href="${prefix}/rex-assets/${escapeAttribute(page.icon)}">${styles}${css}
<script src="${prefix}/rex-assets/interactions.js" defer></script></head>
<body class="${escapeAttribute(page.bodyClass)}">${page.markup}</body></html>
`)
  }
  for (const [route, to] of Object.entries(roots.aliases)) {
    const destination = join(target, route, "index.html")
    await mkdir(dirname(destination), { recursive: true })
    const href = escapeAttribute(prefix + to + "/")
    await writeFile(destination, `<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${href}"><a href="${href}">Rex</a>\n`)
  }
}

await unpackAssets()
if (targetArg) await writeGalleryPages()
console.log(`Prepared Rex assets and ${Object.keys(roots.pages).length} page snapshots.`)
