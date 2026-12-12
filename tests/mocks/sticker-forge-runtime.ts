import type { StickerInstance, StickerOptions, StickerSource } from '../../components/ui/sticker-forge/types'

export const requests: Array<{
  target: HTMLElement
  options: StickerOptions
  calls: { destroyed: number; reset: number; replay: number; sources: StickerSource[]; options: StickerOptions[]; progress: number[] }
  resolve(): void
  reject(error: Error): void
}> = []

export function createSticker(target: HTMLElement, options: StickerOptions): Promise<StickerInstance> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas')
    target.append(canvas)
    const calls = { destroyed: 0, reset: 0, replay: 0, sources: [] as StickerSource[], options: [] as StickerOptions[], progress: [] as number[] }
    const instance = {
      destroy() { calls.destroyed++; canvas.remove() },
      setOptions(options: StickerOptions) { calls.options.push(options) },
      async setSource(source: StickerSource) {
        calls.sources.push(source)
        if (source.type === 'text' && source.text === 'broken') {
          target.dispatchEvent(new CustomEvent('error', { detail: { message: 'Invalid artwork' } }))
          throw new Error('Invalid artwork')
        }
        target.dispatchEvent(new CustomEvent('ready'))
      },
      reset() { calls.reset++ },
      reappear() { calls.replay++ },
      setPeelProgress(progress: number) { calls.progress.push(progress) },
      getState() { return { ready: true, dragging: false, progress: 0, grabPoint: null, pointer: null } },
    } as StickerInstance
    requests.push({ target, options, calls, reject, resolve() {
      target.dispatchEvent(new CustomEvent('ready'))
      resolve(instance)
    } })
  })
}
