/**
 * input: Shelf link labels and localized accessibility copy.
 * output: The imported external-link arrow and label.
 * pos: Home shelf port from vibe-profile / Cali; see CALI_LICENSE.md.
 * Once updated, update this header comment and the folder README.
 */

import { localize } from './cali-locale'
import type { ShelfLocale } from './types'

export function ExternalMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="external-mark"
    >
      <path
        d="M4.60578 11.4267L11.394 4.63847M5.70737 4.66825L11.394 4.63847L11.3642 10.3251"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ExternalLabel({ children, locale = 'zh' }: { children: React.ReactNode; locale?: ShelfLocale }) {
  return (
    <span className="external-label">
      <span className="external-label-text">{children}</span>
      <ExternalMark />
      <span className="sr-only">
        {localize(locale, '（在新标签页中打开）', ' (opens in a new tab)')}
      </span>
    </span>
  )
}
