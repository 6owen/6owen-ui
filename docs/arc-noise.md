# Arc Noise

**Background → Noise**, alongside Zed Noise and the Canvas Noise component.

Preview: `detail.html?t=arc-noise`. Install: `r/arc-noise.json`.

```tsx
import { ArcNoise } from '@/components/ui/arc-noise'

<div className="relative isolate overflow-hidden rounded-xl bg-pink-100 p-8">
  <ArcNoise opacity={0.1} />
  <div className="relative z-10">Your content</div>
</div>
```

The component is an absolute, repeating decorative overlay. It inherits its parent’s radius, is hidden from assistive technology, and does not intercept clicks. Supply a positioned parent and put content above the overlay. `className`, `style`, div props and a forwarded div ref are supported.

| Prop | Default | Meaning |
| --- | --- | --- |
| `opacity` | `0.1` | Opacity from 0 to 1. This is the library’s display default, not a claim about Arc’s site settings. |
| `tileSize` | `220` | Size of the repeating tile in CSS pixels; preserves the source resolution by default. |

The original PNG from [arc.net/noise-light.png](https://arc.net/noise-light.png) is saved unchanged at `assets/textures/arc-noise.png` and embedded in the stylesheet. Both the preview and registry work without loading Arc’s server. The image is 220 × 220 pixels and 33,358 bytes. SHA-256: `dc4fba08bccc9324b35e0cc3163388996dfa8ecaaba70b3d5d7337ba8e93a766`.
