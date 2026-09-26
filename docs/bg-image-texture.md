# Background Image Texture

An image-based background in **Background → Noise**, adapted from [Cult UI's BackgroundImageTexture](https://www.cult-ui.com/docs/components/bg-image-texture). It includes the five original tiled PNG textures, plus `none` to disable the decorative layer.

Preview: `detail.html?t=bg-image-texture`. Installation entry: `r/bg-image-texture.json`.

## Usage

```tsx
import { BackgroundImageTexture } from '@/components/ui/bg-image-texture'

export function TexturedCard() {
  return (
    <BackgroundImageTexture
      variant="fabric-of-squares"
      opacity={0.5}
      className="rounded-xl border p-8"
      style={{ backgroundColor: '#eeede5', color: '#34342e' }}
    >
      <h2>A little texture.</h2>
      <p>Your content stays fully opaque and interactive.</p>
      <button type="button">Continue</button>
    </BackgroundImageTexture>
  )
}
```

The component imports its stylesheet. The texture PNGs are embedded directly into that CSS, so installation and source copying do not depend on a `/textures` directory or an image host. Keep both the TSX and CSS files when copying manually. React is the only runtime dependency; no class-merging helper or graphics library is required. Custom `bg-*` class names are preserved alongside the component's structural class.

## API

| Prop | Type | Default | Behavior |
| --- | --- | --- | --- |
| `variant` | `TextureVariant` | `"fabric-of-squares"` | Selects the original PNG; `"none"` removes the texture layer. |
| `opacity` | `number` | `0.5` | Changes only the decorative layer. Finite values are clamped to `0–1`; non-finite values use `0.5`. |
| `children` | `ReactNode` | — | Content is placed above the texture in a positioned wrapper. |
| `className`, `style`, other div props | Native div props | — | Applied to the outer container. |
| `ref` | `Ref<HTMLDivElement>` | — | References the outer container. |

`TextureVariant` accepts `"fabric-of-squares"`, `"grid-noise"`, `"inflicted"`, `"debut-light"`, `"groovepaper"`, and `"none"`. The module exports `BackgroundImageTextureProps` and `TextureVariant` alongside the component.

The reusable component supplies no base color; set one on the container for the desired light or dark surface. Original transparency and tile dimensions are preserved. The layer follows the container's border radius, ignores pointer events, and is hidden from assistive technology. The container does not clip content such as focus rings. With no children, give the container a height through `className` or `style`.

The detail preview provides a shadcn Base UI Select and the same opacity control as Texture Overlay, inside Customize Card alongside all six options in a selectable gallery. The surface also has an interactive next-texture button. The gallery uses full opacity so the differences remain visible while the large example follows the slider. The gallery thumbnail shows a small stack of textured paper. Preview colors support both light and dark themes.

## Source and texture attribution

The component and exact PNG bytes were retrieved from [Cult UI at commit `ee98a5dd2e319b63cc2e707dd968d6af04209b7e`](https://github.com/nolly-studio/cult-ui/tree/ee98a5dd2e319b63cc2e707dd968d6af04209b7e). The source paths are `apps/www/registry/default/ui/bg-image-texture.tsx` and `apps/www/public/textures/{variant}.png`. Component code is covered by [Cult UI's MIT license](https://github.com/nolly-studio/cult-ui/blob/ee98a5dd2e319b63cc2e707dd968d6af04209b7e/LICENSE.md), copyright 2023 Jordan-Gilliam.

The named textures originate from Subtle Patterns and are also distributed in transparent form by [Transparent Textures](https://www.transparenttextures.com/), maintained by Mike Hearn. Their individual artists are credited below. [Subtle Patterns identifies its artwork license as CC BY-SA 3.0](https://github.com/atlemo/SubtlePatterns); the [license terms](https://creativecommons.org/licenses/by-sa/3.0/) apply to the texture artwork separately from the React component.

| Texture | Artist | Original tile size |
| --- | --- | --- |
| [Fabric Of Squares](https://www.transparenttextures.com/fabric-of-squares.html) | Heliodor Jalba | 410 × 410 |
| [Grid Noise](https://www.transparenttextures.com/grid-noise.html) | Daivid Serif | 98 × 98 |
| [Inflicted](https://www.transparenttextures.com/inflicted.html) | Hugo Loning | 240 × 240 |
| [Debut Light](https://www.transparenttextures.com/debut-light.html) | Luke McDonald | 200 × 200 |
| [Groovepaper](https://www.transparenttextures.com/groovepaper.html) | Isaac | 300 × 300 |

No pixels were changed. The five PNGs total 144,838 bytes before data-URL encoding. Attribution links, the asset-license notice, and the complete upstream MIT notice are carried in the distributable stylesheet so copied and installed components retain provenance.
