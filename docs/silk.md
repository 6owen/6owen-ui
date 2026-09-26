# Silk background

Ported from `work-agent/apps/web/src/components/custom-ui/silk.tsx`. The original vertex and fragment shaders are preserved, including the local two-color mapping: `color` controls the shadows and `highlightColor` controls the highlights.

## Usage

```tsx
import { Silk } from '@/components/ui/silk'

export function Hero() {
  return (
    <section className="relative h-[400px] overflow-hidden rounded-2xl">
      <div className="absolute inset-0">
        <Silk color="#cacecb" highlightColor="#ffffff" noiseIntensity={0.4} />
      </div>
      <div className="relative z-10 p-8">
        <h1>Your content</h1>
      </div>
    </section>
  )
}
```

The parent must have a height. The component is decorative (`aria-hidden`) and does not intercept pointer input. Keep foreground text contrast appropriate for the chosen colors. A default import is also supported, matching the original file.

## Props

| Prop | Default | Meaning |
| --- | --- | --- |
| `color` | `#7B7481` | Shadow color, six-digit hex |
| `highlightColor` | `#ffffff` | Highlight color, six-digit hex |
| `speed` | `5` | Animation speed; `0` stops time-driven movement |
| `scale` | `1` | Original shader pattern scale |
| `noiseIntensity` | `1.5` | Grain intensity |
| `rotation` | `0` | Pattern rotation in radians |
| `paused` | `false` | Freeze at the current animation time |
| `className` | — | Additional wrapper classes |

The preview's Work Agent preset uses `color="#cacecb"` and `noiseIntensity={0.4}`, matching the source project's authentication panel. Original restores the component defaults. The preview updates its example as controls change.

The configuration panel uses the shared [Customize Card](customize-card.md): a compact 14px header with 8px vertical padding, `mb-1` below the header and `rounded-xl` card surfaces. The configuration controls remain on the Silk page; the Card category example displays mock content.

## Runtime and installation

The component uses React Three Fiber, Three.js and WebGL. The registry entry contains `silk.tsx`, `silk.css`, the upstream license and dependency declarations, including `@types/three` for TypeScript projects. The source includes a client boundary; in frameworks that still prerender WebGL components, mount it on the client.

Reduced-motion preferences freeze the shader. In the component library preview, leaving the viewport or hiding the page releases the canvas; it starts again when visible. No static substitute is used when WebGL is unavailable.

## Provenance

Based on [React Bits Silk](https://reactbits.dev/backgrounds/silk), copyright David Haz. The upstream [MIT + Commons Clause license](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md) is preserved in `components/ui/silk.LICENSE.md`, including its restriction on redistributing components themselves. This local import does not grant additional redistribution rights.
