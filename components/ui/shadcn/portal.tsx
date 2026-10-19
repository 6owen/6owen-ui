"use client"

import { createContext, useContext } from "react"

/** Keeps shadcn overlays in their owning theme, including Shadow DOM previews. */
export const OverlayContainerContext = createContext<HTMLElement | null>(null)
export const useOverlayContainer = () => useContext(OverlayContainerContext)
