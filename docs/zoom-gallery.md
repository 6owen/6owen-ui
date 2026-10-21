# Zoom Gallery

An image gallery ported from the user's Postly `apps/my-blog/src/components/gallery` and `photo-gallery` components. It preserves the masonry layout, subtle print tilt, calibration corners, caption and FLIP zoom animation. It uses ordinary React and scoped CSS.

```tsx
import { ZoomGallery } from "@/components/ui/zoom-gallery"

<ZoomGallery images={[
  {
    id: "coast",
    src: "/photos/coast-thumb.webp",
    fullSrc: "/photos/coast-original.jpg",
    width: 3200,
    height: 4800,
    alt: "Colorful houses along the coast",
    title: "Along the coast",
  },
]} />
```

`src` is the lightweight thumbnail; `fullSrc` is the original-resolution asset. `width` and `height` describe the original, and the thumbnail should preserve that aspect ratio. The grid requests only thumbnails with native lazy loading. Opening a photo requests its original with high priority; the thumbnail remains visible while the original loads. A failed original can be retried, and the dialog remains dismissible.

The enlarged image fits the viewport and never stretches beyond its intrinsic size. Click the image or backdrop, use the close button, press Escape, or scroll to dismiss. Keyboard activation and reduced-motion preferences skip the FLIP transition. Closing restores focus to the thumbnail. Resizing closes the dialog immediately. Pending animation frames, fallback timers and window listeners are released on close/unmount. Images use a lightbox; pinch/pan editing and a video player are outside this component's scope.

The gallery defaults to three desktop columns and two columns below 640px. `columns` accepts 2, 3 or 4; `gap` defaults to 12; `tilt` and `showCaptions` default to true. Standard div props are supported. `portalContainer` can target a dedicated overlay container, including one in Shadow DOM; include the component stylesheet there. Background inert isolation and focus restoration work across shadow boundaries. The default overlay is mounted on `document.body`.

`ZoomImage` is also exported for individual images:

```tsx
import { ZoomImage } from "@/components/ui/zoom-gallery"

<ZoomImage src="/thumb.webp" fullSrc="/original.jpg" width={2400} height={1600} alt="Mountain lake" />
```

The demo uses six replacement [Unsplash photographs](../assets/zoom-gallery/SOURCES.md), with separate 420px thumbnails and uncropped 2400px high-resolution images stored locally. The installable component requires the caller's image URLs; no sample photography is embedded in JavaScript or registry files. [Source notes and licenses](../components/ui/zoom-gallery/SOURCES.md) retain the Postly and Cali attributions.
