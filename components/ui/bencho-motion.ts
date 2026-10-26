// Live accessibility preference shared by the MIT Bencho adaptations.
import { useEffect, useLayoutEffect, useState, type RefObject } from "react"

export function useReducedMotion(explicit = false) {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const read = () => setReduced(media.matches)
    read()
    media.addEventListener("change", read)
    return () => media.removeEventListener("change", read)
  }, [])
  return explicit || reduced
}

export function useElementWidth(ref: RefObject<HTMLElement | null>, fallback: number) {
  const [width, setWidth] = useState(fallback)
  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const read = (next: number) => { if (next > 0) setWidth(next) }
    read(element.clientWidth)
    const observer = new ResizeObserver(entries => {
      if (entries[0]) read(entries[0].contentRect.width)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])
  return width
}
