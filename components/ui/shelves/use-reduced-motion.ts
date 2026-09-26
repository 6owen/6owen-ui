/**
 * input: The browser's prefers-reduced-motion media query.
 * output: A reactive motion preference with a stable server fallback.
 * pos: Home shelf browser adapter without an animation library dependency.
 * Once updated, update this header comment and the folder README.
 */

import { useSyncExternalStore } from 'react'

const query = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}
