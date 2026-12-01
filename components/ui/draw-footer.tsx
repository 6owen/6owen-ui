"use client"

import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from "react"
import "./draw-footer.css"

export interface DrawFooterProps extends Omit<ComponentPropsWithoutRef<"footer">, "children"> {
  /** Short brand name drawn across the footer. */
  wordmark?: string
  theme?: "dark" | "light"
}

/** The outlined brand signature at the bottom of Laper's landing page. */
export function DrawFooter({
  wordmark = "Studio",
  theme = "dark",
  className,
  ...props
}: DrawFooterProps) {
  const footerRef = useRef<HTMLElement>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const footer = footerRef.current
    if (!footer || typeof IntersectionObserver === "undefined") {
      setRevealed(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setRevealed(true)
        observer.disconnect()
      }
    }, { rootMargin: "-6% 0px -8% 0px" })
    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  return (
    <footer
      aria-label={wordmark}
      {...props}
      ref={footerRef}
      className={["draw-footer", "landing-draw-scope", className].filter(Boolean).join(" ")}
      data-theme={theme}
      data-revealed={revealed}
    >
      <div className="draw-footer__frame">
        <svg aria-hidden="true" viewBox="0 0 1120 260" preserveAspectRatio="xMidYMax meet">
          <text
            x="560" y="232" textAnchor="middle" fill="transparent"
            strokeWidth="1.25" strokeLinejoin="round"
            fontSize="246" fontWeight="400" letterSpacing="-13"
          >
            {wordmark}
          </text>
        </svg>
      </div>
    </footer>
  )
}

export default DrawFooter
