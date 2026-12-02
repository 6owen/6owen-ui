import * as React from "react"
import "./svg-border-bottom-card.css"

/** Original Arc farewell SVG ribbon. Place inside a positioned surface that allows overflow. */
export function SvgBorderBottomEdge() {
  return <div className="svg-border-bottom-edge" data-slot="svg-border-bottom-edge" aria-hidden="true" />
}

/** Dark card with the original repeating white SVG bottom edge and a 48px clear area below. */
export const SvgBorderBottomCard = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<"div">>(
  ({ className, children, ...props }, ref) => (
    <div
      {...props}
      ref={ref}
      data-slot="svg-border-bottom-card"
      className={["svg-border-bottom-card", className].filter(Boolean).join(" ")}
    >
      {children}
      <SvgBorderBottomEdge />
    </div>
  )
)
SvgBorderBottomCard.displayName = "SvgBorderBottomCard"
