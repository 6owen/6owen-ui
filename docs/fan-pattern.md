# Fan Pattern

Source: [pinky-pig’s 扇子 SVG 背景](https://codepen.io/editor/pinky-pig/pen/019cfed3-d460-7019-8837-34a2b3bd6316). The SVG path is copied from the original CSS editor.

```tsx
import { FanPattern } from "@/components/ui/fan-pattern"

<FanPattern tileSize={56} opacity={0.6} backgroundColor="rebeccapurple"
  style={{ minHeight: 320, padding: 32 }}>
  Your content
</FanPattern>
```

The default preserves the 56×28px tile, #e2e8f0 path at 30% fill opacity, purple background and 60% surface opacity. The surface is composited on white, matching the original page. `opacity` affects the decorative surface, not children. `tileSize` is the tile width; height stays half of it. The SVG is embedded in CSS and requires no external assets. Normal div props and refs are supported. Set a height or supply content/padding.

Preview: `/detail.html?t=fan-pattern`. Registry: `/r/fan-pattern.json`.
