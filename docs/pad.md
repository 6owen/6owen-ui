# Pad

A static tablet mockup adapted from the frame in your local `tanplate/apps/web/src/components/ui/container-scroll-animation.tsx`. It keeps the dark bezel, inset screen and layered shadow. An empty screen uses `#e5e5e5`. It has no scroll animation or Motion dependency.

Preview: [`detail.html?t=pad`](https://6owen-ui.netlify.app/detail.html?t=pad). Install from [`r/pad.json`](https://6owen-ui.netlify.app/r/pad.json).

```tsx
import { Pad } from "@/components/ui/pad"

<div style={{ width: 720, maxWidth: "100%" }}>
  <Pad src="/your-image.webp" alt="Screen preview" />
</div>
```

Pass `children` instead of `src` to display a custom interface inside the screen. The component uses a 16:10 outer ratio and accepts standard `div` props. The preview uses a [replacement lake photograph](../assets/zoom-gallery/SOURCES.md); installed code requires your own image URL.
