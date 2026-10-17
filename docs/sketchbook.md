# Sketchbook

An open sketchbook with the page-turn interaction from [chunxiang.ai](https://chunxiang.ai/). Listed under **Book → Sketchbook**. Preview: `detail.html?t=sketchbook`. Install: `r/sketchbook.json`.

```tsx
import { Sketchbook } from "@/components/ui/sketchbook"

const pages = [
  {
    id: "first",
    image: "/images/first.jpg",
    kicker: "Essay · 2026-10-17",
    title: "A place to remember",
    description: "Your introduction to this page.",
    href: "/stories/first",
  },
  {
    id: "second",
    image: "/images/second.jpg",
    title: "The next chapter",
    description: "Replace the pictures and text with your own work.",
  },
]

<Sketchbook pages={pages} watermark="Your name" />
```

Each item is one complete image-and-text spread. Images fill the left page with `object-fit: cover`; content is centered on the right. `imageAlt`, `kicker`, `description`, `href`, `linkLabel`, `external` and `items: { title, meta? }[]` are optional. `items` displays a list in place of the description. Set `external` to open a link in a new tab.

Click either half, drag a page, use the arrows or focus the book and press Left/Right. Home/End jump to the first/last spread. Short drags spring back; longer or fast drags finish the turn. Links keep native behavior. Keyboard events are local to the focused book. Vertical touch gestures scroll the document. Inactive animation faces are inert and hidden from assistive technology.

| Prop | Default | Purpose |
| --- | --- | --- |
| `pages` | Required | Collection of spreads |
| `defaultIndex` | `0` | Initial spread, zero-based |
| `intro` | `true` | Original fast opening sweep |
| `tilt` | `true` | Pointer-following book tilt |
| `loop` | `true` | Wrap between the last and first spread |
| `watermark` | None | Faint background and inner-page name |
| `onIndexChange` | None | Called when the displayed spread changes |
| `labels` | English | `previous`, `next` and `page(index, total)` |

The component ref exposes `next()`, `previous()`, `goTo(index)` and `replayIntro()`. Non-adjacent `goTo` jumps directly, following the reference site's contents navigation. `intro` is skipped for reduced motion, touch/coarse pointers, viewports at or below 640px, fewer than two pages, or `loop={false}`. Reduced motion also skips springs and tilt. The frame loop runs only while a page or tilt is moving.

Ordinary `div` attributes, `className`, `style` and event handlers are supported. CSS custom properties on the root include `--sketchbook-width` (760px), `--sketchbook-paper`, `--sketchbook-ink`, `--sketchbook-muted`, `--sketchbook-faint`, `--sketchbook-line` and `--sketchbook-font`. Give the component an explicit parent width. It preserves the original light paper in either documentation theme; override the tokens to create another finish.

The local demo is an eight-page fictional everyday journal with newly written Chinese titles, captions and keepsake notes, under the `6OWEN JOURNAL` watermark. It starts at the red gate illustration shown in the reference screenshot. All eight original illustrations are retained; the reference site's personal stories, product descriptions, awards and outbound article links have been replaced. Artwork attribution remains in the [source notes](../components/ui/sketchbook.SOURCES.md) and [image manifest](../assets/sketchbook/manifest.json). The registry item includes neither the illustrations nor the demo content.

Validation: `npm run test:sketchbook`, `npm run check:components`, `npm run build:site`.
