import { join } from "node:path"
import { loadIndex, readPage } from "../scripts/snapshots.mjs"

const reference = join(process.cwd(), "reference")
export const roots = loadIndex(reference)
export const getRexPage = (route: string) => readPage(reference, roots, route)

export function RexSite({ path }: { path: string }) {
  const snapshot = getRexPage(path)
  if (!snapshot) return null
  return <>
    {snapshot.headStyles.map((style, index) => <style key={index} dangerouslySetInnerHTML={{ __html: style }} />)}
    {snapshot.stylesheets.map((name, index) =>
      <link key={name} rel="stylesheet" href={`/rex-assets/${name}`} precedence={`rex-${index}`} />)}
    <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: snapshot.markup }} />
    <script src="/rex-assets/interactions.js" defer />
  </>
}
