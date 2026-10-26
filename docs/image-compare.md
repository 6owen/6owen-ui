# Image Compare

A draggable comparison of two aligned images, adapted from Bencho's [MIT-licensed Image Compare](https://github.com/cabralorenzo/bencho/tree/91d66c97d2dc2cbef0089b220439eb41705f1303/blocks/image-compare). The divider bends with a spring, and the image mask follows the same curve. A quick flick carries the divider to the corresponding edge; a slow drag stays where released. Both image layers remain stationary so their framing stays aligned.

```tsx
import { Compare } from "@/components/ui/image-compare"

<Compare labels corner={20} />
```

`ImageCompare` is an alias of `Compare`. The component imports its scoped stylesheet, so no separate CSS import is needed. The default demo photograph is bundled with the component and works without a remote image request.

Supply your own images to compare two versions of the same scene:

```tsx
<Compare
  beforeSrc="/photos/original.webp"
  afterSrc="/photos/edited.webp"
  beforeLabel="Original"
  afterLabel="Edited"
  aria-label="Compare the original and edited mountain photograph"
  width={540}
  height={360}
  labels
  corner={20}
/>
```

- `afterSrc` defaults to the embedded mountain-lake photograph. When `beforeSrc` is omitted, the component uses the same image with a grayscale treatment for the Before side. Supplying both sources displays each image as provided.
- Use matching image dimensions and framing. Both images cover the same frame and crop from the center.
- `labels` defaults to `true`. `beforeLabel` and `afterLabel` default to `Before` and `After`.
- `corner` defaults to `20` CSS pixels and is clamped to `0–28`.
- `width` and `height` default to `270` and `360` CSS pixels. The frame shrinks to fit a narrower parent while preserving that aspect ratio.
- `initialPosition` is the initial fraction of the Before image exposed, from `0` to `1`, default `0.5`. It is an initial value, not a controlled position.
- `className` and `style` customize the outer frame. Supply `aria-label` to describe the comparison to assistive technology.
- `reducedMotion` disables the spring and glide explicitly. The component also observes the system's reduced-motion preference.

Focus the frame and use Left/Right Arrow to move by 10%, or Home/End to reveal either image fully. The slider exposes its current position to assistive technology. Pointer capture keeps a drag active outside the frame; interrupted gestures cancel dragging. The animation loop stops when settled and is released on unmount.

Preview: `detail.html?t=image-compare`. Registry: `r/image-compare.json`. It needs React only, with no animation-library dependency. The registry includes the source, stylesheet, embedded demo image and [MIT notice](../components/ui/image-compare/LICENSE.md).

Run `npm run test:image-compare` for the focused pointer, keyboard, motion-preference and lifecycle checks.

The Bencho website photographs are not part of its MIT license and are not included. The replacement photograph comes from the repository's existing Unsplash assets; [source notes](../components/ui/image-compare/SOURCES.md) record the pinned component source and image provenance.
