"use client"

import { forwardRef, useId, useMemo, useState } from "react"
import type { ComponentPropsWithoutRef } from "react"
import "./cromma-avatar.css"

export type CrommaAvatarProps = Omit<ComponentPropsWithoutRef<"span">, "children"> & {
  src?: string
  name?: string
  alt?: string
  kind?: "person" | "bot"
  /** Original nominal size: the rendered height is size + 4px. */
  size?: number
  loading?: boolean
}
type Rect = { x: number; y: number; width: number; height: number }
const round = (value: number) => +value.toFixed(2)
const token = (name: string) => `var(--cromma-avatar-${name})`
const url = (id: string) => `url(#${id})`
const inset = (box: Rect, amount: number): Rect => ({ x: box.x + amount, y: box.y + amount, width: box.width - amount * 2, height: box.height - amount * 2 })

/** Original exponent-4.5 superellipse, sampled into 128 cubic segments. */
function outline({ x, y, width, height }: Rect) {
  const rx = width / 2, ry = height / 2
  if (rx <= 0 || ry <= 0) return ""
  const points = Array.from({ length: 128 }, (_, index) => {
    const angle = index / 128 * 2 * Math.PI
    const cos = Math.cos(angle), sin = Math.sin(angle)
    const radius = 1 / ((Math.abs(cos) / rx) ** 4.5 + (Math.abs(sin) / ry) ** 4.5) ** (1 / 4.5)
    return [x + rx + radius * cos, y + ry + radius * sin]
  })
  let d = `M${round(points[0][0])} ${round(points[0][1])}`
  for (let index = 0; index < 128; index++) {
    const previous = points[(index + 127) % 128], point = points[index], next = points[(index + 1) % 128], after = points[(index + 2) % 128]
    d += `C${round(point[0] + (next[0] - previous[0]) / 6)} ${round(point[1] + (next[1] - previous[1]) / 6)} ${round(next[0] - (after[0] - point[0]) / 6)} ${round(next[1] - (after[1] - point[1]) / 6)} ${round(next[0])} ${round(next[1])}`
  }
  return `${d}Z`
}
function capsule({ x, y, width, height }: Rect) {
  const r = height / 2
  return `M${round(x + r)} ${round(y)}H${round(x + width - r)}A${round(r)} ${round(r)} 0 0 1 ${round(x + width - r)} ${round(y + height)}H${round(x + r)}A${round(r)} ${round(r)} 0 0 1 ${round(x + r)} ${round(y)}Z`
}
function angleGradient(angle: number, box: Rect) {
  const radians = Math.PI / 180 * angle, sin = Math.sin(radians), cos = -Math.cos(radians)
  const radius = (Math.abs(box.width * sin) + Math.abs(box.height * cos)) / 2
  const x = box.x + box.width / 2, y = box.y + box.height / 2
  return { x1: round(x - sin * radius), y1: round(y - cos * radius), x2: round(x + sin * radius), y2: round(y + cos * radius) }
}
function Stop({ offset, name, opacity = 1 }: { offset: number; name: string; opacity?: number }) {
  return <stop offset={offset} style={{ stopColor: token(name) }} stopOpacity={opacity} />
}
function Shape({ id, d, box }: { id: string; d: string; box: Rect }) {
  const bounds = { x: -box.width, y: -box.height, width: box.width * 3, height: box.height * 3 }
  return <><path id={id} d={d} /><clipPath id={`${id}-in`}><use href={`#${id}`} /></clipPath>
    <mask id={`${id}-out`} maskUnits="userSpaceOnUse" {...bounds}><rect {...bounds} fill="white" /><use href={`#${id}`} fill="black" /></mask></>
}
function InnerShadow({ shape, id, box, dy, blur, name, opacity = 1 }: { shape: string; id: string; box: Rect; dy: number; blur: number; name: string; opacity?: number }) {
  const bounds = inset(box, -(blur + Math.abs(dy)) * 2)
  return <g clipPath={url(`${shape}-in`)}><filter id={id} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={blur / 2} /></filter>
    <g filter={url(id)} transform={`translate(0 ${dy})`}><rect {...bounds} mask={url(`${shape}-out`)} style={{ fill: token(name) }} fillOpacity={opacity} /></g>
  </g>
}
function Porthole({ id, box, viewport, bot }: { id: string; box: Rect; viewport: Rect; bot: boolean }) {
  const opacity = 0.55 * (bot ? 1 : 0.5)
  const shape = `${id}-viewport`
  return <>
    <linearGradient id={`${id}-frame`} gradientUnits="userSpaceOnUse" {...angleGradient(145, box)}>
      <Stop offset={0} name="porthole-lit" opacity={opacity} /><Stop offset={0.48} name="porthole-shade" opacity={opacity} /><Stop offset={0.78} name="porthole-lit" opacity={opacity} /><Stop offset={1} name="porthole-shade" opacity={opacity} />
    </linearGradient>
    <rect {...box} fill={url(`${id}-frame`)} mask={url(`${shape}-out`)} />
    <InnerShadow shape={shape} id={`${id}-shadow`} box={box} dy={box.width * 0.045} blur={box.width * 0.12} name="porthole-shadow" opacity={opacity} />
    <g clipPath={url(`${shape}-in`)} fill="none">
      {bot && <use href={`#${shape}`} strokeWidth={3} style={{ stroke: token("porthole-ring") }} strokeOpacity={opacity} />}
      <use href={`#${shape}`} strokeWidth={1} style={{ stroke: token("hairline") }} strokeOpacity={opacity} />
      {bot && <>
        <linearGradient id={`${id}-glass`} gradientUnits="userSpaceOnUse" {...angleGradient(132, viewport)}>
          <Stop offset={0} name="porthole-glass" opacity={opacity} /><Stop offset={0.09} name="porthole-glass" opacity={opacity} /><Stop offset={0.24} name="porthole-glass" opacity={0} /><Stop offset={0.66} name="porthole-glass" opacity={0} /><Stop offset={0.78} name="porthole-glass" opacity={opacity * 0.42} /><Stop offset={0.91} name="porthole-glass" opacity={0} />
        </linearGradient>
        <rect {...viewport} fill={url(`${id}-glass`)} />
        <path d={outline(inset(viewport, box.width * 0.03))} strokeWidth={1} style={{ stroke: token("porthole-highlight") }} strokeOpacity={opacity} />
      </>}
    </g>
  </>
}

/** The person and AI porthole avatars used in Cromma's network-memory-faces. */
export const CrommaAvatar = forwardRef<HTMLSpanElement, CrommaAvatarProps>(function CrommaAvatar({
  src = "", name = "", alt, kind = "person", size = 52, loading = false, className = "", style, ...props
}, ref) {
  const id = `cromma-avatar-${useId().replace(/[^a-zA-Z0-9]/g, "")}`
  const height = Math.max(1, Number.isFinite(size) ? size : 52) + 4
  const width = height * 0.9202454
  const box = { x: 0, y: 0, width, height }
  const bot = kind === "bot"
  const viewport = inset(box, width * (bot ? 0.04 : 0.02))
  const hole = bot && width >= 22 ? { x: width * 0.35, y: width * 0.04 + 4, width: width * 0.3, height: width * 0.075 } : null
  const source = src.trim()
  const [image, setImage] = useState<{ source: string; status: "loaded" | "broken" }>({ source: "", status: "broken" })
  const status = loading ? "loading" : !source ? "empty" : image.source === source ? image.status : "loading"
  const label = alt ?? (name || (bot ? "AI avatar" : "Person avatar"))
  const d = useMemo(() => outline({ x: 0, y: 0, width, height }), [width, height])
  return <span {...props} ref={ref} className={`cromma-avatar ${className}`} data-slot="cromma-avatar" data-kind={kind} data-status={status}
    role={label ? "img" : undefined} aria-label={label || undefined} aria-hidden={!label || undefined} style={{ width, height, ...style }}>
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true" className="cromma-avatar-art">
      <defs><Shape id={`${id}-outer`} d={d} box={box} /><Shape id={`${id}-viewport`} d={outline(viewport)} box={box} />{hole && <Shape id={`${id}-hole`} d={capsule(hole)} box={box} />}</defs>
      <g clipPath={url(`${id}-outer-in`)}>
        <g mask={hole ? url(`${id}-hole-out`) : undefined}>
          <rect {...box} style={{ fill: token(status === "loaded" ? "base" : "muted") }} />
          {source && <image key={source} href={source} {...box} preserveAspectRatio="xMidYMid slice" opacity={status === "loaded" ? 1 : 0}
            onLoad={() => setImage({ source, status: "loaded" })} onError={() => setImage({ source, status: "broken" })} />}
          {(status === "empty" || status === "broken") && <text x={width / 2} y={height / 2} textAnchor="middle" dominantBaseline="central" fontSize={width * (bot ? 0.28 : 0.4)} fontWeight={600} style={{ fill: token("foreground") }}>{Array.from(name.trim())[0]?.toUpperCase() || (bot ? "AI" : "?")}</text>}
          {status === "loading" && <rect {...box} className="cromma-avatar-loading" style={{ fill: token("foreground") }} />}
          <Porthole id={id} box={box} viewport={viewport} bot={bot} />
          <linearGradient id={`${id}-bevel`} gradientUnits="userSpaceOnUse" x1={width / 2} y1={0} x2={width / 2} y2={height}>
            <Stop offset={0} name="bevel-top" /><Stop offset={0.5} name="bevel-top" opacity={0} /><Stop offset={0.5} name="bevel-bottom" opacity={0} /><Stop offset={1} name="bevel-bottom" />
          </linearGradient>
          <use href={`#${id}-outer`} fill="none" stroke={url(`${id}-bevel`)} strokeWidth={3} />
          <use href={`#${id}-outer`} fill="none" style={{ stroke: token("hairline") }} strokeWidth={1} />
        </g>
        {hole && <>
          <linearGradient id={`${id}-lip`} gradientUnits="userSpaceOnUse" x1={width / 2} y1={hole.y - 1} x2={width / 2} y2={hole.y + hole.height + 1}>
            <Stop offset={0} name="ai-hole-lip-shade" /><Stop offset={0.5} name="ai-hole-lip-shade" opacity={0} /><Stop offset={0.5} name="ai-hole-lip-light" opacity={0} /><Stop offset={1} name="ai-hole-lip-light" />
          </linearGradient>
          <use href={`#${id}-hole`} fill="none" stroke={url(`${id}-lip`)} strokeWidth={2} mask={url(`${id}-hole-out`)} />
          <InnerShadow shape={`${id}-hole`} id={`${id}-hole-shadow`} box={hole} dy={width * 0.012} blur={width * 0.03} name="ai-hole-shadow" />
          <InnerShadow shape={`${id}-hole`} id={`${id}-hole-light`} box={hole} dy={-width * 0.008} blur={width * 0.012} name="ai-hole-light" />
        </>}
      </g>
    </svg>
  </span>
})
