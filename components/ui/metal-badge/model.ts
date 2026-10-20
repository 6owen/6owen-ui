/**
 * Adapted from china-university's school-medal-model.ts.
 * Checks SVG visibility and supported features before generating relief.
 * Normalizes coordinates before Float32 allocation; bounds all layer offsets.
 * See SOURCES.md for source and review notes.
 */
import { Box2, DoubleSide, ExtrudeGeometry, Group, Mesh, MeshStandardMaterial, Path, Shape, Vector2, type Color, type Object3D, type Material } from "three"
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js"
import { isHiddenSvgNode, isTransparentSvgPaint, parseMetalBadgeSvg } from "./svg"

const MODEL_SIZE = 4
const THICKNESS = MODEL_SIZE * (0.17 / 4.8)
const BEVEL = MODEL_SIZE * (0.035 / 4.8)
const MAX_LAYER_OFFSET = MODEL_SIZE * (0.004 / 4.8) * 16
const CURVE_SEGMENTS = 24

export function buildMetalBadgeModel(svgText: string) {
  const data = new SVGLoader().parse(parseMetalBadgeSvg(svgText))
  const records: { color: Color; layer: number; points: Vector2[]; holes: Vector2[][] }[] = []
  const bounds = new Box2()
  let layer = 0, pointCount = 0
  for (const path of data.paths) {
    const style = path.userData?.style as Record<string, string | number> | undefined
    const node = path.userData?.node as Element | undefined
    if ((node && isHiddenSvgNode(node)) || style?.visibility === "hidden" || style?.visibility === "collapse" || Number(style?.opacity ?? 1) <= 0) continue
    if (style?.stroke && style.stroke !== "none" && !isTransparentSvgPaint(style.stroke) && Number(style.strokeOpacity ?? 1) > 0 && Number(style.strokeWidth ?? 1) > 0) {
      throw new Error("Outline SVG strokes as filled paths before conversion.")
    }
    if (style?.fill === "none" || isTransparentSvgPaint(style?.fill) || Number(style?.fillOpacity ?? 1) <= 0) continue
    if (String(style?.fill ?? "").startsWith("url(")) throw new Error("Convert gradient or pattern fills to solid colors before conversion.")
    const shapes = path.toShapes()
    for (const shape of shapes) {
      const { shape: points, holes } = shape.extractPoints(CURVE_SEGMENTS)
      if (points.length < 3) continue
      pointCount += points.length + holes.reduce((sum, hole) => sum + hole.length, 0)
      if (pointCount > 100_000 || records.length >= 2_000) throw new Error("SVG is too complex. Simplify the paths before conversion.")
      for (const point of [...points, ...holes.flat()]) {
        if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) throw new Error("SVG has invalid path coordinates.")
        bounds.expandByPoint(point)
      }
      records.push({ color: path.color.clone(), layer, points, holes })
    }
    if (shapes.length) layer++
  }
  const extent = bounds.getSize(new Vector2())
  const dimension = Math.max(extent.x, extent.y)
  if (!records.length || !Number.isFinite(dimension) || dimension <= 0) throw new Error("SVG has no supported visible filled shapes.")
  const scale = (MODEL_SIZE - BEVEL * 2) / dimension
  const center = bounds.getCenter(new Vector2())
  const normalize = (point: Vector2) => new Vector2((point.x - center.x) * scale, (point.y - center.y) * scale)
  const model = new Group()
  model.name = "metal-badge-model"
  const layers = new Group()
  layers.name = "metal-badge-layers"
  layers.scale.y = -1
  model.add(layers)
  try {
    for (const record of records) {
      const shape = new Shape(record.points.map(normalize))
      shape.holes = record.holes.map(points => new Path(points.map(normalize)))
      const geometry = new ExtrudeGeometry(shape, { bevelEnabled: true, bevelSegments: 3, bevelSize: BEVEL, bevelThickness: BEVEL, curveSegments: CURVE_SEGMENTS, depth: THICKNESS, steps: 1 })
      const material = new MeshStandardMaterial({ color: record.color, metalness: 0.9, roughness: 0.28, side: DoubleSide })
      const mesh = new Mesh(geometry, material)
      layers.add(mesh)
      geometry.translate(0, 0, -THICKNESS / 2)
      if (!geometry.getAttribute("position").array.every(Number.isFinite)) throw new Error("SVG could not be triangulated into a finite model.")
      mesh.position.z = record.layer * Math.min(MAX_LAYER_OFFSET / Math.max(layer - 1, 1), MODEL_SIZE * (0.004 / 4.8))
      material.polygonOffset = true
      material.polygonOffsetFactor = -record.layer
      material.polygonOffsetUnits = -record.layer
    }
    return model
  } catch (error) {
    disposeMetalBadgeModel(model)
    throw error
  }
}

export function disposeMetalBadgeModel(model: Object3D) {
  const geometries = new Set<ExtrudeGeometry>()
  const materials = new Set<Material>()
  model.traverse(child => {
    if (!(child instanceof Mesh)) return
    geometries.add(child.geometry)
    for (const material of Array.isArray(child.material) ? child.material : [child.material]) materials.add(material)
  })
  geometries.forEach(geometry => geometry.dispose())
  materials.forEach(material => material.dispose())
  model.clear()
}
