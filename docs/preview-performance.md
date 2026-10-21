# Preview loading and performance

The original site bundled all 42 previews, compiled styles, embedded media and dependencies into one script: 15,790,190 bytes uncompressed (about 6.88 MB gzip). The synchronous catalog also contained every component's source: 1,083,095 bytes. On 2026-10-21 the production Sticker Forge route reproduced a failed script download after roughly 48–55 seconds, leaving every preview unmounted. Local regression tests also confirmed that a detail page initialized all 42 previews, including the 41 hidden cards.

The build now emits a small ES module bootstrap with dynamic imports per component. A detail page loads only its selected preview and tears it down when another component is selected. Homepage previews are loaded near the viewport and released when hidden or scrolled away. Pending imports cannot initialize an obsolete preview after navigation. A single theme observer serves mounted previews, with popup portals cleaned up on unmount.

The catalog contains metadata and hashed source URLs; source panels and copy actions fetch the component's source separately. Large inline font/image data is extracted into independent, content-addressed assets during the website build. Installable registry source remains self-contained. Chunks, media and source assets use hashed filenames and immutable caching headers on Netlify.

Run `npm run build:site`, then `npm run test:preview-loading` and `npm run check:components`. The loading tests cover selected-only mounting, navigation teardown, obsolete async imports, homepage visibility, source-request deduplication/retry, and generated payload budgets. The test bundle is removed after execution.

When investigating production, distinguish transfer failure from shader/artwork initialization. Sticker Forge still needs Three.js, WebGL and artwork preparation; it should no longer download unrelated books, templates, avatar assets or sprite packs first. Browser timings depend on connection and GPU and should not be compared directly with localhost timings.
