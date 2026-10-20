"use client"

import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type HTMLAttributes } from "react"
import { createMetalBadge, type MetalBadgeFinish } from "./metal-badge/runtime"
import "./metal-badge.css"
export type { MetalBadgeFinish } from "./metal-badge/runtime"

export interface MetalBadgeHandle { resetView(): void }
export interface MetalBadgeProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onError"> {
  svg: string
  title?: string
  finish?: MetalBadgeFinish
  roughness?: number
  autoRotate?: boolean
  onError?(error: Error): void
}

/** Adapted from china-university SchoolMedalPreview. See metal-badge/SOURCES.md. */
export const MetalBadge = forwardRef<MetalBadgeHandle, MetalBadgeProps>(function MetalBadge(
  { svg, title = "Metal badge", finish = "original", roughness = 0.28, autoRotate = true, onError, className, ...props }, ref,
) {
  const container = useRef<HTMLDivElement>(null)
  const viewer = useRef<ReturnType<typeof createMetalBadge> | null>(null)
  const latest = useRef({ finish, roughness, autoRotate, title, onError })
  latest.current = { finish, roughness, autoRotate, title, onError }
  const [error, setError] = useState("")
  useImperativeHandle(ref, () => ({ resetView: () => viewer.current?.resetView() }), [])
  useEffect(() => () => { viewer.current?.destroy(); viewer.current = null }, [])
  useEffect(() => {
    if (!container.current) return
    const failed = (cause: unknown) => {
      const problem = cause instanceof Error ? cause : new Error(String(cause))
      viewer.current?.setOptions({ ...latest.current, autoRotate: false })
      setError(problem.message)
      latest.current.onError?.(problem)
    }
    try {
      if (viewer.current) viewer.current.setSvg(svg)
      else viewer.current = createMetalBadge(container.current, svg, latest.current, failed)
      viewer.current.setOptions(latest.current)
      viewer.current.setTitle(latest.current.title)
      setError("")
    } catch (cause) { failed(cause) }
  }, [svg])
  useEffect(() => {
    viewer.current?.setOptions({ finish, roughness, autoRotate: autoRotate && !error })
    viewer.current?.setTitle(title)
  }, [finish, roughness, autoRotate, title, error])
  return <div {...props} className={["metal-badge", className].filter(Boolean).join(" ")} data-status={error ? "error" : "ready"}>
    <div className="metal-badge__canvas" ref={container} />
    {error && <p className="metal-badge__error" role="alert">{error}</p>}
  </div>
})

export default MetalBadge
