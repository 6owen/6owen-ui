# Zoom Gallery sources

Ported with permission from the user's local Postly project:

- `apps/my-blog/src/components/gallery/zoom-media.tsx`: image FLIP animation, viewport fitting, gesture dismissal and focus restoration.
- `apps/my-blog/src/components/gallery/corner-marks.tsx`: calibration corner marks.
- `apps/my-blog/src/components/gallery/gallery-page.tsx`: responsive two/three-column masonry.
- `apps/my-blog/src/components/photo-gallery/photo-gallery.tsx`: stable print tilt, staggered entrance and expanded captions.

The local source lives at `/Users/wangwenbo/Documents/wangwenbo/Mine/postly`. Its root MIT license is retained in `POSTLY_LICENSE.txt`.
The original visual design is adapted from [CaliCastle/cali.so](https://github.com/CaliCastle/cali.so), pinned commit `2205b93117f65829b0ab0e7489add55a9eaa2df1`. Its MIT license and content/asset exception are retained in `CALI_LICENSE.md`.

Changes for 6owen-ui: image-only API, ordinary React/HTML images instead of Next.js, scoped CSS, lazy thumbnail/original URLs, a thumbnail placeholder while the original loads, a close button, recoverable image errors, Shadow DOM compatible portals/inert isolation, and cleanup of both nested entrance animation frames. Source photographs from Postly/Cali are not included. The replacement demonstration photographs have separate attribution in `assets/zoom-gallery/SOURCES.md`.
