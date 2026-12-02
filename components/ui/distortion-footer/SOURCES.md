# Distortion Footer sources

- Supplied source: `/Users/wangwenbo/Desktop/china-university/apps/web/src/pages/_app/-components/layout/footer/distortion-text-panel.tsx` and its sibling `index.tsx`.
- Source repository HEAD inspected: `ebd3fd5251c48b92622f72b5f439cab0113912e7`.
- Original files remain unchanged. Copies are retained under `resources/distortion-footer/`.
- The visual scope follows the supplied screenshot: copyright/appearance/legal row and oversized DAXUESPACE panel. The university data/contact columns and app-specific consent/navigation are not part of this component.
- Preserved: 1600 × 520 text texture, 600 font weight starting at 220px, 98% fitting width, 15 × 15 displacement grid, 0.25 pointer radius, 0.15 strength, 0.9 relaxation and the fragment shader's 0.02 displacement multiplier.
- The supplied screenshot uses the source project's Outfit brand lettering. The local `@fontsource-variable/outfit` 5.3.0 Latin variable font is embedded unchanged and explicitly loaded before repainting the canvas; its SIL OFL notice is included in `Outfit.LICENSE.txt`. This also resolves the source's `Outfit` versus `Outfit Variable` family-name mismatch. The standalone panel accepts `fontFamily` for host fonts.
- The copyright row uses the source project's local `@fontsource-variable/work-sans` 5.3.0 Latin variable font, embedded unchanged. SIL OFL is included in `WorkSans.LICENSE.txt`.
- Integration changes: scoped footer layout and Light/System/Dark preference; configurable brand/copyright/links; static accessible fallback; pointer velocity decay and first-sample handling; idle/offscreen/hidden/paused/reduced-motion suspension; asynchronous cancellation, font redraw and partial-initialization/GPU/listener cleanup.
- This is a local port of user-supplied project code. Three.js and Lucide retain their dependency licenses. No additional upstream license is asserted for the supplied app code.

## Original SHA-256

- `distortion-text-panel.tsx`: `76e3aebbf67b87c47ac8aae93d1b40e98f6f044cbc9a9f57a7f999a0c09f4c2f`
- `footer.tsx`: `9bbdc70a945832075664ab04c3ace8471408e2d62f36ca9e9c7f2e713c58ce16`
