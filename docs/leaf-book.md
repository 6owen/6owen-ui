# Leaf Book

A clothbound, three-dimensional photo book extracted from the supplied **Summer, collected. · Leaf** HTML edition. Preview: `detail.html?t=leaf-book`. Category: **Book**. Install: `r/leaf-book.json`.

```tsx
import { LeafBook } from "@/components/ui/leaf-book"

const pages = [
  { src: "/photos/first.webp", alt: "A quiet garden in afternoon light" },
  { src: "/photos/second.webp", alt: "An open window overlooking the garden" },
]

<LeafBook
  title="My collection"
  cover="/photos/cover.webp"
  backCover="/photos/back.webp"
  pages={pages}
  surface={{ material: "linen", relief: "/textures/linen.png" }}
/>
```

The cover opens on its spine; individual sheets bend as you drag, then settle on release. Page thickness, the curved binding, original studio lighting and surface relief remain part of the rendering. Click the cover to open it, then click or drag either page to turn. Turning backward from the first spread closes the front cover; turning forward after the final spread closes the back. A compact bottom bar provides Previous, Next and Close book actions, plus the current page range. Set `controls={false}` to show only the book. The library preview places binding, lighting, shadow and sound settings in a separate **Customize** card.

| Prop | Default | Purpose |
| --- | --- | --- |
| `cover`, `pages` | Required | Cover URL and `{ src, alt }[]` page faces, paired left/right |
| `backCover` | None | Optional back-cover image |
| `title` | `Photo book` | Accessible book name |
| `surface`, `backSurface` | Paper / ink | `material`: paper, linen or laminate; `finish`: ink, emboss, varnish or foil; optional `relief` and `mask` image URLs |
| `binding` | `hardcover` | Hardcover, softcover or magazine geometry |
| `staging` | `gallery` | Gallery, archive or night lighting and closed-cover angle |
| `pageLight` | `false` | Illuminate page photos with the scene's lights |
| `pageGloss` | `0.18` | Page gloss from 0 to 1, used with page lighting |
| `shadowDepth`, `shadowBlur` | `0.45`, `0.65` | Shadow appearance, each from 0 to 1 |
| `audio` | None | Optional URLs keyed by soft, classic, magazine and card |
| `paperSound`, `volume` | `classic`, `0.65` | Paper audio character and volume from 0 to 1 |
| `sound` | `false` | Enable paper audio; updates live and playback requires interaction |
| `defaultOpen` | `false` | Start at the first open spread |
| `controls` | `true` | Show the compact bottom navigation bar |
| `onPageChange` | None | Receives current page, spread index, closed side and navigation state |

The ref exposes `next()`, `previous()`, `goTo(pageIndex)` and `close()`. `goTo` takes a zero-based page-face index and opens its containing spread. `current` in `onPageChange` is one-based; `spreadStart` is zero-based. Navigation is ignored while a turn is in progress. Odd page counts use a blank final right page; an empty collection displays its cover with navigation disabled.

Focus the book for Left/Right, Space, Home (front cover) and End (last spread). Keys outside the book are unaffected. Page descriptions remain available to screen readers. The image fallback uses each cover/page as a native button with alt text and an accessible navigation label. Reduced-motion preferences skip cover and automatic page animations. Dragging is local to the canvas; surrounding content can scroll normally.

Use consistent page aspect ratios and images from the same origin or an origin permitting anonymous CORS. Images are loaded into canvas textures; remote hosts must allow that access. If textures or WebGL cannot initialize, clickable covers and pages browse ordinary images. The component loads when it approaches the viewport, renders only while moving and cleans up on unmount. Image/surface changes rebuild the edition; ordinary parent renders do not.

Set `--leaf-book-height` (660px), `--leaf-book-background` (#fff) and `--leaf-book-ink` (#181818) on the root to customize its frame. It accepts ordinary `div` props, `className` and `style`. The theme stays faithful to the light original by default. Three.js is the only runtime dependency beyond React; no iframe or separate application is embedded.

The local demo retains the supplied book's ten pages, covers, relief and sound files. Installable components include the original Manrope font and license notices, but exclude those demo assets. See [source notes](../components/ui/leaf-book.SOURCES.md) and [asset manifest](../assets/leaf-book/manifest.json).

Validation: `npm run test:leaf-book`, `npm run check:components`, `npm run build:site`.
