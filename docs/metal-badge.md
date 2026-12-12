# Metal Badge

A React component adapted from the user's local `china-university` SchoolMedalPreview. It casts supported SVG artwork into a shallow metallic relief while retaining the original camera, neutral lighting, bevel and material settings.

Preview: [`detail.html?t=metal-badge`](https://6owen-ui.netlify.app/detail.html?t=metal-badge). Install using the command on the detail page or [`r/metal-badge.json`](https://6owen-ui.netlify.app/r/metal-badge.json).

```tsx
import { useRef } from "react"
import { MetalBadge, type MetalBadgeHandle } from "@/components/ui/metal-badge"

export function Badge({ svgText }: { svgText: string }) {
  const badge = useRef<MetalBadgeHandle>(null)
  return <>
    <MetalBadge
      ref={badge}
      svg={svgText}
      title="Studio seal"
      finish="original"
      roughness={0.28}
      autoRotate
      style={{ height: 420 }}
      onError={error => console.error(error.message)}
    />
    <button onClick={() => badge.current?.resetView()}>Reset view</button>
  </>
}
```

The component imports its own scoped CSS. React and Three.js are required; the registry also installs `@types/three`. Browser WebGL is required. The default surface is 420px high; use `className` or `style` to change size. The camera adapts to narrow containers and DPR is capped at 2.

| Prop | Default | Behavior |
| --- | --- | --- |
| `svg` | required | SVG markup containing solid filled vector shapes |
| `title` | `Metal badge` | Accessible canvas description |
| `finish` | `original` | Original enamel colors, `gold`, `silver` or `copper` |
| `roughness` | `0.28` | Clamped between 0.05 and 1 |
| `autoRotate` | `true` | Idle rotation; reduced-motion preferences disable it |
| `onError` | — | Reports conversion, WebGL and rendering errors |

Drag to rotate and use the wheel to zoom. Ref method `resetView()` restores the view. Updating artwork or appearance reuses the WebGL renderer and camera. Geometry/materials from the previous artwork are disposed. Invalid artwork displays a message; applying valid artwork restores the preview. A lost WebGL context requires remounting or reloading.

## SVG requirements

Supported artwork uses solid-filled paths, rectangles, circles, ellipses and polygons, including transforms and ordinary compound paths with holes. Invisible `display:none`, hidden visibility, and zero-opacity geometry do not become metal. Partial transparency is interpreted as solid enamel; this is a relief reinterpretation rather than a pixel-identical SVG renderer.

Convert strokes and text to filled outlines. Expand referenced symbols and flatten clipping, masks, filters and marker effects. Replace gradient/pattern fills with solid colors. Embedded CSS color rules can be read by SVGLoader; CSS visibility/effect rules require flattening. Unsupported features produce a conversion message rather than a misleading model. Highly complex paths have size, coordinate, shape and sampled-point limits. Self-intersecting contours should be resolved into simple filled outlines before conversion.

The preview includes three synthetic artwork presets, finish and roughness controls, rotation controls, an SVG editor with explicit Apply, and the original SVG thumbnail for comparison. It contains no production university artwork.

Review findings and remaining limits: [Metal Badge code review](metal-badge-review.md). Source map: [SOURCES.md](../components/ui/metal-badge/SOURCES.md). Three.js [license](../components/ui/metal-badge/THREE.LICENSE.txt).

Validate with `npm run test:metal-badge`, `npm run check:components` and `npm run build:site`.
