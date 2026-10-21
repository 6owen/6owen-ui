// Adapted from CatsJuice/sticker-forge (MIT). See gallery-folder/SOURCES.md.
import { forwardRef, useId, useMemo, useState, type ButtonHTMLAttributes } from "react"
import { useSpringValue } from "./gallery-folder/spring"
import "./gallery-folder.css"

export interface GalleryFolderItem {
  id: string
  src: string
  /** Intrinsic image dimensions, used to preserve the artwork's aspect ratio. */
  width?: number
  height?: number
}

export interface GalleryFolderProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "color"> {
  items?: readonly GalleryFolderItem[]
  color?: string
  /** Folder width in CSS pixels. The original artwork is 68 × 50. */
  size?: number
  /** Force the preview stack open or closed; otherwise hover/focus opens it. */
  expanded?: boolean
  showPreviews?: boolean
  reducedMotion?: boolean
}

const WIDTH = 68
const HEIGHT = 50
const LANES = [0.08, 0.92, 0.32, 0.7, 0.17, 0.83, 0.46, 0.58, 0.02, 0.98]
const EMPTY_ITEMS: readonly GalleryFolderItem[] = []

function shadeHex(hex: string, amount: number) {
  const value = hex.slice(1)
  const normalized = value.length === 3 ? value.split("").map(character => character + character).join("") : value
  return `#${[0, 2, 4].map(offset => {
    const channel = Number.parseInt(normalized.slice(offset, offset + 2), 16)
    return Math.round(channel + ((amount < 0 ? 0 : 255) - channel) * Math.abs(amount)).toString(16).padStart(2, "0")
  }).join("")}`
}

function seededFraction(value: string, salt: number) {
  let hash = 2166136261 ^ salt
  for (let index = 0; index < value.length; index++) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0) / 4_294_967_295
}

function containedSize(aspect: number, maxWidth: number, maxHeight: number) {
  const width = Math.min(maxWidth, maxHeight * aspect)
  return { width, height: width / aspect }
}

function previewLayouts(items: readonly GalleryFolderItem[]) {
  let expandedBottom = 48
  return items.map((item, index) => {
    const aspect = Number.isFinite(item.width) && Number.isFinite(item.height) && item.width! > 0 && item.height! > 0
      ? Math.max(0.05, item.width! / item.height!) : 1
    const isWide = aspect > 1
    const deep = index % 3 === 1
    const depthScale = deep ? 0.72 + seededFraction(item.id, 79) * 0.1 : 1
    const scale = (0.9 + seededFraction(item.id, 7) * 0.2) * depthScale
    const visual = containedSize(isWide ? 1 / aspect : aspect, 46 * scale, 54 * scale)
    const collapsed = isWide ? { width: visual.height, height: visual.width } : visual
    const expanded = containedSize(aspect, WIDTH, 100)
    const direction = index % 2 === 0 ? -1 : 1
    const rotation = direction * (isWide ? 72 + seededFraction(item.id, 53) * 36 : 10 + seededFraction(item.id, 53) * 22)
    const radians = Math.abs(rotation) * Math.PI / 180
    const bounds = {
      width: collapsed.width * Math.abs(Math.cos(radians)) + collapsed.height * Math.abs(Math.sin(radians)),
      height: collapsed.width * Math.abs(Math.sin(radians)) + collapsed.height * Math.abs(Math.cos(radians)),
    }
    const exposure = 0.34 + seededFraction(item.id, 29) * 0.14
    const visualBottom = deep ? 1 + seededFraction(item.id, 67) * 4 : HEIGHT - bounds.height + bounds.height * exposure
    const lane = Math.min(1, Math.max(0, LANES[index % LANES.length] + (seededFraction(item.id, 17) - 0.5) * 0.1))
    const left = 1.5 + Math.max(0, WIDTH - 3 - bounds.width) * lane
    const layout = {
      collapsed, expanded, rotation, deep, isWide,
      collapsedLeft: left + (bounds.width - collapsed.width) / 2,
      collapsedBottom: visualBottom + (bounds.height - collapsed.height) / 2,
      expandedLeft: (WIDTH - expanded.width) / 2,
      expandedBottom,
    }
    expandedBottom += expanded.height + 10
    return layout
  })
}

/** A translucent folder with the original spring-driven sticker stack. */
export const GalleryFolder = forwardRef<HTMLButtonElement, GalleryFolderProps>(function GalleryFolder({
  items = EMPTY_ITEMS, color = "#59b0d8", size = WIDTH, expanded, showPreviews = true, reducedMotion = false,
  disabled, className = "", style, onPointerEnter, onPointerLeave, onFocus, onBlur, onKeyDown,
  "aria-label": label = "Open sticker gallery", ...props
}, ref) {
  const gradientId = `gallery-folder-${useId().replace(/:/g, "")}`
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const isExpanded = !disabled && (expanded ?? (hovered || focused))
  const previews = useMemo(() => showPreviews ? items.slice(0, 10) : [], [items, showPreviews])
  const layouts = useMemo(() => previewLayouts(previews), [previews])
  const hitHeight = layouts.reduce((height, layout) => Math.max(height, layout.expandedBottom + layout.expanded.height), HEIGHT)
  const { value: progress } = useSpringValue(isExpanded ? 1 : 0, {
    initial: 0, mass: 0.72, stiffness: 250, damping: 19, precision: 0.001, reducedMotion,
  })
  const { value: entrance } = useSpringValue(1, {
    initial: 0, mass: 0.74, stiffness: 285, damping: 21, precision: 0.001, reducedMotion,
  })
  const width = Number.isFinite(size) ? Math.min(220, Math.max(32, size)) : WIDTH
  const safeColor = /^#(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(color) ? color : "#59b0d8"
  const interpolate = (from: number, to: number) => from + (to - from) * progress

  return <button {...props} ref={ref} type={props.type ?? "button"} disabled={disabled}
    className={`gallery-folder gallery-folder-slot-motion ${className}`}
    style={{ width, height: width * HEIGHT / WIDTH, ...style }}
    aria-label={label} aria-expanded={isExpanded} data-expanded={isExpanded}
    onPointerEnter={event => {
      if (event.pointerType !== "touch" && !disabled) setHovered(true)
      onPointerEnter?.(event)
    }}
    onPointerLeave={event => { setHovered(false); onPointerLeave?.(event) }}
    onFocus={event => { if (!disabled) setFocused(true); onFocus?.(event) }}
    onBlur={event => { setFocused(false); onBlur?.(event) }}
    onKeyDown={event => {
      if (event.key === "Escape") { setHovered(false); setFocused(false); event.currentTarget.blur() }
      onKeyDown?.(event)
    }}>
    <span className="gallery-folder-slot-motion-inner" style={{
      opacity: Math.min(1, entrance * 1.6), transform: `scale(${entrance * width / WIDTH})`,
    }}>
      <span className="gallery-folder-art" aria-hidden="true">
        <svg className="gallery-folder-back" viewBox="0 0 270 198">
          <rect x="14.5" y="1.72" width="241" height="186" rx="22" fill={shadeHex(safeColor, -0.2)} />
          <rect x="15" y="2.22" width="240" height="185" rx="21.5" fill="none" stroke="white" strokeOpacity=".74" />
        </svg>
        <span className="gallery-folder-previews" style={{ height: hitHeight, pointerEvents: isExpanded ? "auto" : "none" }}>
          {previews.map((item, index) => {
            const layout = layouts[index]
            return <img key={item.id} className="gallery-folder-preview" src={item.src} alt="" draggable={false}
              data-folder-depth={layout.deep ? "deep" : "top"} data-folder-orientation={layout.isWide ? "strip" : "portrait"}
              style={{
                zIndex: 20 - index,
                width: interpolate(layout.collapsed.width, layout.expanded.width),
                height: interpolate(layout.collapsed.height, layout.expanded.height),
                left: interpolate(layout.collapsedLeft, layout.expandedLeft),
                bottom: interpolate(layout.collapsedBottom, layout.expandedBottom),
                opacity: Math.min(1, Math.max(0, 0.82 + progress * 0.18)),
                transform: `rotate(${layout.rotation * (1 - progress)}deg)`,
              }} />
          })}
        </span>
        <span className="gallery-folder-front-layer" style={{ transform: `perspective(420px) rotateX(${-35 * progress}deg) scaleX(${1 + progress * 0.055})` }}>
          <span className="gallery-folder-front-glass" />
          <svg className="gallery-folder-front" viewBox="0 0 270 198">
            <defs><linearGradient id={gradientId} x1="60" y1="39.22" x2="211.5" y2="170.72" gradientUnits="userSpaceOnUse">
              <stop stopColor={shadeHex(safeColor, 0.22)} /><stop offset="1" stopColor={shadeHex(safeColor, -0.2)} />
            </linearGradient></defs>
            <path d="M42 19.722C53 19.223 86.154 19.722 109 19.721c22.775 0 35.421 21.863 58.78 22H221.9c11.761 0 17.642 0 22.134 2.289a21 21 0 0 1 9.177 9.178c2.289 4.491 2.289 10.372 2.289 22.133v78.8c0 11.761 0 17.641-2.289 22.133a20.998 20.998 0 0 1-9.177 9.177c-4.492 2.289-10.373 2.289-22.134 2.289H48.1c-11.761 0-17.642 0-22.134-2.289a21 21 0 0 1-9.177-9.177C14.5 171.762 14.5 165.882 14.5 154.121v-112.4c0-20.5 16.5-21.499 27.5-22Z"
              fill={`url(#${gradientId})`} stroke="white" strokeOpacity=".43" />
          </svg>
        </span>
      </span>
    </span>
  </button>
})
