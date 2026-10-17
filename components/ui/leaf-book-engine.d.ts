import type { BufferGeometry } from "three"

export type LeafBookBinding = "hardcover" | "softcover" | "magazine"
export type LeafBookStaging = "gallery" | "archive" | "night"
export type LeafBookPaperSound = "soft" | "classic" | "magazine" | "card"
export type LeafBookSurface = {
  material?: "paper" | "linen" | "laminate"
  finish?: "ink" | "emboss" | "varnish" | "foil"
  relief?: string
  mask?: string
}
export type LeafBookState = {
  current: number
  total: number
  spreadStart: number
  isClosed: boolean
  closedSide: "front" | "back"
  transitioning: boolean
  canNext: boolean
  canPrevious: boolean
}
export type LeafBookCanvas = HTMLCanvasElement & {
  leafMaterial?: LeafBookSurface["material"]
  leafFinish?: LeafBookSurface["finish"]
  leafRelief?: HTMLCanvasElement
  leafMask?: HTMLCanvasElement
}
export class LeafBookScene {
  constructor(container: HTMLElement, options?: { audio?: LeafBookAudio; onPageChange?: (state: LeafBookState) => void; onInteraction?: () => void })
  setPages(pages: HTMLCanvasElement[]): void
  setCover(cover: LeafBookCanvas): void
  setBackCover(cover: LeafBookCanvas): void
  setBinding(binding: LeafBookBinding): boolean
  setStaging(staging: LeafBookStaging): void
  setPageLight(enabled: boolean): void
  setPageGloss(gloss: number): void
  setShadowSettings(settings: { depth?: number; blur?: number }): void
  setClosed(closed: boolean, options?: { animate?: boolean; side?: "front" | "back" }): boolean
  showCoverSide(side: "front" | "back"): boolean
  next(): boolean
  previous(): boolean
  jumpTo(pageIndex: number): boolean
  resize(): void
  dispose(): void
}
export class LeafBookAudio {
  constructor(options?: { sources?: Partial<Record<LeafBookPaperSound, string>> })
  setMaterial(material: LeafBookPaperSound): void
  setEnabled(enabled: boolean): void
  setVolume(volume: number): void
  preload(): Promise<void>
  stopRub(): void
  dispose(): void
}
export type LeafBookTurn = {
  progress: number; direction?: number; grabU?: number; grabV?: number; twist: number
  target: number | null; dragging?: boolean; grabTarget?: { x: number; y: number }
}
export class CurlingSheet {
  constructor(width: number, height: number, columns?: number, rows?: number)
  geometry: BufferGeometry
  positions: Float32Array
  restProjectedX: Float32Array
  restLift: Float32Array
  reset(direction: number): void
  step(delta: number, turn: LeafBookTurn): void
  endpointError(target?: number): number
  metrics(): { finite: boolean; spineError: number; minimumStretch: number; maximumStretch: number; maximumZ: number; minimumZ: number }
  dispose(): void
}
export function fitCoverBounds(progress: number, width: number, height: number, aspect: number, fov?: number, distance?: number, rotation?: { x: number; y: number; z: number }): { scale: number; centerX: number; minX: number; maxX: number; angle: number }
