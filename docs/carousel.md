# Carousel

An endless ring of photographs adapted from Bencho's [MIT-licensed Carousel](https://github.com/cabralorenzo/bencho/tree/91d66c97d2dc2cbef0089b220439eb41705f1303/blocks/carousel). Cards shrink and rise as they travel around the back, float gently at rest, and press inward under the pointer. The orbit, floating layer and hover tilt have separate transforms, preserving each motion during a swipe.

```tsx
import { Carousel } from "@/components/ui/carousel"

<Carousel />
```

The component imports its scoped CSS and includes five local demo photographs. It needs only React. Supply `items` to use your own images:

```tsx
<Carousel
  items={[
    { id: "coast", src: "/photos/coast.webp", alt: "Colorful houses above the coast" },
    { id: "forest", src: "/photos/forest.webp", alt: "Sunlight on a forest path" },
    { id: "lake", src: "/photos/lake.webp", alt: "A mountain lake at sunset" },
  ]}
  initialIndex={0}
  orbit={138}
  depth={100}
  corner={20}
  float={15}
  sink={50}
  settle={50}
/>
```

- `items` accepts stable unique `id` values, image `src` URLs and meaningful `alt` text. Images cover the portrait cards. Five images make a balanced ring; other counts are supported, including empty and single-image lists.
- `initialIndex` defaults to `3`, the fourth default photograph, and is clamped to the available images. It is an initial value, not a controlled selection. Reordering items preserves the selected image by ID when possible.
- `orbit` is the horizontal spread, default `138`, bounded to `110–150` logical pixels.
- `depth` controls how much smaller cards become at the back, default `100`, range `0–150`.
- `corner` defaults to `20`, range `0–40` logical pixels.
- `float` controls the resting drift, default `15`, range `0–100`; `0` removes it.
- `sink` controls the hover press and shading, default `50`, range `0–100`.
- `settle` controls how quickly a swipe lands, default `50`, range `0–100`.
- `spin` is seconds per full automatic revolution. It defaults to `0` (off); positive values below one second are bounded to one second. Hovering, focus and dragging temporarily pause automatic rotation.
- `paused` suspends motion and interaction. `reducedMotion` and the live system preference disable floating, tilt and automatic spin, and make navigation immediate.
- `className`, `style` and `aria-label` customize the frame and its accessible name.

Drag horizontally to turn the ring, then release to settle on a card. A quick flick adds momentum; holding before release clears that momentum. Left/Right Arrow moves one card at a time after focusing the carousel. Selection is announced after user navigation settles, without continuous announcements during automatic rotation. Touch interaction preserves vertical page scrolling.

The original 476×340 layout scales to fit its parent, including card sizes, spacing and drag sensitivity. Leave some surrounding space for tilted corners, shadows and the widest settings; no edge mask or card clipping is applied.

Automatic rotation, floating and hover animation suspend while hidden or offscreen. Animation work and observers are cleaned up on unmount. The ring uses one motion loop to coordinate dragging, settling and optional rotation.

Preview: `detail.html?t=carousel`. Registry: `r/carousel.json`. Run `npm run test:carousel` for focused navigation, pointer, responsive and lifecycle checks.

The original site photographs are excluded from Bencho's license and are not bundled. The example uses the repository's existing local Unsplash photographs. The installation includes the [MIT license](../components/ui/carousel/LICENSE.md), [source notes](../components/ui/carousel/SOURCES.md) and embedded demo images, so the default example does not depend on this site's asset paths.
