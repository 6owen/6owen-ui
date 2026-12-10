# Evergarden backgrounds

**Paper Texture** uses Evergarden’s original PNG masks for rice paper, cotton paper and fine grain. The cloud, fiber and grain masks tile at 1024, 720 and 256 pixels. At full strength, the black layer has 12.5% opacity and the white soft-light layer has 12%.

```tsx
import { PaperTexture } from "@/components/ui/paper-texture"

<PaperTexture variant="rice" opacity={1} className="rounded-xl bg-stone-100 p-8">
  <article>Content</article>
</PaperTexture>
```

| Prop | Default | Options |
| --- | --- | --- |
| `variant` | `"rice"` | `"rice"` 宣纸, `"cotton"` 棉纸, `"fine"` 细颗粒, `"off"` 关闭 |
| `opacity` | `1` | Scale the original layer opacities between 0 and full strength |
| `animated` | `true` | Reveal the newly selected texture |

**Sunlight Shadows** uses two original Evergarden PNG layers with multiply blending. The two reveals start 260ms apart and the layers sway on 11.2s and 7.9s cycles.

```tsx
import { SunlightShadows } from "@/components/ui/sunlight-shadows"

<SunlightShadows enabled opacity={0.1} className="rounded-xl bg-stone-100 p-8">
  <article>Content</article>
</SunlightShadows>
```

| Prop | Default | Options |
| --- | --- | --- |
| `enabled` | `true` | Show or hide the tree shadows |
| `animated` | `true` | Set to false for still shadows and instant visibility changes |
| `opacity` | `0.1` | Shadow opacity from 0 to 1 |
| `shadowColor` | Image color | Optional CSS tint using the original image alpha |

Both components take ordinary div props. Set a background color and give the container height with content, padding or a minimum height. The effects sit behind the children and respect `prefers-reduced-motion`. The registry embeds the 14 paper masks and two shadow PNGs byte for byte. Each component loads its images locally.

- Paper Texture preview `/detail.html?t=paper-texture` and registry `/r/paper-texture.json`. [Evergarden paper reference](https://evergarden.day/#paper)
- Sunlight Shadows preview `/detail.html?t=sunlight-shadows` and registry `/r/sunlight-shadows.json`. [Evergarden tree shadow reference](https://evergarden.day/#sunny)
