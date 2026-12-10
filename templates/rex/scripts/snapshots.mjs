import { readFileSync } from "node:fs"
import { join } from "node:path"

export function loadIndex(reference) {
  return JSON.parse(readFileSync(join(reference, "index.json"), "utf8"))
}

export function readPage(reference, roots, route, prefix = "") {
  const snapshot = roots.pages[roots.aliases[route] ?? route]
  if (!snapshot) return
  const remap = html => html.replaceAll("__REX_ASSET__/", prefix + "/rex-assets/")
    .replaceAll("__REX_PAGE__", prefix)
  return {
    ...snapshot,
    markup: remap(readFileSync(join(reference, snapshot.file), "utf8")),
    headStyles: snapshot.headStyles.map(remap),
  }
}
