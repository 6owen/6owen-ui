import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { DeckSite } from "../../components/deck-site"
import { getDeckPage, pagePaths } from "../../components/deck-content"

type Route = { params: Promise<{ segments?: string[] }> }

export function generateStaticParams() {
  return pagePaths.map(path => ({ segments: path.split("/").filter(Boolean) }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Route): Promise<Metadata> {
  const { segments = [] } = await params
  const page = getDeckPage("/" + segments.join("/"))
  return page ? { title: page.page.title, description: page.page.description, icons: { icon: "/assets/components/deckclip-media/deck-icon-128-a9aa63f1d.webp" }, robots: { index: false } } : {}
}

export default async function Page({ params }: Route) {
  const { segments = [] } = await params
  const data = getDeckPage("/" + segments.join("/"))
  if (!data) notFound()
  return <DeckSite {...data} />
}
