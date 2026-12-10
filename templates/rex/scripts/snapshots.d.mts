type Snapshot = {
  title: string
  file: string
  language: string
  bodyClass: string
  htmlClass: string
  stylesheets: string[]
  headStyles: string[]
  icon: string
}

type Index = {
  pages: Record<string, Snapshot>
  aliases: Record<string, string>
}

export function loadIndex(reference: string): Index
export function readPage(reference: string, roots: Index, route: string, prefix?: string): (Snapshot & { markup: string }) | undefined
