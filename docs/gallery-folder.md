# Gallery Folder

A translucent folder with a stack of stickers that springs upward on hover or keyboard focus. Adapted from the bottom-left `gallery-folder-slot-motion` component on [Sticker Forge](https://sticker.oooo.so/), by [CatsJuice](https://github.com/CatsJuice/sticker-forge). MIT licensed.

```tsx
import { GalleryFolder } from "@/components/ui/gallery-folder"

<GalleryFolder
  aria-label="Open favorites"
  items={[
    { id: "flower", src: "/stickers/flower.svg", width: 120, height: 160 },
    { id: "note", src: "/stickers/note.png", width: 200, height: 120 },
  ]}
  color="#59b0d8"
  size={112}
  onClick={() => setGalleryOpen(true)}
/>
```

`items` accepts image URLs, stable unique IDs and optional intrinsic dimensions (square by default). The first ten items appear in the folder. Supply transparent images for the original sticker silhouette. The component does not fetch or convert SVG text, create blob URLs, or manage a gallery database.

`size` controls width in CSS pixels (default 68, supported range 32–220). `color` accepts three- or six-digit hex. `expanded` can force the folder open/closed; leave it undefined for hover/focus. `showPreviews={false}` renders an empty folder. `disabled`, `className`, `style`, native button events and a forwarded button ref are supported. Escape closes the interactive preview and blurs the button. A click uses the caller's `onClick` action.

The original folder front tilts forward while the artwork straightens into a vertical stack. Leave space above the button, or use a scrollable surrounding area if displaying many previews. The animation stops at rest, cancels pending animation frames on unmount and observes `prefers-reduced-motion`. `reducedMotion` can also disable motion explicitly. There are no Three.js or animation-library dependencies.

The component includes the upstream MIT license and pinned [source notes](../components/ui/gallery-folder/SOURCES.md). Demo artwork lives separately in `assets/gallery-folder/`; installed components use the caller's images.
