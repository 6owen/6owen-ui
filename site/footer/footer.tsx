import { BrickyardFooter } from "../../components/ui/brickyard-footer"
import content from "./footer-content.json"
import "./footer.css"

export function SiteFooter({ tagline = content.tagline }: { tagline?: string }) {
  return <BrickyardFooter id="site-footer" className="site-brickyard-footer" role="contentinfo" brandName={content.brandName}
    brandHref={content.brandHref} tagline={tagline} groups={content.groups}>
    <p className="site-brickyard-credit">Curated by <a href="https://github.com/6owen" target="_blank" rel="noopener noreferrer">6owen</a></p>
  </BrickyardFooter>
}
