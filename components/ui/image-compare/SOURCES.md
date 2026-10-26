# Image Compare sources

## Component

- Upstream: [Bencho Image Compare](https://github.com/cabralorenzo/bencho/tree/91d66c97d2dc2cbef0089b220439eb41705f1303/blocks/image-compare), by Lorenzo Cabra.
- Pinned revision: `91d66c97d2dc2cbef0089b220439eb41705f1303`.
- Original files: [`Compare.tsx`](https://github.com/cabralorenzo/bencho/blob/91d66c97d2dc2cbef0089b220439eb41705f1303/blocks/image-compare/Compare.tsx) and [`Compare.css`](https://github.com/cabralorenzo/bencho/blob/91d66c97d2dc2cbef0089b220439eb41705f1303/blocks/image-compare/Compare.css).
- The component's upstream README identifies it as an MIT-licensed free block. The exact upstream root license is retained in [LICENSE.md](./LICENSE.md).
- The adaptation keeps the shared curved divider and image mask, spring settling and flick-to-edge interaction. Both image layers remain stationary, consistent with upstream CSS. It adds caller-provided image URLs, scoped styles, responsive dimensions, keyboard endpoints, reduced-motion support and pointer lifecycle handling.

## Replacement demo photograph

- Uses the existing `assets/zoom-gallery/valley-thumb.webp`, embedded in `image-compare-demo.ts` so installed examples do not depend on site paths.
- Original: [Unsplash mountain lake photograph](https://images.unsplash.com/photo-1493246507139-91e8fad9978e).
- License: [Unsplash License](https://unsplash.com/license).
- The Before treatment applies grayscale in CSS to the same image; the photo file is unchanged.
- The Bencho website's `/blocks/xray-2.jpg` and `/blocks/yak.jpg` photographs are excluded from its MIT license and are not included here. Bencho branding and its goat mark are also not included.
