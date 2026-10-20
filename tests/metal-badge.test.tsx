import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Mesh, Raycaster, Vector3 } from 'three'
import { buildMetalBadgeModel as buildModel, disposeMetalBadgeModel as disposeModel } from '../components/ui/metal-badge/model'

Object.defineProperty(globalThis, 'DOMParser', { configurable: true, value: window.DOMParser })
Object.defineProperty(globalThis, 'XMLSerializer', { configurable: true, value: window.XMLSerializer })
const svg = (content: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${content}</svg>`
function meshes(model: ReturnType<typeof buildModel>) {
  const result: Mesh[] = []
  model.traverse(node => { if (node instanceof Mesh) result.push(node) })
  return result
}
function checkModel(source: string, check: (model: ReturnType<typeof buildModel>) => void) {
  const model = buildModel(source)
  try { check(model) } finally { disposeModel(model) }
}

test('a filled SVG becomes a finite centered metal relief of consistent size', () => {
  checkModel(svg('<rect x="10" y="10" width="80" height="80" fill="#244776"/>'), model => {
    const bounds = new Box3().setFromObject(model)
    const size = bounds.getSize(new Vector3())
    assert.ok(Math.abs(Math.max(size.x, size.y) - 4) < 0.1)
    assert.ok(size.z > 0.1 && size.z < 0.3)
    assert.ok(bounds.getCenter(new Vector3()).length() < 0.001)
  })
})

test('hidden artwork never becomes a giant solid block or shrinks the visible badge', () => {
  checkModel(svg('<g display="none"><rect width="10000" height="10000"/></g><rect x="10" y="10" width="80" height="80" fill="#244776"/>'), model => {
    assert.equal(meshes(model).length, 1, 'display:none geometry must not enter bounds or extrusion')
  })
})

test('zero-opacity and hidden groups are absent from the relief', () => {
  checkModel(svg('<g opacity="0"><rect width="10000" height="10000"/></g><g visibility="hidden"><circle r="1000"/></g><rect width="80" height="80"/>'), model => {
    assert.equal(meshes(model).length, 1)
  })
})

test('transparent hit areas never become solid metal or affect normalization', () => {
  for (const paint of ['transparent', 'rgba(0,0,0,0)', '#ff000000']) {
    checkModel(svg(`<rect width="10000" height="10000" fill="${paint}"/><rect width="80" height="80"/>`), model => {
      assert.equal(meshes(model).length, 1)
    })
  }
})

test('unused SVG definition containers never become visible geometry', () => {
  checkModel(svg('<clipPath id="unused"><rect width="10000" height="10000"/></clipPath><rect width="80" height="80"/>'), model => {
    assert.equal(meshes(model).length, 1)
  })
})

test('thin tips and tiny SVG features cannot extrude into spikes outside the artwork', () => {
  checkModel(svg('<rect x="0" y="0" width="100" height="100"/><path d="M20 20L80 20.00001L80 20.00002Z"/>'), model => {
    const size = new Box3().setFromObject(model).getSize(new Vector3())
    assert.ok(size.x <= 4.1 && size.y <= 4.1, `Unexpected spike: ${size.x} × ${size.y}`)
    for (const mesh of meshes(model)) assert.ok([...mesh.geometry.getAttribute('position').array].every(Number.isFinite))
  })
})

test('dense overlapping paths retain distinct relief planes after the 16th path', () => {
  checkModel(svg(Array.from({ length: 40 }, (_, i) => `<rect x="${i / 10}" y="${i / 10}" width="80" height="80"/>`).join('')), model => {
    assert.equal(new Set(meshes(model).map(mesh => mesh.position.z)).size, 40)
    assert.ok(new Box3().setFromObject(model).getSize(new Vector3()).z < 0.3)
  })
})

test('unsupported clipping produces an actionable error instead of silently casting the wrong silhouette', () => {
  assert.throws(() => buildModel(svg('<defs><clipPath id="cut"><circle cx="50" cy="50" r="30"/></clipPath></defs><rect width="100" height="100" clip-path="url(#cut)"/>')), /clip|outline|flatten/i)
})

test('geometry and material disposal releases each owned resource once', () => {
  const model = buildModel(svg('<rect width="80" height="80"/>'))
  let geometries = 0, materials = 0
  for (const mesh of meshes(model)) {
    mesh.geometry.addEventListener('dispose', () => geometries++)
    const values = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
    values.forEach(material => material.addEventListener('dispose', () => materials++))
  }
  disposeModel(model)
  assert.equal(geometries, 1)
  assert.equal(materials, 1)
  disposeModel(model)
  assert.equal(geometries, 1)
  assert.equal(materials, 1)
})

test('large coordinate offsets are normalized before Float32 extrusion loses the detail', () => {
  checkModel(svg('<rect x="10000000000" y="10000000000" width="100" height="100"/>'), model => {
    const size = new Box3().setFromObject(model).getSize(new Vector3())
    assert.ok(Math.abs(size.x - 4) < 0.05 && Math.abs(size.y - 4) < 0.05)
  })
})

test('compound even-odd paths preserve holes rather than filling the badge center', () => {
  checkModel(svg('<path fill-rule="evenodd" d="M0 0H100V100H0Z M25 25H75V75H25Z"/>'), model => {
    model.updateMatrixWorld(true)
    assert.equal(new Raycaster(new Vector3(0, 0, 5), new Vector3(0, 0, -1)).intersectObject(model, true).length, 0)
    assert.ok(new Raycaster(new Vector3(1.6, 0, 5), new Vector3(0, 0, -1)).intersectObject(model, true).length > 0)
  })
})

test('strokes, text, masks and CSS visibility are rejected instead of silently changing artwork', () => {
  for (const content of ['<circle r="40" fill="none" stroke="red"/>', '<text x="0" y="30">A</text>', '<rect width="80" height="80" mask="url(#a)"/>', '<style>.hidden{display:none}</style><rect class="hidden" width="80" height="80"/>']) {
    assert.throws(() => buildModel(svg(content)), /outline|filled|flatten/i)
  }
})
