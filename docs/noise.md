# Noise

A **Background → Noise** component that draws animated grayscale grain in a transparent Canvas. Place it over a card, button, hero, or any positioned surface; it is listed alongside Zed Noise and Arc Noise.

Preview: `detail.html?t=noise`. Installation entry: `r/noise.json`.

## Usage

```tsx
import { Noise } from '@/components/ui/noise'

export function GrainCard() {
  return (
    <div className="relative isolate overflow-hidden rounded-xl bg-stone-100 p-8">
      <h2>A softer finish.</h2>
      <p>The transparent grain sits over this content.</p>
      <button type="button">Continue</button>
      <Noise
        patternAlpha={15}
        patternRefreshInterval={2}
        patternSize={250}
        patternScaleX={1}
        patternScaleY={1}
      />
    </div>
  )
}
```

The default export is also available: `import Noise from '@/components/ui/noise'`. The module exports `NoiseProps`. React is the only runtime dependency. Copy the TSX, CSS, and shared `react-bits.LICENSE.md` when installing manually.

The component fills its nearest positioned parent with `width: 100%` and `height: 100%`, inherits its border radius, and uses `z-index: 1`. Give the parent `position: relative` and `isolation: isolate`; clipping is optional when the surface already supplies it. Grain can cover the foreground without blocking pointer events. To keep text entirely above the grain, give that text a positioned wrapper with a higher z-index. The Canvas is decorative, hidden from assistive technology, and excluded from keyboard focus.

## API

| Prop | Type | Default | Behavior |
| --- | --- | --- | --- |
| `patternSize` | `number` | `250` | Grain density. Higher values produce finer grains. |
| `patternScaleX` | `number` | `1` | Horizontal grain magnification. Higher values produce wider grains. |
| `patternScaleY` | `number` | `1` | Vertical grain magnification. Higher values produce taller grains. |
| `patternRefreshInterval` | `number` | `2` | Redraw every N animation frames; rounded to at least one frame. |
| `patternAlpha` | `number` | `15` | Pixel alpha from `0` to `255`, approximately `5.9%` at the default. |
| `paused` | `boolean` | `false` | Render a static frame without scheduling animation. |
| `respectReducedMotion` | `boolean` | `true` | Use a static frame when the viewer requests reduced motion. |
| `className`, `style`, other Canvas props | Native Canvas props | — | Customize the decorative layer. Canvas width and height are managed internally. |
| `ref` | `Ref<HTMLCanvasElement>` | — | References the Canvas. |

Non-finite alpha falls back to `15`; finite alpha is rounded and clamped to `0–255`. Non-positive or non-finite size, scale, and interval values fall back to their defaults. Each sample dimension is bounded to `1–2048` pixels. A zero-alpha layer does not schedule animation.

## Animation and lifecycle

Every pixel receives a random grayscale value and the chosen alpha, matching the source's grain algorithm. The default parameters retain its `1024 × 1024` sample and refresh cadence. Pixel storage is reused between frames.

The first frame renders immediately. Animation pauses when the Canvas leaves the viewport, the document becomes hidden, `paused` is true, or reduced motion is enabled. The last frame remains visible; animation resumes when those conditions clear. Request-animation-frame callbacks, the intersection observer, the document visibility listener, and the media-query listener are removed on cleanup. Canvas sizing follows CSS, so no window resize listener is needed. Browsers without IntersectionObserver continue to use the document, pause, and reduced-motion controls.

The full and compact previews use an original hand-drawn SVG of a bunny and duckling in a little garden. A real Noise Canvas covers the illustration; the grain is not baked into the SVG. Its sky and garden colors adapt to the page theme, and React `useId` keeps gradient and accessible-title IDs unique across preview instances. Grain strength adjusts pixel alpha. Pause keeps the texture visible, and Reset restores the original `15` alpha and active playback. System reduced-motion preferences still take precedence over the preview's Play action. The compact gallery preview uses static grain at `35` alpha to keep the component catalogue light while making the texture visible.

## Source and compatibility

Ported from the local file `/Users/wangwenbo/Desktop/demo/boai/landing-page/apps/web/src/components/ui/Noise/Noise.tsx`. Its source header identifies [React Bits Noise-TS-TW](https://github.com/DavidHDev/react-bits/blob/main/src/ts-tailwind/Animations/Noise/Noise.tsx) as the origin. Upstream license terms are retained in `components/ui/react-bits.LICENSE.md`, which is distributed with the registry item.

The local source always sampled `1024 × 1024` pixels and set the displayed Canvas to `100vw × 100vh`. Although it exposed `patternSize`, `patternScaleX`, and `patternScaleY`, those values did not affect the drawing. This integration preserves the default appearance while making those parameters functional: sample width is `1024 × patternSize / 250 / patternScaleX`, and height uses `patternScaleY`, rounded and bounded as above. It also confines the overlay to its parent so the same primitive can be used on individual components.
