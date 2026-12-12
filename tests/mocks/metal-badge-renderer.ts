export * from 'three'
import type { Scene } from 'three'
export const renderers: WebGLRenderer[] = []
export class WebGLRenderer {
  domElement = document.createElement('canvas')
  outputColorSpace = ''
  toneMapping = 0
  toneMappingExposure = 1
  disposed = 0
  lost = 0
  renders = 0
  lastScene?: Scene
  renderLists = { dispose() {} }
  constructor() { renderers.push(this) }
  setPixelRatio() {}
  setSize(width: number, height: number) { this.domElement.width = width; this.domElement.height = height }
  render(scene: Scene) { this.renders++; this.lastScene = scene }
  dispose() { this.disposed++ }
  forceContextLoss() { this.lost++ }
}
