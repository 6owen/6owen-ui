# Carousel sources

- Upstream: [Bencho Carousel](https://github.com/cabralorenzo/bencho/tree/91d66c97d2dc2cbef0089b220439eb41705f1303/blocks/carousel), by Lorenzo Cabra.
- Pinned revision: `91d66c97d2dc2cbef0089b220439eb41705f1303`.
- Original files: `Carousel.tsx` and `Carousel.css`. The component README explicitly identifies it as MIT licensed. The exact upstream root notice is preserved in [LICENSE.md](./LICENSE.md).
- Retains the circular card geometry, depth ordering, card angles, floating motion, inward hover tilt and swipe settling.
- Adds configurable images, responsive geometry, accessible image descriptions and selection announcements, active-pointer handling, coordinated spin/settle motion, live reduced-motion handling and visibility suspension.

## Replacement demo photographs

The original website photographs do not travel with the MIT component. Instead, `carousel-demo.ts` embeds five existing local thumbnails from `assets/zoom-gallery/`, under the [Unsplash License](https://unsplash.com/license):

- Ocean: [original photograph](https://images.unsplash.com/photo-1518837695005-2083093ee35b).
- Architecture: [original photograph](https://images.unsplash.com/photo-1487958449943-2429e8be8625).
- Forest: [original photograph](https://images.unsplash.com/photo-1441974231531-c6227db76b6e).
- Lake: [original photograph](https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1).
- Valley: [original photograph](https://images.unsplash.com/photo-1493246507139-91e8fad9978e).

The files are unchanged 420px-wide WebP thumbnails. The site build externalizes the embedded bytes to local media files; the installation registry keeps them embedded for portable examples. No Bencho website photographs, wordmark or goat mark are included.
