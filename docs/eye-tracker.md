# Eye Tracker

A small character whose eyes turn with the pointer, adapted from Bencho's [MIT-licensed Eye Tracker](https://github.com/cabralorenzo/bencho/tree/91d66c97d2dc2cbef0089b220439eb41705f1303/blocks/eye-tracker). Both eyes sit on the same virtual sphere: their position, tilt and narrowing follow one spring-driven turn. The character blinks, morphs between shapes, and responds to a poke with a short typed message.

```tsx
import { Watcher } from "@/components/ui/eye-tracker"

<Watcher />
```

`EyeTracker` is an alias of `Watcher`. The component imports its scoped CSS and needs only React. It uses SVG geometry, with no image assets or animation library.

The default tracking area is the component's own 200px frame. To let it watch a larger card, put `data-eye-tracker-scope` on the surrounding element:

```tsx
<div data-eye-tracker-scope style={{ display: "grid", placeItems: "center", minHeight: 360 }}>
  <Watcher shape="Cube" eyes="Slant" follow={60} bounce={30} size={100} />
</div>
```

The eyes follow the pointer within that nearest scope and return to center when it leaves. Each preview has its own tracking area. Click or tap the character to speak; keyboard users can focus its button and press Enter or Space. The full phrase is announced once to assistive technology, independently of the visible typing effect.

- `shape` defaults to `"Cube"`. The preview also offers `"Pill"` and `"Hexagon"`; the component supports `"Ball"`, `"Circle"` and `"Hex flat"` as well.
- `eyes` accepts `"Slant"` (default), `"Dots"` or `"Squares"`.
- `follow` defaults to `60` and controls the turning distance. `bounce` defaults to `30` and controls spring overshoot. Both are bounded to `0–100`.
- `size` defaults to `100` CSS pixels and is bounded to `16–180`. It changes the character inside its 200px frame.
- `eyeScale`, `eyeWidth`, `eyeHeight` and `eyeRound` default to `1` and adjust the eye proportions and corner rounding.
- `idle` defaults to `false`. When enabled, the character ignores pointer and poke input, occasionally glances around and blinks.
- `paused` stops activity. `reducedMotion` and the system preference keep the eyes still, skip shape morphing and show a complete speech line immediately.
- `className` and `style` customize the frame. Use `aria-label` to name the interactive character.

Style the body and eyes with `--eye-tracker-body` and `--eye-tracker-ink`. The preview supplies light and dark palettes. The component respects reduced motion and suspends activity while hidden or offscreen. Animation frames stop after settling, and listeners, timers and observers are released on unmount.

Preview: `detail.html?t=eye-tracker`. Registry: `r/eye-tracker.json`. Run `npm run test:eye-tracker` for focused interaction and lifecycle checks. The installation includes the [MIT license](../components/ui/eye-tracker/LICENSE.md) and [pinned source notes](../components/ui/eye-tracker/SOURCES.md).
