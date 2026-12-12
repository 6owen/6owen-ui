import type { createBrickyardScene as createScene } from '../../components/ui/brickyard-footer/scene.js'

type Options = NonNullable<Parameters<typeof createScene>[1]>
export const probe = { instances: [] as ReturnType<typeof createBrickyardScene>[], fail: false }

export function createBrickyardScene(element: HTMLElement, options: Options) {
  const instance = {
    element, options, disposed: 0, paused: [] as boolean[],
    dispose() { this.disposed++ },
    setPaused(value: boolean) { this.paused.push(value) },
  }
  probe.instances.push(instance)
  if (probe.fail) throw new Error('WebGL unavailable')
  options.onState?.('ready')
  return instance
}
