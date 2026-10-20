# Metal Badge source map

Adapted from the user-provided local `china-university` project:

- `apps/web/src/pages/_app/-components/school-medal-preview.tsx`: camera, neutral lighting, exposure, initial rotation, OrbitControls and metallic appearance.
- `school-medal-model.ts`: SVG fill extrusion, bevel, four-unit normalization and shallow relief dimensions.
- `school-medal-viewport.ts`: responsive camera and renderer sizing.

The library version adds visibility validation, explicit unsupported-feature errors, normalization before Float32 geometry, distinct shallow layer offsets, renderer reuse, error recovery, render suspension and deterministic disposal. These are adaptations, not unchanged vendor copies. See `docs/metal-badge-review.md` for the review and verification limits.

Three.js and its SVGLoader, OrbitControls and ExtrudeGeometry are used from the installed `three` package. Its MIT license is included in `THREE.LICENSE.txt`. The preview's Studio seal, star and ring are locally authored synthetic artwork; no production school assets are copied or bundled.
