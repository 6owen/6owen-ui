import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getRexPage, RexSite, roots } from "../../components/rex-site"

type PageProps = { params: Promise<{ segments?: string[] }> }

export const dynamicParams = false

export function generateStaticParams() {
  return [...Object.keys(roots.pages), ...Object.keys(roots.aliases)].map(path => ({ segments: path.split("/").filter(Boolean) }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { segments = [] } = await params
  const page = getRexPage("/" + segments.join("/"))
  return page ? { title: page.title, icons: { icon: "/rex-assets/" + page.icon } } : {}
}

export default async function Page({ params }: PageProps) {
  const { segments = [] } = await params
  const path = "/" + segments.join("/")
  if (!roots.pages[path] && !roots.aliases[path]) notFound()
  return <RexSite path={path} />
}
