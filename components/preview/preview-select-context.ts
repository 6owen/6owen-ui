import { createContext } from "react"

/** Shared independently of Select so the preview loader does not eagerly import its UI. */
export const PreviewSelectPortalContext = createContext<HTMLElement | null>(null)
