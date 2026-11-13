/*
[INPUT]: Three.js WebGL renderer、DOM 容器、品牌文字、主题色与鼠标移动。
[OUTPUT]: 复刻旧站 Footer 的可交互文字扭曲 shader 画布，并在卸载时完整释放 GPU/事件资源。
[POS]: 位于 `/_app/-components/layout/footer`，作为 Footer 桌面端固定品牌视觉的私有组件。

[PROTOCOL]:
1. 一旦本文件逻辑变化，必须同步更新 Header 与所属 `.folder.md`。
2. 更新后必须检查浅色/深色主题、画布尺寸、鼠标交互与 WebGL 资源释放。
*/

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { cn } from '@/lib/utils'

type DistortionTextPanelProps = {
  canvasBackground?: string
  className?: string
  text?: string
  textColor?: string
}

type EffectOptions = {
  canvasBackground: string
  grid: number
  mouseRadius: number
  relaxation: number
  strength: number
  text: string
  textColor: string
}

function createTextTexture(
  text: string,
  textColor: string,
  background: string,
) {
  const canvas = document.createElement('canvas')
  canvas.width = 1600
  canvas.height = 520
  const context = canvas.getContext('2d')

  if (!context) return null

  context.fillStyle = background
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.fillStyle = textColor
  context.textAlign = 'center'
  context.textBaseline = 'middle'

  const maxWidth = canvas.width * 0.98
  let fontSize = 220
  context.font = `600 ${fontSize}px 'Outfit', sans-serif`
  let metrics = context.measureText(text)

  while (metrics.width > maxWidth && fontSize > 40) {
    fontSize -= 4
    context.font = `600 ${fontSize}px 'Outfit', sans-serif`
    metrics = context.measureText(text)
  }

  context.fillText(text, canvas.width / 2, canvas.height / 2)

  const texture = new THREE.CanvasTexture(canvas)
  texture.minFilter = THREE.LinearFilter
  texture.magFilter = THREE.LinearFilter
  texture.generateMipmaps = false
  texture.needsUpdate = true
  return texture
}

class DistortionEffect {
  private readonly camera: THREE.OrthographicCamera
  private readonly container: HTMLDivElement
  private dataArray!: Float32Array<ArrayBuffer>
  private dataTexture!: THREE.DataTexture
  private geometry!: THREE.PlaneGeometry
  private readonly grid: number
  private material!: THREE.ShaderMaterial
  private readonly mesh: THREE.Mesh
  private readonly mouseRadius: number
  private readonly relaxation: number
  private readonly renderer: THREE.WebGLRenderer
  private readonly resizeObserver: ResizeObserver
  private readonly scene: THREE.Scene
  private readonly strength: number
  private readonly text: string
  private readonly canvasBackground: string
  private readonly textColor: string
  private animationId = 0
  private readonly mouse = {
    prevX: 0,
    prevY: 0,
    vX: 0,
    vY: 0,
    x: 0,
    y: 0,
  }
  private readonly uniforms: {
    resolution: { value: THREE.Vector4 }
    time: { value: number }
    uDataTexture: { value: THREE.DataTexture | null }
    uTexture: { value: THREE.Texture | null }
  }

  constructor(container: HTMLDivElement, options: EffectOptions) {
    this.container = container
    this.grid = options.grid
    this.mouseRadius = options.mouseRadius
    this.strength = options.strength
    this.relaxation = options.relaxation
    this.text = options.text
    this.canvasBackground = options.canvasBackground
    this.textColor = options.textColor
    this.scene = new THREE.Scene()
    this.renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.setClearColor(this.canvasBackground, 1)
    this.renderer.domElement.className = 'block h-full w-full'
    this.container.appendChild(this.renderer.domElement)

    this.camera = new THREE.OrthographicCamera(0, 0, 0, 0, -1000, 1000)
    this.camera.position.z = 2
    this.uniforms = {
      resolution: { value: new THREE.Vector4() },
      time: { value: 0 },
      uDataTexture: { value: null },
      uTexture: { value: null },
    }
    this.setTextTexture()
    this.createDataTexture()

    const vertexShader = `
      uniform float time;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `
    const fragmentShader = `
      uniform sampler2D uDataTexture;
      uniform sampler2D uTexture;
      varying vec2 vUv;

      void main() {
        vec4 offset = texture2D(uDataTexture, vUv);
        gl_FragColor = texture2D(uTexture, vUv - 0.02 * offset.rg);
      }
    `

    this.material = new THREE.ShaderMaterial({
      fragmentShader,
      side: THREE.DoubleSide,
      transparent: true,
      uniforms: this.uniforms,
      vertexShader,
    })
    this.geometry = new THREE.PlaneGeometry(1, 1, this.grid - 1, this.grid - 1)
    this.mesh = new THREE.Mesh(this.geometry, this.material)
    this.scene.add(this.mesh)

    this.container.addEventListener('mousemove', this.handleMouseMove)
    this.container.addEventListener('mouseleave', this.handleMouseLeave)
    this.resizeObserver = new ResizeObserver(this.resize)
    this.resizeObserver.observe(this.container)
    this.resize()
    this.animate()
  }

  private readonly handleMouseMove = (event: MouseEvent) => {
    const rect = this.container.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = 1 - (event.clientY - rect.top) / rect.height

    this.mouse.vX = x - this.mouse.prevX
    this.mouse.vY = y - this.mouse.prevY
    Object.assign(this.mouse, { prevX: x, prevY: y, x, y })
  }

  private readonly handleMouseLeave = () => {
    Object.assign(this.mouse, {
      prevX: 0,
      prevY: 0,
      vX: 0,
      vY: 0,
      x: 0,
      y: 0,
    })
  }

  private readonly resize = () => {
    const width = this.container.offsetWidth
    const height = this.container.offsetHeight
    if (!width || !height) return

    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.setSize(width, height, false)
    this.renderer.setClearColor(this.canvasBackground, 1)

    const aspect = width / height
    this.mesh.scale.set(aspect, 1, 1)
    this.camera.left = -aspect / 2
    this.camera.right = aspect / 2
    this.camera.top = 0.5
    this.camera.bottom = -0.5
    this.camera.updateProjectionMatrix()
    this.uniforms.resolution.value.set(width, height, 1, 1)
    this.resetDataTexture()
  }

  private createDataTexture() {
    this.dataArray = new Float32Array(4 * this.grid * this.grid)
    this.dataTexture = new THREE.DataTexture(
      this.dataArray,
      this.grid,
      this.grid,
      THREE.RGBAFormat,
      THREE.FloatType,
    )
    this.dataTexture.needsUpdate = true
    this.uniforms.uDataTexture.value = this.dataTexture
  }

  private resetDataTexture() {
    this.dataArray.fill(0)
    this.dataTexture.needsUpdate = true
  }

  private setTextTexture() {
    const texture = createTextTexture(
      this.text,
      this.textColor,
      this.canvasBackground,
    )
    if (!texture) return

    this.uniforms.uTexture.value?.dispose()
    this.uniforms.uTexture.value = texture
  }

  private updateDataTexture() {
    const data = this.dataArray
    const size = this.grid

    for (let index = 0; index < size * size; index += 1) {
      data[4 * index] *= this.relaxation
      data[4 * index + 1] *= this.relaxation
    }

    const mouseX = size * this.mouse.x
    const mouseY = size * this.mouse.y
    const radius = size * this.mouseRadius

    for (let column = 0; column < size; column += 1) {
      for (let row = 0; row < size; row += 1) {
        const distance = (mouseX - column) ** 2 + (mouseY - row) ** 2
        if (distance >= radius * radius) continue

        const index = 4 * (column + size * row)
        const falloff = Math.min(radius / Math.sqrt(distance || 1), 10)
        data[index] += 100 * this.strength * this.mouse.vX * falloff
        data[index + 1] -= 100 * this.strength * this.mouse.vY * falloff
      }
    }

    this.dataTexture.needsUpdate = true
  }

  private readonly animate = () => {
    this.animationId = window.requestAnimationFrame(this.animate)
    this.uniforms.time.value += 0.05
    this.updateDataTexture()
    this.renderer.render(this.scene, this.camera)
  }

  destroy() {
    window.cancelAnimationFrame(this.animationId)
    this.resizeObserver.disconnect()
    this.container.removeEventListener('mousemove', this.handleMouseMove)
    this.container.removeEventListener('mouseleave', this.handleMouseLeave)
    this.geometry.dispose()
    this.material.dispose()
    this.dataTexture.dispose()
    this.uniforms.uTexture.value?.dispose()
    this.renderer.dispose()
    this.renderer.forceContextLoss()
    this.renderer.domElement.remove()
  }
}

export function DistortionTextPanel({
  canvasBackground = '#0b0f12',
  className,
  text = '中国大学校徽下载',
  textColor = '#f8fafc',
}: DistortionTextPanelProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const effect = new DistortionEffect(container, {
      canvasBackground,
      grid: 15,
      mouseRadius: 0.25,
      relaxation: 0.9,
      strength: 0.15,
      text,
      textColor,
    })
    return () => {
      effect.destroy()
    }
  }, [canvasBackground, text, textColor])

  return (
    <div className={cn('relative h-full w-full', className)}>
      <div
        ref={containerRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      />
    </div>
  )
}
