# Coverflow CD Shelf

A second CD shelf style under **Shelf**, adapted from Jhey's [Infinite Cover Flow w/ GSAP](https://codepen.io/jh3y/pen/WNRvqJP), inspected on 2026-11-05. Preserves the reference's 800px perspective, ±50° cover rotation, 1.25× center pop, depth, reflections and circular previous/next controls.

Preview: `detail.html?t=coverflow-cd-shelf`. Registry: `r/coverflow-cd-shelf.json`.

```tsx
import { CoverflowCDShelf } from "@/components/ui/coverflow-cd-shelf"

const records = [
  { title: "First album", artist: "Artist one", art: "/covers/first.jpg" },
  { title: "Second album", artist: "Artist two", art: "/covers/second.jpg" },
]

<CoverflowCDShelf items={records} />
```

`items` accepts `CoverflowCD[]`: `title`, `artist`, optional `art` image path and optional `url`. Existing `VinylRecord[]` collections can be passed directly. The preview reuses the existing local Postly collection from `components/preview/shelf-data.ts`; its cover provenance remains in `assets/shelves/records/README.md`. The reference Pen's remote Spotify images are not required.

| Prop | Default | Behavior |
| --- | --- | --- |
| `initialIndex` | `0` | Initially centered item; clamped to the collection |
| `coverSize` | `200` | Maximum cover width in CSS pixels; shrinks to fit its container |
| `duration` | `250` | Scrub/settle duration in milliseconds |
| `reflection` | `true` | Show faded mirrored cover images |
| `reducedMotion` | `false` | Switch immediately; system reduced-motion settings are also respected |
| `onIndexChange` | unset | Receives the current index and item when the centered item changes |
| Section props | — | `className`, `style`, accessible labels and DOM events |

Drag horizontally, scroll within the cover area, click a cover, or use the previous/next buttons. Arrow keys and A/D work while focus is inside the component. Home/End select the first/last item. A title with a `url` opens that link; selecting covers does not play audio.

The looping GSAP timeline uses the source's movement and easing curves. Input is scoped to the component: no global keyboard listener, document scroll pinning, ScrollTrigger or Draggable registration. It allows vertical touch scrolling and cleans up tweens, listeners, pointer state and timers on unmount. Empty collections render nothing; a single item stays centered; short collections repeat visual slots for a continuous loop. Changing collection content resets selection.

The background defaults to the reference's dark gray. Customize `--coverflow-background` through `style` if needed. The component imports its scoped stylesheet and requires `gsap`, React and React DOM. The registry includes the [MIT notice](../components/ui/coverflow-cd-shelf.LICENSE.md); supply your own collection artwork when installing.

Validation: TypeScript and static-site generation. No browser/E2E testing was performed for this addition, as requested.
