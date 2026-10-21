# Gallery Folder sources

Adapted from [CatsJuice/sticker-forge](https://github.com/CatsJuice/sticker-forge), MIT, copyright 2026 CatsJuice.
Pinned upstream revision: `068caa49eef69745564a5debbc01bab3fcd31042`.

- [`app/GalleryFolder.tsx`](https://github.com/CatsJuice/sticker-forge/blob/068caa49eef69745564a5debbc01bab3fcd31042/app/GalleryFolder.tsx): folder SVG geometry, glass layers, deterministic collapsed layouts and vertical expanded previews.
- [`app/GalleryFolderDock.tsx`](https://github.com/CatsJuice/sticker-forge/blob/068caa49eef69745564a5debbc01bab3fcd31042/app/GalleryFolderDock.tsx): `gallery-folder-slot-motion` entrance spring.
- [`app/gallery-spring.ts`](https://github.com/CatsJuice/sticker-forge/blob/068caa49eef69745564a5debbc01bab3fcd31042/app/gallery-spring.ts): copied unchanged as `spring.ts`, including cancellation and reduced-motion support.
- [`app/globals.css`](https://github.com/CatsJuice/sticker-forge/blob/068caa49eef69745564a5debbc01bab3fcd31042/app/globals.css): scoped folder artwork styles.
- Preview-only React, Vue and Claude SVGs come from `public/default-gallery/` at the same revision. They remain in `assets/gallery-folder/`, outside the installable component.

The reusable component replaces gallery storage/blob lookups with caller-provided image URLs, uses unique SVG gradient IDs, supports sizing and keyboard focus, and exposes the native button props/ref. Dock editing, storage, import/export, quick editing and gallery overlays are application features and are not included.

See `LICENSE.md` for the upstream MIT license.
