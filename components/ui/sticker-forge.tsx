"use client"

import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type HTMLAttributes } from "react"
import type { StickerInstance, StickerOptions, StickerPlaybackMotion, StickerSource, StickerState } from "./sticker-forge/types"
import "./sticker-forge.css"

export type { StickerInstance, StickerMaterialType, StickerOptions, StickerSource, StickerState } from "./sticker-forge/types"

export interface StickerForgeHandle {
  reset(): void
  reappear(): void
  setPeelProgress(progress: number, motion?: StickerPlaybackMotion): void
  getState(): Readonly<StickerState> | null
}

export interface StickerForgeProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onError"> {
  source: StickerSource
  options?: Omit<StickerOptions, "source">
  onReady?(instance: StickerInstance): void
  onPeelChange?(progress: number): void
  onError?(error: Error): void
}

/** React adapter for CatsJuice/sticker-forge (MIT). See sticker-forge/SOURCES.md. */
export const StickerForge = forwardRef<StickerForgeHandle, StickerForgeProps>(function StickerForge(
  { source, options, onReady, onPeelChange, onError, className, ...props }, ref,
) {
  const mount = useRef<HTMLDivElement>(null)
  const instance = useRef<StickerInstance | null>(null)
  const latest = useRef({ source, options, onReady, onPeelChange, onError })
  latest.current = { source, options, onReady, onPeelChange, onError }
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")

  useImperativeHandle(ref, () => ({
    reset: () => instance.current?.reset(),
    reappear: () => instance.current?.reappear(),
    setPeelProgress: (progress, motion) => instance.current?.setPeelProgress(progress, motion),
    getState: () => instance.current?.getState() ?? null,
  }), [])

  useEffect(() => {
    const host = mount.current
    if (!host) return
    // Each effect owns a surface, including while its async renderer is pending.
    const surface = document.createElement("div")
    surface.className = "sticker-forge__surface"
    host.append(surface)
    let disposed = false
    let created: StickerInstance | undefined
    let lastError: string | undefined
    const reportError = (value: unknown) => {
      if (disposed) return
      const error = value instanceof Error ? value : new Error(String(value))
      setStatus("error")
      if (error.message !== lastError) latest.current.onError?.(error)
      lastError = error.message
    }
    const ready = () => {
      if (disposed) return
      lastError = undefined
      setStatus("ready")
    }
    const failed = (event: Event) => reportError(new Error((event as CustomEvent<{ message: string }>).detail.message))
    const peeled = (event: Event) => {
      if (!disposed) latest.current.onPeelChange?.((event as CustomEvent<{ progress: number }>).detail.progress)
    }
    surface.addEventListener("ready", ready)
    surface.addEventListener("error", failed)
    surface.addEventListener("peelchange", peeled)
    setStatus("loading")

    void (async () => {
      const { createSticker } = await import("./sticker-forge/sticker-forge")
      if (disposed) return
      const initial = latest.current
      created = await createSticker(surface, {
        ...initial.options, source: initial.source,
        sound: { enabled: false, ...initial.options?.sound },
      })
      if (disposed) { created.destroy(); return }
      instance.current = created
      created.setOptions({ ...latest.current.options, sound: { enabled: false, ...latest.current.options?.sound } })
      if (initial.source !== latest.current.source) await created.setSource(latest.current.source)
      if (!disposed) latest.current.onReady?.(created)
    })().catch(reportError)

    return () => {
      disposed = true
      surface.removeEventListener("ready", ready)
      surface.removeEventListener("error", failed)
      surface.removeEventListener("peelchange", peeled)
      if (instance.current === created) instance.current = null
      created?.destroy()
      surface.remove()
    }
  }, [])

  useEffect(() => {
    // Source errors are forwarded by the renderer's error event.
    void instance.current?.setSource(source).catch(() => {})
  }, [source])

  useEffect(() => {
    instance.current?.setOptions({ ...options, sound: { enabled: false, ...options?.sound } })
  }, [options])

  return <div {...props} ref={mount} className={["sticker-forge", className].filter(Boolean).join(" ")}
    data-status={status} aria-busy={status === "loading"}>
    {status !== "ready" && <div className="sticker-forge__message" role="status">
      {status === "loading" ? "Preparing sticker…" : "The sticker could not be rendered. Check the artwork and WebGL support."}
    </div>}
  </div>
})

export default StickerForge
