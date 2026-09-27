import * as React from "react"
import "./fluted-glass.css"

/** Original Vue component: anegelya/fluted-glass. MIT © 2023 Anatolii Nehelia. */
export type FlutedGlassType = "fluted" | "cross" | "romb" | "circle"

export interface FlutedGlassProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Select the original linear, crossed, diamond or concentric glass pattern. */
  type?: FlutedGlassType
  /** Linear gradient angle in degrees. Defaults to 45 for romb, otherwise 90. */
  angle?: number
}

function createGroove(type: FlutedGlassType, angle: number) {
  const gradient = type === "circle" ? "repeating-radial-gradient(circle at 50%" : `repeating-linear-gradient(${angle}deg`
  return `${gradient}, black 0px, black 1px, transparent 3px, transparent 6px)`
}

function createDiffusion(type: FlutedGlassType, angle: number) {
  const gradient = type === "circle" ? "repeating-radial-gradient(circle at 50%" : `repeating-linear-gradient(${angle}deg`
  return `${gradient}, transparent 0px, transparent 3px, black 4px, black 5px, transparent 6px)`
}

/** A translucent glass surface. Place imagery behind it and clear content inside it. */
export const FlutedGlass = React.forwardRef<HTMLDivElement, FlutedGlassProps>(
  ({ type = "fluted", angle, className, children, ...props }, ref) => {
    const defaultAngle = type === "romb" ? 45 : 90
    const resolvedAngle = angle !== undefined && Number.isFinite(angle) ? angle : defaultAngle
    const grooves = [createGroove(type, resolvedAngle)]

    // Preserve upstream's two identical radial masks for the circle variant too.
    if (type !== "fluted") grooves.push(createGroove(type, resolvedAngle + 90))

    const grooveMask = grooves.join(", ")
    const diffusionMask = createDiffusion(type, resolvedAngle)

    return (
      <div
        ref={ref}
        data-slot="fluted-glass"
        data-glass-type={type}
        className={["fluted-glass", className].filter(Boolean).join(" ")}
        {...props}
      >
        <div aria-hidden="true" className="fluted-glass__base" />
        <div
          aria-hidden="true"
          className="fluted-glass__grooves"
          style={{ maskImage: grooveMask, WebkitMaskImage: grooveMask }}
        />
        <div
          aria-hidden="true"
          className="fluted-glass__diffusion"
          style={{ maskImage: diffusionMask, WebkitMaskImage: diffusionMask }}
        />
        <div
          className="fluted-glass__content"
          aria-hidden={children == null ? true : undefined}
          data-empty={children == null ? "" : undefined}
        >
          {children}
        </div>
      </div>
    )
  }
)

FlutedGlass.displayName = "FlutedGlass"

export default FlutedGlass
