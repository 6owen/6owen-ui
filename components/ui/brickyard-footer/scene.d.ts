export type BrickyardState = "loading" | "dropping" | "ready" | "rolling" | "building" | "built" | "static" | "fallback"
export interface BrickyardScene { dispose(): void; setPaused(paused: boolean): void }
export function createBrickyardScene(footer: HTMLElement, options?: {
  paused?: boolean
  onState?: (state: BrickyardState) => void
  onError?: () => void
}): BrickyardScene
