import type { ReactNode } from "react"
import "./globals.css"

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" className="deck-serif-font"><body>{children}</body></html>
}
