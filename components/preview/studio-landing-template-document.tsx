import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"
import { StudioLandingTemplate } from "../ui/studio-landing-template"

const root = createRoot(document.getElementById("root")!)
// Install section anchors before resolving a direct link into the standalone preview.
flushSync(() => root.render(<StudioLandingTemplate />))
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
window.addEventListener("pagehide", event => {
  if (!event.persisted) root.unmount()
})
