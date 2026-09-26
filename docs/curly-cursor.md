# Curly Cursor

Source: [pinky-pig’s fork](https://codepen.io/pinky-pig/pen/QWoqWXg) of [Ksenia Kondrashova’s cursor](https://codepen.io/ksenia-k/pen/rNoBgbV). Source and MIT notice were exported from the requested Pen.

```tsx
import { CurlyCursor } from "@/components/ui/curly-cursor"

// Use once at app level.
<CurlyCursor />

// Or contain the effect inside one section.
<div className="relative overflow-hidden" style={{ height: 400 }}>
  <CurlyCursor scope="container" />
  <button>Still clickable</button>
</div>
```

| Prop | Default |
| --- | --- |
| scope | `viewport` |
| color | `#000000` |
| pointsNumber | `40` |
| widthFactor | `0.3` |
| spring | `0.4` |
| friction | `0.5` |
| intro | `true` |
| paused | `false` |

The original tapered quadratic path, spring chain and intro trajectory are retained. Animation uses 60Hz physics with up to 2× device pixel ratio. Pointer coordinates are relative to the canvas, including scrolled containers. The component leaves the native pointer and scrolling available; the canvas does not intercept events. Reduced motion, tab visibility and offscreen state suspend the loop. Unmounting removes animation frames, observers and event listeners. `className` and `style` customize the decorative canvas.

Preview: `/detail.html?t=curly-cursor`. Registry: `/r/curly-cursor.json`.
