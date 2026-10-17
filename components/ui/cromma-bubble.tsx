"use client"

import { forwardRef, useId, useLayoutEffect, useRef, useState } from "react"
import type { ComponentPropsWithoutRef } from "react"
import { bubblePath, bubblePlateau, bubbleTailHeight } from "./cromma-bubble-geometry"
import "./cromma-bubble.css"

export type CrommaBubbleProps = ComponentPropsWithoutRef<"div"> & {
  side?: "incoming" | "outgoing"
  tail?: boolean
}
type Side = NonNullable<CrommaBubbleProps["side"]>
const paint = (side: Side, layer: number, stop = 0) => `var(--cromma-bubble-${side}-${layer}-${stop})`
const gaussian = Array.from({ length: 9 }, (_, i) => {
  const t = i / 8
  return [t, (Math.exp(-4.5 * t * t) - Math.exp(-4.5)) / (1 - Math.exp(-4.5))]
})

function RadialPaint({ id, side, layer, x, y, radius, scale, plateau = 0, d }: {
  id: string; side: Side; layer: number; x: number; y: number; radius: number; scale: number; plateau?: number; d: string
}) {
  const color = paint(side, layer)
  const stops = layer === 1 ? [[0, 1], [1, 0]] : gaussian
  const gradient = (suffix: string, cx: number) => <radialGradient id={`${id}-${suffix}`} gradientUnits="userSpaceOnUse" cx={cx} cy={y} r={radius} gradientTransform={`translate(0 ${y}) scale(1 ${scale}) translate(0 ${-y})`}>
    {stops.map(([offset, opacity], index) => <stop key={index} offset={offset} style={{ stopColor: color }} stopOpacity={opacity} />)}
  </radialGradient>
  if (plateau <= 0) return <><defs>{gradient("s", x)}</defs><path d={d} fill={`url(#${id}-s)`} /></>
  const extent = radius + plateau + 1000
  const halfHeight = radius * scale
  const centerStops = [...[...stops].reverse().map(([t, opacity]) => [0.5 - t / 2, opacity]), ...stops.slice(1).map(([t, opacity]) => [0.5 + t / 2, opacity])]
  return <>
    <defs>{gradient("l", x - plateau)}{gradient("r", x + plateau)}
      <linearGradient id={`${id}-m`} gradientUnits="userSpaceOnUse" x1={0} y1={y - halfHeight} x2={0} y2={y + halfHeight}>
        {centerStops.map(([offset, opacity], index) => <stop key={index} offset={offset} style={{ stopColor: color }} stopOpacity={opacity} />)}
      </linearGradient>
    </defs>
    <rect x={x - plateau - extent} y={y - extent} width={extent} height={extent * 2} fill={`url(#${id}-l)`} />
    <rect x={x + plateau} y={y - extent} width={extent} height={extent * 2} fill={`url(#${id}-r)`} />
    <rect x={x - plateau} y={y - halfHeight} width={plateau * 2} height={halfHeight * 2} fill={`url(#${id}-m)`} />
  </>
}

function Rim({ id, side, layer, angle, width, d, box }: { id: string; side: Side; layer: number; angle: number; width: number; d: string; box: [number, number] }) {
  const radians = angle * Math.PI / 180
  const x = Math.cos(radians) * (side === "outgoing" ? 1 : -1)
  const y = -Math.sin(radians)
  return <>
    <defs>
      <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x={0} y={0} width={box[0]} height={box[1]}>
        <rect width={box[0]} height={box[1]} fill="white" /><path d={d} fill="black" transform={`translate(${-x * width} ${-y * width})`} />
      </mask>
      <filter id={`${id}-blur`} filterUnits="userSpaceOnUse" x={0} y={0} width={box[0]} height={box[1]}><feGaussianBlur stdDeviation={0.75} /></filter>
    </defs>
    <g filter={`url(#${id}-blur)`}><path d={d} style={{ fill: paint(side, layer) }} mask={`url(#${id}-mask)`} /></g>
  </>
}

function BubbleSurface({ side, tail, width, height }: { side: Side; tail: boolean; width: number; height: number }) {
  const id = `cromma-bubble-${useId().replace(/[^a-zA-Z0-9]/g, "")}`
  const d = bubblePath(side, tail, width, height)
  const box: [number, number] = [width + 18, height + 18]
  const top = 9, bottom = height + 9, left = 9, right = width + 9
  const own = side === "outgoing"
  const linear = (layer: number, stops: number[]) => <linearGradient id={`${id}-${layer}`} gradientUnits="userSpaceOnUse" x1={0} y1={top} x2={0} y2={bottom}>
    {stops.map((offset, index) => <stop key={index} offset={offset} style={{ stopColor: paint(side, layer, index) }} />)}
  </linearGradient>
  return <svg className="cromma-bubble-surface" aria-hidden="true" width={box[0]} height={box[1]}>
    <defs><clipPath id={`${id}-clip`}><path d={d} /></clipPath>{linear(0, [0, 0.58, 1])}{linear(5, [0, 1])}{linear(8, [0, 1])}</defs>
    <g clipPath={`url(#${id}-clip)`}>
      <path d={d} fill={`url(#${id}-0)`} />
      <RadialPaint id={`${id}-1`} side={side} layer={1} x={(left + right) / 2 + (own ? 1.2 : -1.2)} y={bottom - 8.368} radius={38.568} scale={0.373} plateau={bubblePlateau(width, height)} d={d} />
      <RadialPaint id={`${id}-2`} side={side} layer={2} x={own ? right - 18 : left + 18} y={top} radius={40} scale={0.36} d={d} />
      <RadialPaint id={`${id}-3`} side={side} layer={3} x={own ? left + 20 : right - 20} y={bottom} radius={36} scale={0.36} d={d} />
      <filter id={`${id}-4`} filterUnits="userSpaceOnUse" x={0} y={0} width={box[0]} height={box[1]}><feGaussianBlur stdDeviation={1.2308} /></filter>
      <path d={d} fill="none" style={{ stroke: paint(side, 4) }} strokeWidth={5.1179} filter={`url(#${id}-4)`} />
      <path d={d} fill="none" stroke={`url(#${id}-5)`} strokeWidth={2.5846} strokeLinejoin="round" />
      <Rim id={`${id}-6`} side={side} layer={6} angle={50} width={1.5} d={d} box={box} />
      <Rim id={`${id}-7`} side={side} layer={7} angle={230} width={1.2} d={d} box={box} />
      <path d={d} fill="none" stroke={`url(#${id}-8)`} strokeWidth={1.2308} strokeLinejoin="round" />
    </g>
  </svg>
}

/** Cromma's nine-layer SVG capsule bubble, including its original curved tail. */
export const CrommaBubble = forwardRef<HTMLDivElement, CrommaBubbleProps>(function CrommaBubble({
  side = "incoming", tail = true, children, className = "", style, ...props
}, ref) {
  const contentRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  useLayoutEffect(() => {
    const element = contentRef.current
    if (!element) return
    const measure = () => {
      const width = element.offsetWidth, height = element.offsetHeight
      setSize(previous => previous.width === width && previous.height === height ? previous : { width, height })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return <div {...props} ref={ref} data-slot="cromma-bubble" data-side={side} data-tail={tail} data-ready={size.width > 0}
    className={`cromma-bubble ${className}`} style={{ marginBottom: tail ? bubbleTailHeight : 0, ...style }}>
    {size.width > 0 && <BubbleSurface side={side} tail={tail} {...size} />}
    <div className="cromma-bubble-content" ref={contentRef}><div className="cromma-bubble-body">{children}</div></div>
  </div>
})
