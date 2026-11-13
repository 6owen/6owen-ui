import * as THREE from "three"
import { updateDistortionField } from "./field"

export interface DistortionOptions {
  text: string
  textColor: string
  canvasBackground: string
  fontFamily: string
  paused?: boolean
  onReady?: (ready: boolean) => void
}

/** Instance-local adaptation of china-university's DistortionEffect. */
export function createDistortionEffect(container: HTMLDivElement, options: DistortionOptions) {
  const doc = container.ownerDocument, win = doc.defaultView!
  const cleanup: (() => void)[] = []
  let disposed = false
  const listen = (target: EventTarget, name: string, fn: EventListener) => {
    target.addEventListener(name, fn)
    cleanup.push(() => target.removeEventListener(name, fn))
  }
  const destroy = () => {
    if (disposed) return
    disposed = true
    for (const fn of cleanup.reverse()) fn()
    cleanup.length = 0
  }
  try {
    const source = doc.createElement("canvas")
    source.width = 1600; source.height = 520
    const context = source.getContext("2d")
    if (!context) throw new Error("Canvas 2D unavailable")
    const texture = new THREE.CanvasTexture(source)
    cleanup.push(() => texture.dispose())
    texture.minFilter = texture.magFilter = THREE.LinearFilter
    texture.generateMipmaps = false
    const data = new Float32Array(4 * 15 * 15)
    const displacement = new THREE.DataTexture(data, 15, 15, THREE.RGBAFormat, THREE.FloatType)
    cleanup.push(() => displacement.dispose())
    displacement.needsUpdate = true
    const geometry = new THREE.PlaneGeometry(1, 1, 14, 14)
    cleanup.push(() => geometry.dispose())
    const material = new THREE.ShaderMaterial({
      uniforms: { uTexture: { value: texture }, uDataTexture: { value: displacement } },
      vertexShader: `varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform sampler2D uDataTexture; uniform sampler2D uTexture; varying vec2 vUv;
        void main() { vec4 offset = texture2D(uDataTexture, vUv); gl_FragColor = texture2D(uTexture, vUv - 0.02 * offset.rg); }`,
      side: THREE.DoubleSide, transparent: true,
    })
    cleanup.push(() => material.dispose())
    const scene = new THREE.Scene()
    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)
    cleanup.push(() => scene.clear())
    const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, -1000, 1000)
    camera.position.z = 2
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" })
    cleanup.push(() => { renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove() })
    renderer.domElement.className = "distortion-text-canvas"
    renderer.domElement.setAttribute("aria-hidden", "true")
    renderer.setClearColor(options.canvasBackground, 1)
    container.appendChild(renderer.domElement)
    const mouse = { x: 0, y: 0, vX: 0, vY: 0 }
    let sampled = false, visible = false, paused = !!options.paused, frameId = 0, last = 0, amplitude = 0
    const media = win.matchMedia("(prefers-reduced-motion: reduce)")
    let reduced = media.matches
    const active = () => !disposed && visible && !paused && !reduced && !doc.hidden
    const render = () => { if (!disposed && visible && !doc.hidden) renderer.render(scene, camera) }
    const clear = () => {
      data.fill(0); displacement.needsUpdate = true
      mouse.vX = mouse.vY = amplitude = 0
      sampled = false
    }
    const stop = () => {
      if (frameId) win.cancelAnimationFrame(frameId)
      frameId = 0; last = 0
      sampled = false; mouse.vX = mouse.vY = 0
    }
    cleanup.push(stop)
    const frame = (now: number) => {
      frameId = 0
      if (!active()) return
      amplitude = updateDistortionField(data, 15, mouse, last ? Math.min((now - last) / 1000, 0.05) : 1 / 60)
      last = now
      displacement.needsUpdate = true
      if (amplitude < 0.0001 && Math.abs(mouse.vX) + Math.abs(mouse.vY) < 0.00001) {
        clear(); last = 0; render(); return
      }
      render()
      frameId = win.requestAnimationFrame(frame)
    }
    const start = () => { if (active() && !frameId) frameId = win.requestAnimationFrame(frame) }
    const drawText = () => {
      if (disposed) return
      context.fillStyle = options.canvasBackground
      context.fillRect(0, 0, 1600, 520)
      context.fillStyle = options.textColor
      context.textAlign = "center"; context.textBaseline = "middle"
      let fontSize = 220
      context.font = `600 ${fontSize}px ${options.fontFamily}`
      while (context.measureText(options.text).width > 1600 * 0.98 && fontSize > 40) {
        fontSize -= 4
        context.font = `600 ${fontSize}px ${options.fontFamily}`
      }
      context.fillText(options.text, 800, 260)
      texture.needsUpdate = true
      render()
    }
    const resize = () => {
      const width = container.clientWidth, height = container.clientHeight
      if (!width || !height || disposed) return
      renderer.setPixelRatio(Math.min(win.devicePixelRatio, 2))
      renderer.setSize(width, height, false)
      const aspect = width / height
      mesh.scale.set(aspect, 1, 1)
      camera.left = -aspect / 2; camera.right = aspect / 2
      camera.updateProjectionMatrix()
      stop(); clear(); render()
    }
    const pointerMove = (event: PointerEvent) => {
      if (!active() || event.pointerType === "touch") return
      const rect = container.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const x = (event.clientX - rect.left) / rect.width
      const y = 1 - (event.clientY - rect.top) / rect.height
      if (sampled) { mouse.vX += x - mouse.x; mouse.vY += y - mouse.y }
      Object.assign(mouse, { x, y })
      sampled = true
      if (mouse.vX || mouse.vY) start()
    }
    listen(container, "pointermove", pointerMove as EventListener)
    listen(container, "pointerleave", () => { sampled = false; mouse.vX = mouse.vY = 0; if (amplitude) start() })
    listen(doc, "visibilitychange", () => { if (doc.hidden) stop(); else { render(); if (amplitude) start() } })
    listen(media, "change", () => { reduced = media.matches; stop(); if (reduced) clear(); render(); if (amplitude) start() })
    listen(renderer.domElement, "webglcontextlost", event => {
      event.preventDefault(); destroy(); options.onReady?.(false)
    })
    const sizeObserver = new ResizeObserver(resize)
    cleanup.push(() => sizeObserver.disconnect())
    sizeObserver.observe(container)
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (!visible) stop()
      else { render(); if (amplitude) start() }
    })
    cleanup.push(() => intersection.disconnect())
    intersection.observe(container)
    drawText(); resize()
    if (doc.fonts) {
      void doc.fonts.load(`600 220px ${options.fontFamily}`, options.text).then(drawText).catch(() => {})
      listen(doc.fonts, "loadingdone", drawText)
    }
    options.onReady?.(true)
    return { destroy, setPaused(value: boolean) { paused = value; if (paused) stop(); else { render(); if (amplitude) start() } } }
  } catch (error) { destroy(); throw error }
}
