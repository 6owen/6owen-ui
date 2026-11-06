import { createRoot } from "react-dom/client"
import { TemplateLandingPage } from "../ui/template-landing-page"

const root = createRoot(document.getElementById("root")!)
root.render(<TemplateLandingPage />)

window.addEventListener("pagehide", event => {
  if (!event.persisted) root.unmount()
})
