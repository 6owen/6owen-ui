# Mouse tails

Two **Cursor** styles ported from the user’s original files:

- `my-love/src/components/ui/MouseTailGSAP.tsx` → **Mouse Tail GSAP**, `detail.html?t=mouse-tail-gsap`, `r/mouse-tail-gsap.json`.
- `arvin/src/components/normal/MouseTailBackground.vue` → React **Mouse Tail**, `detail.html?t=mouse-tail`, `r/mouse-tail.json`.

## Usage

```tsx
import { MouseTailGSAP } from '@/components/ui/mouse-tail-gsap'
import { MouseTail } from '@/components/ui/mouse-tail'

// Full viewport, as in the original files. Choose either effect.
<MouseTailGSAP />

// Limit the freehand effect to a positioned container.
<section className="relative isolate overflow-hidden rounded-xl bg-emerald-950 h-96">
  <h2>Your content</h2>
  <MouseTail scope="container" />
</section>
```

Both React modules expose named and default exports. The registry includes `mouse-tail-events.ts` and `mouse-tail.css` with each component. For manual installation, copy those two helper files along with the TSX (and `mouse-tail.LICENSE.txt` for Mouse Tail) and install `gsap` or `perfect-freehand` respectively.

## Original appearance and behavior

**Mouse Tail GSAP** keeps the 200px white ring with a 2px outline, 50 round SVG line segments with 200px strokes, 1% opacity per segment, and the original 0.75 follower interpolation. The GSAP modifiers still drive the follower chain. Overlapping segments create the soft trail; opacity is applied to each segment individually. After 100ms without pointer movement, the lines fade out over 100ms. The ring stays until the pointer leaves the surface.

**Mouse Tail** converts the Vue `MouseTailBackground` component to React. It keeps the 18px perfect-freehand stroke with a tapered start, `currentColor` fill and stroke, and 10% opacity. It has no outline ring. The original Vue deep watcher becomes a path update on every point change, both during pointer movement and decay. Every 32ms it removes the oldest 10% of points and converts the remaining stroke to the same smoothed SVG path. The final point remains, as in the source.

Space toggles the SVG’s visibility, matching `v-show`. In a container preview, the pointer must be inside that surface. Holding Space does not repeatedly toggle. Inputs, editable text, links, buttons and other supported controls keep their native keyboard behavior. Set `toggleOnSpace={false}` if the host application owns that shortcut.

| Prop | MouseTailGSAP | MouseTail |
| --- | --- | --- |
| `scope` | `"viewport"` | `"viewport"` |
| `color` | `"#ffffff"` | `"currentColor"` (inherits text color) |
| `size` | `200` (ring and stroke) | `18` (stroke) |
| `opacity` | `0.01` per segment | `0.1` |
| `toggleOnSpace` | — | `true` |
| `paused` | `false` | `false` |
| `className`, `style` | Layer styling | Layer styling |

Use `scope="container"` to keep an effect inside its positioned parent. Container coordinates account for scroll position and CSS scaling. All layers are decorative and click-through; the native cursor remains available. Touch input is ignored so normal touch scrolling is unaffected. The green and neutral preview surfaces are demo backgrounds; neither component draws a background.

## Lifecycle changes

The ports remove global line selectors and per-pointer React state updates. Each instance owns its listeners and drawing state. GSAP animations are captured by a scoped `gsap.context()` and reverted on cleanup; the idle chain pauses after its fade. The freehand loop stops when only the source’s final point remains and caps retained points at 256. Both stop and clear their decorations on pause, pointer leave, window blur, reduced motion, a hidden document or an offscreen surface. They resume on the next pointer movement. Timers, observers, listeners and animation callbacks are removed when unmounted, including React Strict Mode remounts.

The source files in my-love and arvin are left untouched. Run `npm run test:cursor` for scoped pointer tracking, independent instances, lifecycle and cleanup checks.
