# Paper backgrounds

Background → Paper contains three independent paper surfaces:

- [SVG Paper source](https://codepen.io/pinky-pig/pen/bGvydEm): white fractal noise with diffuse lighting.
- [Black Paper source](https://codepen.io/pinky-pig/pen/vYRMdgR): rough dark paper, with the original subtle 18% opacity.

```tsx
import { SvgPaper } from "@/components/ui/svg-paper"
import { BlackPaper } from "@/components/ui/black-paper"

<SvgPaper style={{ minHeight: 320, padding: 32 }}>Your content</SvgPaper>
<BlackPaper style={{ minHeight: 320, padding: 32 }}>Your content</BlackPaper>
```

| Original parameter | SVG Paper | Black Paper |
| --- | --- | --- |
| Background | white | #0a0a0a |
| Frequency | 0.025 | 0.06 |
| Octaves | 5 | 5 |
| Lighting color | white | #080808 |
| Surface scale | 2 | 5 |
| Azimuth / elevation | 45° / 70° | 75° / 20° |
| Default opacity | 1 | 0.18 |

Both support `opacity` (0–1), children, className, style, ref and normal div props. Each instance has a unique SVG filter id. Text and interactive content remain above the noninteractive texture. The white and black materials preserve their source colors across app themes. No image asset or animation loop is needed.

Previews: `/detail.html?t=svg-paper`, `/detail.html?t=black-paper`. Registry items: `/r/svg-paper.json`, `/r/black-paper.json`.

## Laper Paper

The [Laper homepage](https://laper.ai/) uses the same overlay classes and styles supplied in the request. Its public image URL is [paper_background](https://imagedelivery.net/1W11ZO-eGbuX7N6NEDrE4Q/textures/paper_background/public). The downloaded image is preserved at `assets/textures/laper-paper.jpg` and embedded in the component CSS, replacing the session-specific `blob:` reference.

```tsx
import { LaperPaper } from "@/components/ui/laper-paper"

<LaperPaper opacity={0.35} style={{ minHeight: 320, padding: 32 }}>
  Your content
</LaperPaper>
```

Original overlay: repeating image at its natural size, `mix-blend-mode: multiply`, `filter: contrast(1.2)`, opacity 0.35 and no pointer events. Content is layered separately above it. The material stays white by default; change the container background through `style` or a CSS class.

Preview: `/detail.html?t=laper-paper`. Registry: `/r/laper-paper.json`.
