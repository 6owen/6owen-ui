/**
 * input: The imported shelf components' bilingual labels.
 * output: Chinese labels matching the Postly interface.
 * pos: App-local language adapter for the original shelf components.
 * Once updated, update this header comment and the folder README.
 */

import type { ReactNode } from 'react'

export function useLocale(): 'zh' | 'en' {
  return 'zh'
}

export function localize<T>(locale: 'zh' | 'en', zh: T, en: T): T {
  return locale === 'zh' ? zh : en
}

export function T({ zh }: { zh: ReactNode; en: ReactNode }) {
  return <>{zh}</>
}
