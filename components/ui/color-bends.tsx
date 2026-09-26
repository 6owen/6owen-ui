"use client"

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react"
import * as THREE from "three"
import { cn } from "../lib/utils"
import "./color-bends.css"

/**
 * ColorBends from the BoAI landing page's React Bits component.
 * The original vertex and fragment shaders are preserved without modification.
 * Library additions: scoped CSS, lazy visible rendering, pause/reduced motion and cleanup.
 * Upstream: https://reactbits.dev/backgrounds/color-bends
 * Copyright 2026 David Haz; see react-bits.LICENSE.md (MIT + Commons Clause).
 */
export interface ColorBendsProps {
  className?: string
  style?: CSSProperties
  rotation?: number
  speed?: number
  colors?: readonly string[]
  transparent?: boolean
  autoRotate?: number
  scale?: number
  frequency?: number
  warpStrength?: number
  mouseInfluence?: number
  parallax?: number
  noise?: number
  iterations?: number
  intensity?: number
  bandWidth?: number
  paused?: boolean
  respectReducedMotion?: boolean
}

const MAX_COLORS = 8 as const
const emptyColors: readonly string[] = []
const motionQuery = "(prefers-reduced-motion: reduce)"
const subscribeToMotion = (onChange: () => void) => {
  const media = window.matchMedia(motionQuery)
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

const frag = `
#define MAX_COLORS ${MAX_COLORS}
uniform vec2 uCanvas;
uniform float uTime;
uniform float uSpeed;
uniform vec2 uRot;
uniform int uColorCount;
uniform vec3 uColors[MAX_COLORS];
uniform int uTransparent;
uniform float uScale;
uniform float uFrequency;
uniform float uWarpStrength;
uniform vec2 uPointer; // in NDC [-1,1]
uniform float uMouseInfluence;
uniform float uParallax;
uniform float uNoise;
uniform int uIterations;
uniform float uIntensity;
uniform float uBandWidth;
varying vec2 vUv;

void main() {
  float t = uTime * uSpeed;
  vec2 p = vUv * 2.0 - 1.0;
  p += uPointer * uParallax * 0.1;
  vec2 rp = vec2(p.x * uRot.x - p.y * uRot.y, p.x * uRot.y + p.y * uRot.x);
  vec2 q = vec2(rp.x * (uCanvas.x / uCanvas.y), rp.y);
  q /= max(uScale, 0.0001);
  q /= 0.5 + 0.2 * dot(q, q);
  q += 0.2 * cos(t) - 7.56;
  vec2 toward = (uPointer - rp);
  q += toward * uMouseInfluence * 0.2;

    for (int j = 0; j < 5; j++) {
      if (j >= uIterations - 1) break;
      vec2 rr = sin(1.5 * (q.yx * uFrequency) + 2.0 * cos(q * uFrequency));
      q += (rr - q) * 0.15;
    }

    vec3 col = vec3(0.0);
    float a = 1.0;

    if (uColorCount > 0) {
      vec2 s = q;
      vec3 sumCol = vec3(0.0);
      float cover = 0.0;
      for (int i = 0; i < MAX_COLORS; ++i) {
            if (i >= uColorCount) break;
            s -= 0.01;
            vec2 r = sin(1.5 * (s.yx * uFrequency) + 2.0 * cos(s * uFrequency));
            float m0 = length(r + sin(5.0 * r.y * uFrequency - 3.0 * t + float(i)) / 4.0);
            float kBelow = clamp(uWarpStrength, 0.0, 1.0);
            float kMix = pow(kBelow, 0.3); // strong response across 0..1
            float gain = 1.0 + max(uWarpStrength - 1.0, 0.0); // allow >1 to amplify displacement
            vec2 disp = (r - s) * kBelow;
            vec2 warped = s + disp * gain;
            float m1 = length(warped + sin(5.0 * warped.y * uFrequency - 3.0 * t + float(i)) / 4.0);
            float m = mix(m0, m1, kMix);
            float w = 1.0 - exp(-uBandWidth / exp(uBandWidth * m));
            sumCol += uColors[i] * w;
            cover = max(cover, w);
      }
      col = clamp(sumCol, 0.0, 1.0);
      a = uTransparent > 0 ? cover : 1.0;
    } else {
        vec2 s = q;
        for (int k = 0; k < 3; ++k) {
            s -= 0.01;
            vec2 r = sin(1.5 * (s.yx * uFrequency) + 2.0 * cos(s * uFrequency));
            float m0 = length(r + sin(5.0 * r.y * uFrequency - 3.0 * t + float(k)) / 4.0);
            float kBelow = clamp(uWarpStrength, 0.0, 1.0);
            float kMix = pow(kBelow, 0.3);
            float gain = 1.0 + max(uWarpStrength - 1.0, 0.0);
            vec2 disp = (r - s) * kBelow;
            vec2 warped = s + disp * gain;
            float m1 = length(warped + sin(5.0 * warped.y * uFrequency - 3.0 * t + float(k)) / 4.0);
            float m = mix(m0, m1, kMix);
            col[k] = 1.0 - exp(-uBandWidth / exp(uBandWidth * m));
        }
        a = uTransparent > 0 ? max(max(col.r, col.g), col.b) : 1.0;
    }

    col *= uIntensity;

    if (uNoise > 0.0001) {
      float n = fract(sin(dot(gl_FragCoord.xy + vec2(uTime), vec2(12.9898, 78.233))) * 43758.5453123);
      col += (n - 0.5) * uNoise;
      col = clamp(col, 0.0, 1.0);
    }

    vec3 rgb = (uTransparent > 0) ? col * a : col;
    gl_FragColor = vec4(rgb, a);
}
`

const vert = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`

export function ColorBends({
  className, style, rotation = 90, speed = 0.2, colors = emptyColors,
  transparent = true, autoRotate = 0, scale = 1, frequency = 1,
  warpStrength = 1, mouseInfluence = 1, parallax = 0.5, noise = 0.15,
  iterations = 1, intensity = 1.5, bandWidth = 6, paused = false,
  respectReducedMotion = true,
}: ColorBendsProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const refreshRef = useRef<(() => void) | null>(null)
  const elapsedRef = useRef(0)
  const [visible, setVisible] = useState(false)
  const reducedMotion = useSyncExternalStore(subscribeToMotion, () => window.matchMedia(motionQuery).matches, () => false)
  const frozen = paused || (respectReducedMotion && reducedMotion)
  const latest = useRef({ rotation, speed, colors, transparent, autoRotate, scale, frequency, warpStrength, mouseInfluence, parallax, noise, iterations, intensity, bandWidth, frozen })
  latest.current = { rotation, speed, colors, transparent, autoRotate, scale, frequency, warpStrength, mouseInfluence, parallax, noise, iterations, intensity, bandWidth, frozen }

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    let intersects = typeof IntersectionObserver === "undefined"
    const update = () => setVisible(intersects && !document.hidden)
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      intersects = entry.isIntersecting
      update()
    })
    observer?.observe(container)
    document.addEventListener("visibilitychange", update)
    update()
    return () => {
      observer?.disconnect()
      document.removeEventListener("visibilitychange", update)
    }
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container || !visible) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "high-performance" })
    } catch {
      container.dataset.webgl = "unavailable"
      return
    }
    container.dataset.webgl = "ready"
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const geometry = new THREE.PlaneGeometry(2, 2)
    const material = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      premultipliedAlpha: true,
      transparent: true,
      uniforms: {
        uBandWidth: { value: 6 },
        uCanvas: { value: new THREE.Vector2(1, 1) },
        uColorCount: { value: 0 },
        uColors: { value: Array.from({ length: MAX_COLORS }, () => new THREE.Vector3()) },
        uFrequency: { value: 1 },
        uIntensity: { value: 1.5 },
        uIterations: { value: 1 },
        uMouseInfluence: { value: 1 },
        uNoise: { value: 0.15 },
        uParallax: { value: 0.5 },
        uPointer: { value: new THREE.Vector2() },
        uRot: { value: new THREE.Vector2(1, 0) },
        uScale: { value: 1 },
        uSpeed: { value: 0.2 },
        uTime: { value: elapsedRef.current },
        uTransparent: { value: 1 },
        uWarpStrength: { value: 1 },
      },
    })
    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)
    container.append(renderer.domElement)
    const pointerCurrent = new THREE.Vector2()
    const pointerTarget = new THREE.Vector2()
    let frame = 0
    let lastTime: number | null = null
    let contextLost = false

    const applySettings = () => {
      const settings = latest.current
      for (const [uniform, value] of Object.entries({
        uSpeed: settings.speed, uScale: settings.scale, uFrequency: settings.frequency,
        uWarpStrength: settings.warpStrength, uMouseInfluence: settings.mouseInfluence,
        uParallax: settings.parallax, uNoise: settings.noise, uIterations: settings.iterations,
        uIntensity: settings.intensity, uBandWidth: settings.bandWidth,
        uTransparent: settings.transparent ? 1 : 0,
      })) material.uniforms[uniform].value = value
      const validColors = settings.colors.filter(color => /^#?(?:[\da-f]{3}|[\da-f]{6})$/i.test(color)).slice(0, MAX_COLORS)
      const vectors = material.uniforms.uColors.value as THREE.Vector3[]
      vectors.forEach((vector, index) => {
        const raw = validColors[index]?.replace("#", "")
        if (!raw) { vector.set(0, 0, 0); return }
        const hex = raw.length === 3 ? raw.split("").map(char => char + char).join("") : raw
        vector.set(parseInt(hex.slice(0, 2), 16) / 255, parseInt(hex.slice(2, 4), 16) / 255, parseInt(hex.slice(4, 6), 16) / 255)
      })
      material.uniforms.uColorCount.value = validColors.length
      renderer.setClearColor(0x000000, settings.transparent ? 0 : 1)
    }

    const draw = (delta = 0) => {
      if (contextLost) return
      const settings = latest.current
      elapsedRef.current += delta
      material.uniforms.uTime.value = elapsedRef.current
      const radians = ((settings.rotation % 360) + settings.autoRotate * elapsedRef.current) * Math.PI / 180
      ;(material.uniforms.uRot.value as THREE.Vector2).set(Math.cos(radians), Math.sin(radians))
      pointerCurrent.lerp(pointerTarget, Math.min(1, delta * 8))
      ;(material.uniforms.uPointer.value as THREE.Vector2).copy(pointerCurrent)
      renderer.render(scene, camera)
    }

    const loop = (timestamp: number) => {
      frame = 0
      const delta = lastTime === null ? 0 : Math.min((timestamp - lastTime) / 1000, 0.1)
      lastTime = timestamp
      draw(latest.current.frozen ? 0 : delta)
      if (!latest.current.frozen && !contextLost) frame = requestAnimationFrame(loop)
    }

    const refresh = () => {
      cancelAnimationFrame(frame)
      frame = 0
      lastTime = null
      applySettings()
      draw()
      if (!latest.current.frozen && !contextLost) frame = requestAnimationFrame(loop)
    }
    refreshRef.current = refresh

    const resize = () => {
      const width = Math.max(1, container.clientWidth)
      const height = Math.max(1, container.clientHeight)
      renderer.setSize(width, height, false)
      ;(material.uniforms.uCanvas.value as THREE.Vector2).set(width, height)
      draw()
    }
    const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resize)
    resizeObserver?.observe(container)
    if (!resizeObserver) window.addEventListener("resize", resize)
    applySettings()
    resize()
    refresh()

    const onPointerMove = (event: PointerEvent) => {
      if (latest.current.frozen) return
      const rect = container.getBoundingClientRect()
      const x = (event.clientX - rect.left) / Math.max(1, rect.width)
      const y = (event.clientY - rect.top) / Math.max(1, rect.height)
      pointerTarget.set(x >= 0 && x <= 1 && y >= 0 && y <= 1 ? x * 2 - 1 : 0, x >= 0 && x <= 1 && y >= 0 && y <= 1 ? -(y * 2 - 1) : 0)
    }
    const onContextLost = (event: Event) => {
      event.preventDefault()
      contextLost = true
      cancelAnimationFrame(frame)
    }
    const onContextRestored = () => { contextLost = false; refresh() }
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    renderer.domElement.addEventListener("webglcontextlost", onContextLost)
    renderer.domElement.addEventListener("webglcontextrestored", onContextRestored)

    return () => {
      refreshRef.current = null
      cancelAnimationFrame(frame)
      resizeObserver?.disconnect()
      if (!resizeObserver) window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onPointerMove)
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost)
      renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored)
      scene.remove(mesh)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
      delete container.dataset.webgl
    }
  }, [visible])

  useEffect(() => {
    refreshRef.current?.()
  }, [rotation, speed, colors, transparent, autoRotate, scale, frequency, warpStrength, mouseInfluence, parallax, noise, iterations, intensity, bandWidth, frozen])

  return <div ref={containerRef} className={cn("color-bends", className)} style={style} aria-hidden="true" />
}

export default ColorBends
