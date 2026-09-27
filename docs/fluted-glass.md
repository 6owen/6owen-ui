# Fluted Glass

A React port of [Anatolii Nehelia's FlutedGlass](https://github.com/anegelya/fluted-glass/blob/a4133410d42d3193c9aa4266bd0c61908835f624/src/components/FlutedGlass.vue). It preserves the original 6 px glass grooves, layered backdrop blur, translucent stone, zinc and indigo tints, rounded corners and fine border. The four patterns are `fluted`, `cross`, `romb` and `circle`.

## Usage

```tsx
import { FlutedGlass } from '@/components/ui/fluted-glass'

export function GlassSurface() {
  return (
    <section
      style={{
        padding: 32,
        background: 'radial-gradient(circle at 20% 20%, #fb7185, transparent 45%), linear-gradient(120deg, #1e3a8a, #eab308)',
      }}
    >
      <FlutedGlass type="fluted" style={{ width: '100%', height: 280 }}>
        <div style={{ padding: 24, textAlign: 'center', color: 'white' }}>
          <h2>Light through glass</h2>
          <a href="/components">Explore components</a>
        </div>
      </FlutedGlass>
    </section>
  )
}
```

The component imports its stylesheet. It fills its parent's width and height by default; give the parent a definite height or set the component's own `height`, as above. Foreground children are centered and clipped to the rounded surface, so allow enough room for them. A background-only surface can omit `children`.

Place an image, gradient or other content **behind** the glass: for example, set a background on its parent or position the glass above a sibling image. Content passed as `children` sits above the glass layers, remains sharp and can contain normal links, buttons and other controls. A flat background naturally produces a subtler result. The component does not load an image or add any background scene of its own.

## Props

| Prop | Default | Description |
| --- | --- | --- |
| `type` | `"fluted"` | `fluted`, `cross`, `romb` or `circle` |
| `angle` | `45` for `romb`; `90` otherwise | CSS gradient angle in degrees. A non-finite value uses the default. |
| `children` | — | Clear foreground content, centered over the decorative layers |
| `className`, `style` | — | Styling on the outer div, including its dimensions and corner radius |
| Other div props and `ref` | — | Forwarded to the outer div |

Both named and default `FlutedGlass` exports are available, along with `FlutedGlassType` and `FlutedGlassProps` types. The outer element is an ordinary div; decorative layers are hidden from assistive technology and ignore pointer input.

## Patterns and blur

- `fluted` uses one linear groove mask. The default `90` degree gradient gives vertical ribs.
- `cross` combines two perpendicular groove masks, with diffusion following the first angle.
- `romb` uses the same crossed construction with a default `45` degree angle for diamonds. Giving `cross` and `romb` the same angle produces the same pattern.
- `circle` uses concentric radial masks centered on the surface. It preserves the original two identical radial groove masks; `angle` has no visual effect.

All patterns retain the original gradient stops and 6 px repeat period. Two optional CSS variables adjust the blur without changing that geometry:

```css
.softer-glass {
  --fluted-glass-base-blur: 8px;
  --fluted-glass-groove-blur: 18px;
  border-radius: 24px;
}
```

Use `<FlutedGlass className="softer-glass" />` inside a sized parent. The default base blur is `12px`; the masked groove blur is `24px`. Avoid applying opacity or filters to the entire glass wrapper when the foreground needs to remain clear.

## Browser behavior

The effect uses CSS masks and `backdrop-filter`, including their WebKit-prefixed forms. Browsers without backdrop blur still show the translucent tints, groove pattern, border and shadow, but will not blur the scene behind the surface. Browsers without CSS masks show a uniform translucent surface instead of grooves. There is no JavaScript blur fallback or animation.

Backdrop blur samples what the browser paints behind each layer. An opaque background on the glass itself, or an ancestor that establishes a separate backdrop through effects such as filters, can change what is visible through it. Prefer the parent background arrangement shown above.

## Installation and provenance

The registry includes `fluted-glass.tsx`, `fluted-glass.css` and `fluted-glass.LICENSE.md`. React is the only runtime dependency; no assets, animation package or utility library are required.

Adapted from the [original Vue source](https://github.com/anegelya/fluted-glass/blob/a4133410d42d3193c9aa4266bd0c61908835f624/src/components/FlutedGlass.vue), copyright 2023 Anatolii Nehelia, under the [MIT license](https://github.com/anegelya/fluted-glass/blob/a4133410d42d3193c9aa4266bd0c61908835f624/LICENSE). The complete license accompanies the component. The React version retains the visual layers while removing the original button-like cursor and press scaling so it can serve as a reusable background surface.
