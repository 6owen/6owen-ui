# Glass Pad Mockup

A static landscape tablet using the same transparent shell, refractive rim, fine inner contour and chromatic screen edge as Glass Phone Mockup. It retains the Pad's 12px outer corners, 5px screen corners and 16:10 layout. The rim opening and inner contours share the screen's corner center, so the white edge follows the dark outline naturally. An empty screen uses `#e5e5e5`.

Preview: [`detail.html?t=glass-pad-mockup`](https://6owen-ui.netlify.app/detail.html?t=glass-pad-mockup). Install from [`r/glass-pad-mockup.json`](https://6owen-ui.netlify.app/r/glass-pad-mockup.json).

```tsx
import { GlassPadMockup } from "@/components/ui/glass-pad-mockup"

<div style={{ width: 720, maxWidth: "100%" }}>
  <GlassPadMockup src="/your-image.webp" alt="Screen preview" />
</div>
```

Pass `children` instead of `src` to display a custom interface inside the screen. The component accepts standard `div` props, with no scroll animation or Motion dependency. The preview uses a [replacement lake photograph](../assets/zoom-gallery/SOURCES.md); installed code requires your own image URL. The original dark tablet frame is available separately as [Pad](pad.md).
