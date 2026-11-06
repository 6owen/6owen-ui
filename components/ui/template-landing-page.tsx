"use client"

import { CrommaHeader, CrommaFooter } from "./template-landing-page/chrome"
import { CrommaInteractions } from "./template-landing-page/interactions"
import { mainHtml } from "./template-landing-page/content"
import "./template-landing-page.css"

/** A complete page with document-level styles. Mount once on its own route. */
export function TemplateLandingPage() {
  return (
    <div className="cromma-page">
      <CrommaHeader />
      <main id="template-main" className="relative z-10" dangerouslySetInnerHTML={{ __html: mainHtml }} />
      <CrommaFooter />
      <CrommaInteractions />
    </div>
  )
}
