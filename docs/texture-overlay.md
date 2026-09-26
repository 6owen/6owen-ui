# Texture Overlay

A decorative background built with CSS gradients. This port preserves all 12 patterns from [Cult UI Texture Overlay](https://www.cult-ui.com/docs/components/texture-overlay), including the original gradient stops, spacing and full-strength default opacity. No image files, SVG assets or animation runtime are needed.

## Usage

```tsx
import { TextureOverlay } from '@/components/ui/texture-overlay'

export function Surface() {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-stone-100 p-12">
      <TextureOverlay texture="grid" opacity={0.5} />
      <div className="relative z-10">
        <h2>A little texture.</h2>
        <p>Your content sits above the decorative pattern.</p>
      </div>
    </section>
  )
}
```

The component imports its own stylesheet. Keep the parent positioned (`position: relative`) and give it a size or content. Use `overflow: hidden` to clip a rounded surface. The overlay is hidden from assistive technology and never intercepts pointer input.

## Props

| Prop | Default | Description |
| --- | --- | --- |
| `texture` | Required | One of the pattern names below; `none` renders nothing |
| `opacity` | `1` | Overlay opacity, clamped to `0–1`; a non-finite value falls back to `1` |
| `className` | — | Extra classes for a blend mode or other styling |
| `style` | — | Inline decorative styling; the `opacity` prop remains authoritative |

`TextureType` and `TextureOverlayProps` are exported for TypeScript consumers.

The supported patterns are `dots`, `grid`, `noise`, `crosshatch`, `diagonal`, `scatteredDots`, `halftone`, `triangular`, `chevron`, `paperGrain`, `horizontalLines`, `verticalLines` and `none`. The upstream documentation also mentions `radialDots`, but the upstream component does not implement it.

The `noise` option is a regular CSS dot pattern, as in the original component. Use [BG Image Texture](bg-image-texture.md) for a noise or grain texture made from an image.

## Colors and layers

The original patterns use black ink with transparent gaps, so the parent background supplies the surface color. For light ink on a dark surface, invert only the overlay:

```tsx
<TextureOverlay texture="dots" opacity={0.5} style={{ filter: 'invert(1)' }} />
```

Use `style={{ mixBlendMode: 'overlay' }}` for a blend effect, or layer two overlays at low opacity. The library preview adapts its ink and surface colors to the site theme, includes all 12 patterns, and lets you change the pattern, opacity and surface color.

## Installation and provenance

The registry includes `texture-overlay.tsx`, `texture-overlay.css` and the shared `cn` utility. The component needs React, `clsx` and `tailwind-merge`; it does not need an image service or additional UI package. Preview-only controls use the library's Customize Card, with Pattern library inside the same card. Pattern and Surface use the shared shadcn Base UI Select; opacity shares its control with image textures and Zed Noise.

Adapted from [Cult UI's original source](https://github.com/nolly-studio/cult-ui/blob/main/apps/www/registry/default/ui/texture-overlay.tsx), copyright 2023 Jordan-Gilliam. The upstream MIT license is included in the component source.
