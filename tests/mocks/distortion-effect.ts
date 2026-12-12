import type { DistortionOptions } from '../../components/ui/distortion-footer/effect'
export const probe = { instances: [] as ReturnType<typeof createDistortionEffect>[], fail: false }

export function createDistortionEffect(node: HTMLDivElement, options: DistortionOptions) {
  if (probe.fail) throw new Error('WebGL unavailable')
  const instance = {
    node, options, destroyed: 0, paused: [] as boolean[],
    destroy() { this.destroyed++ },
    setPaused(value: boolean) { this.paused.push(value) },
  }
  probe.instances.push(instance)
  options.onReady?.(true)
  return instance
}
