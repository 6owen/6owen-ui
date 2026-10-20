import { ACESFilmicToneMapping, AmbientLight, DirectionalLight, Mesh, MeshStandardMaterial, PerspectiveCamera, Scene, SRGBColorSpace, WebGLRenderer, type Group } from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"
import { buildMetalBadgeModel, disposeMetalBadgeModel } from "./model"
import { resizeMetalBadgeViewport } from "./viewport"

export type MetalBadgeFinish = "original" | "gold" | "silver" | "copper"
export interface MetalBadgeOptions { finish: MetalBadgeFinish; roughness: number; autoRotate: boolean }
const finishes = { gold: "#c9a353", silver: "#bfc6d0", copper: "#bd7753" }

function applyAppearance(model: Group, options: MetalBadgeOptions) {
  model.traverse(node => {
    if (!(node instanceof Mesh) || !(node.material instanceof MeshStandardMaterial)) return
    const material = node.material
    material.userData.sourceColor ??= material.color.clone()
    material.color.copy(material.userData.sourceColor)
    if (options.finish !== "original") material.color.set(finishes[options.finish])
    material.roughness = Math.min(1, Math.max(0.05, options.roughness))
  })
}

/** Owns one renderer; source replacement allocates a new model before releasing the old one. */
export function createMetalBadge(target: HTMLElement, svg: string, initial: MetalBadgeOptions, onError: (error: Error) => void) {
  const scene = new Scene()
  const camera = new PerspectiveCamera(34, 1, 0.1, 100)
  let model: Group | null = null
  let renderer: WebGLRenderer | null = null
  let controls: OrbitControls | null = null
  let resizeObserver: ResizeObserver | undefined
  let intersectionObserver: IntersectionObserver | undefined
  let frame = 0, lastTime = 0, fitDistance = 7.2
  let destroyed = false, contextLost = false, visible = true
  let options = initial
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)")

  function requestRender() {
    if (!destroyed && !contextLost && visible && !document.hidden && !frame) frame = requestAnimationFrame(renderFrame)
  }
  function renderFrame(time: number) {
    frame = 0
    if (destroyed || contextLost || !visible || document.hidden) return
    const delta = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 1 / 60
    lastTime = time
    try {
      controls?.update(delta)
      renderer?.render(scene, camera)
      if (controls?.autoRotate) requestRender()
    } catch (cause) {
      contextLost = true
      cancelAnimationFrame(frame); frame = 0
      onError(cause instanceof Error ? cause : new Error(String(cause)))
    }
  }
  function syncActivity() {
    if (controls) {
      controls.autoRotate = options.autoRotate && !motion.matches
      controls.enableDamping = !motion.matches
    }
    cancelAnimationFrame(frame); frame = 0; lastTime = 0
    requestRender()
  }
  function resize() {
    if (!renderer || !controls || destroyed) return
    const width = Math.max(target.clientWidth, 1), height = Math.max(target.clientHeight, 1)
    const nextDistance = 7.2 / Math.min(width / height, 1)
    camera.position.multiplyScalar(nextDistance / fitDistance)
    fitDistance = nextDistance
    controls.minDistance = fitDistance * 0.55
    controls.maxDistance = fitDistance * 1.8
    resizeMetalBadgeViewport(camera, renderer, width, height)
    requestRender()
  }
  function lost(event: Event) {
    event.preventDefault()
    contextLost = true
    cancelAnimationFrame(frame); frame = 0
    onError(new Error("WebGL context was lost. Reload to restore the badge."))
  }
  function destroy() {
    if (destroyed) return
    destroyed = true
    cancelAnimationFrame(frame); frame = 0
    resizeObserver?.disconnect()
    intersectionObserver?.disconnect()
    window.removeEventListener("resize", resize)
    document.removeEventListener("visibilitychange", syncActivity)
    motion.removeEventListener("change", syncActivity)
    controls?.removeEventListener("change", requestRender)
    controls?.dispose()
    renderer?.domElement.removeEventListener("webglcontextlost", lost)
    if (model) disposeMetalBadgeModel(model)
    scene.clear()
    renderer?.dispose()
    renderer?.forceContextLoss()
    if (renderer) { renderer.domElement.width = 1; renderer.domElement.height = 1; renderer.domElement.remove() }
    model = null; renderer = null; controls = null
  }
  function resetView() {
    camera.position.set(0, 0, fitDistance)
    controls?.target.set(0, 0, 0)
    controls?.update()
    requestRender()
  }
  try {
    // Invalid artwork fails before creating a GPU context.
    model = buildMetalBadgeModel(svg)
    model.rotation.set(-0.12, 0.18, 0)
    applyAppearance(model, options)
    scene.add(model)
    camera.position.set(0, 0, fitDistance)
    renderer = new WebGLRenderer({ alpha: true, antialias: true })
    renderer.outputColorSpace = SRGBColorSpace
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.toneMapping = ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.28
    renderer.domElement.setAttribute("role", "img")
    target.append(renderer.domElement)
    scene.add(new AmbientLight(0xffffff, 2.4))
    for (const [intensity, x, y, z] of [[6.8, 4, 5, 7], [3.6, -3, -2, 6], [4, -5, 1, 4]]) {
      const light = new DirectionalLight(0xffffff, intensity)
      light.position.set(x, y, z); scene.add(light)
    }
    controls = new OrbitControls(camera, renderer.domElement)
    controls.autoRotateSpeed = 1.2
    controls.enablePan = false
    controls.addEventListener("change", requestRender)
    renderer.domElement.addEventListener("webglcontextlost", lost)
    document.addEventListener("visibilitychange", syncActivity)
    motion.addEventListener("change", syncActivity)
    if (typeof ResizeObserver !== "undefined") { resizeObserver = new ResizeObserver(resize); resizeObserver.observe(target) }
    else window.addEventListener("resize", resize)
    if (typeof IntersectionObserver !== "undefined") {
      intersectionObserver = new IntersectionObserver(entries => {
        visible = entries.some(entry => entry.isIntersecting)
        syncActivity()
      })
      intersectionObserver.observe(target)
    }
    resize(); syncActivity()
  } catch (error) { destroy(); throw error }

  return {
    setSvg(source: string) {
      if (destroyed) return
      if (contextLost) throw new Error("WebGL context was lost. Reload to restore the badge.")
      const next = buildMetalBadgeModel(source)
      next.rotation.set(-0.12, 0.18, 0)
      applyAppearance(next, options)
      const previous = model
      model = next
      scene.add(next)
      if (previous) { scene.remove(previous); disposeMetalBadgeModel(previous) }
      // Clear references to meshes cached by the previous render.
      renderer?.renderLists.dispose()
      requestRender()
    },
    setOptions(next: MetalBadgeOptions) {
      if (destroyed) return
      options = next
      if (model) applyAppearance(model, options)
      syncActivity()
    },
    setTitle(title: string) { renderer?.domElement.setAttribute("aria-label", `${title} 3D preview`) },
    resetView,
    destroy,
  }
}
