import { createRoot } from "react-dom/client"
import { DeckSite } from "../../templates/deckclip/components/deck-site"
import { getDeckPage } from "../../templates/deckclip/components/deck-content"

const path = new URLSearchParams(location.search).get("page") ?? "/"
const entry = getDeckPage(path) ?? getDeckPage("/")!
document.documentElement.lang = entry.page.locale === "zh" ? "zh-CN" : "en"
document.documentElement.classList.add("deck-serif-font")
const icon = document.createElement("link")
icon.rel = "icon"
icon.href = "/assets/components/deckclip-media/deck-icon-128-a9aa63f1d.webp"
document.head.append(icon)
createRoot(document.getElementById("root")!).render(<DeckSite {...entry} mode="gallery" />)
