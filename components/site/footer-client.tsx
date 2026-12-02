import { hydrateRoot } from "react-dom/client"
import { SiteFooter } from "./footer"

export function hydrateSiteFooter(host: HTMLElement) {
  const root = hydrateRoot(host, <SiteFooter tagline={host.dataset.siteFooterTagline} />)
  return () => root.unmount()
}
