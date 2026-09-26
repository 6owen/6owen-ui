# Zed Noise

A separate image-based background in **Background → Noise**, using the exact noise WebP supplied from [the Zed website](https://zed.dev/). The original default is intentionally faint: `3%` opacity in light mode, `1.2%` in dark mode, repeated at `180px`.

Preview: `detail.html?t=zed-noise`. Installation entry: `r/zed-noise.json`.

## Usage

```tsx
import { ZedNoise } from '@/components/ui/zed-noise'

export function QuietSurface() {
  return (
    <div className="relative isolate rounded-xl bg-stone-100 p-8 dark:bg-stone-900">
      <ZedNoise />
      <div className="relative z-10">
        <h2>Quiet by design.</h2>
        <p>A fine grain beneath your content.</p>
        <button type="button">Continue</button>
      </div>
    </div>
  )
}
```

`ZedNoise` is a decorative layer that fills its nearest positioned ancestor. Give the surface `position: relative` and `isolation: isolate`, then place foreground content above it with `position: relative` and `z-index: 1` or greater. The component uses `z-index: 0`; it cannot disappear behind the page through a negative stacking order. Its border radius follows the containing surface, and it ignores pointer events and is hidden from assistive technology.

Keep content outside `ZedNoise`: the component does not accept children because the entire layer is decorative. To use it as a pure background sample, give its parent a width, height, and background color. No base color is added by the component itself.

## API

| Prop | Type | Default | Behavior |
| --- | --- | --- | --- |
| `opacity` | `number` | `0.03` | Light-mode texture opacity, clamped to `0–1`. |
| `darkOpacity` | `number` | `0.012` | Texture opacity inside `.dark` or `[data-theme="dark"]`, clamped to `0–1`. |
| `tileSize` | `number` | `180` | Width and height of the repeated texture in CSS pixels. |
| `className`, `style`, other div props | Native div props | — | Applied to the decorative layer. |
| `ref` | `Ref<HTMLDivElement>` | — | References the decorative layer. |

Non-finite opacity values fall back to their corresponding defaults. Non-positive or non-finite tile sizes fall back to `180`. Custom class names are concatenated without a utility-class merging dependency. React is the only runtime dependency.

The light and dark values are independent. For the same strength in both themes, set both:

```tsx
<ZedNoise opacity={0.08} darkOpacity={0.08} tileSize={180} />
```

The detail preview uses the shared Customize card and opacity controls. **Original** resets to `3%` / `1.2%`; **Show grain · 20%** temporarily amplifies the texture so its grain is easy to inspect. This stronger view is labeled and does not change component defaults. The compact gallery preview compares a `3%` sample with a labeled `20%` grain study.

## Asset provenance

The source is the [original Zed noise WebP](https://zed.dev/_next/static/media/noise.39crxspbwi88m.webp), supplied by the user. The file is preserved unchanged at `assets/textures/zed-noise.webp` and embedded into `components/ui/zed-noise.css` as a data URL. Installed or copied components therefore require no separate asset download, absolute `/assets` path, or third-party image request. Keep both component files when copying manually.

- Format: WebP, 256 × 256 pixels.
- Original size: 21,016 bytes.
- SHA-256: `5bd5747c9b684c0e8bf98a6ca338855f84f23dc5523e72cf2594c03842ca83bb`.
- No pixels, colors, or compression were changed.

The supplied markup included `background-size: 180px`, repeat tiling, light opacity `0.03`, and dark opacity `0.012`, alongside a conflicting `opacity-80` class. This component retains the explicit subtle light/dark values; the preview's stronger setting is an intentional demonstration. The original asset source is recorded in the stylesheet. An artwork license has not been verified for this asset, and no license is assigned to it by this integration.
