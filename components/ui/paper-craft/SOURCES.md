# Paper Craft component sources

Extracted from the reference portfolio homepage supplied by the user on 2026-09-27.

- `ProfileReceipt`: original receipt perforations, dimensions, typography, portrait treatment and separators.
- `CareerReceipt`: original punched header, clipped corner, yellow stock, striped gaps and proportional timeline.
- `PaperBook`: original 480×640 page geometry, cover and inside-cover artwork, paper image, 180-degree page rotations, 1.5px page stack and `[0.47, 0, 0.27, 1]` easing.

Source bundles inspected: `pages-DbOu2mCq.js`, `pages-vJ_xmgct.css`, `LocaleProvider-DQ0O7yMD.js`. Site-wide overlays were removed from the reusable surfaces. The Hero adapts desktop dragging and pan/organize behavior to a contained, scrollable component. The book uses local, responsive positioning, keyboard controls and reduced-motion handling. Preview pages are a short demonstration, not a copy of the complete portfolio.

`book-assets.ts` embeds the original PNG bytes without image conversion. Receipt previews use fictional content and locally drawn SVG placeholders, replacing the original portrait, brands, résumé and contact details. `asset-manifest.json` records upstream-relative paths, byte lengths and SHA-256 digests. DM Sans and Fira Code are embedded unchanged in `fonts.css` with their SIL OFL notices in `FONTS.LICENSE.txt`.

Design, portfolio content and artwork: the original site author and respective rights holders. No upstream code/artwork license was identified on the public homepage; these materials are not represented as MIT-licensed by 6owen-ui. The bundled font notices apply to the fonts only.

The career ticket’s Student icon is from Phosphor Icons; its MIT notice is retained in `PHOSPHOR.LICENSE.txt`.

- `GridHero` / `GridHeroHeader`: original #3a5f4a background, #568368 grid at 20px, frame dots, 24px top gutter and 56px header. Source functions `En`, `On`, `ar`; adapted to an embedded, accessible desktop with composable children.
- The Grid Hero background/frame DOM and `.cutting-mat` CSS are directly ported from `pages-DbOu2mCq.js` and `pages-vJ_xmgct.css`: zero-offset grid, right/bottom borders, cell-rounded dimensions, outward 48px corner rules, lower vertical rules and 8px dots. The content layer is separate from the background, matching the source structure. The source's effective background is solid green with CSS grid lines; its earlier noise declaration is overridden by its solid background declaration.
- `CapsuleButton`: original `un` header capsule and `$` floating-control surfaces, inset shadows, 4px blur, 32px/40px heights. Base UI and CVA supply the reusable button API.

The 6owen-ui Button extension adds Cromma-style semantic color/surface variants and sm/md/lg sizes (28/32/40px). Those are library additions, not upstream variants. `glass` preserves the original header surface; the Hero header selects it explicitly. The Hero preview now uses only three simple mock cards, without receipts or book artwork.

The book preview displays a single highlighted volume. The library adjusts its opening/closing timing to an 850ms eased cover and centering movement, uses a stable spread size, and waits for sheet completion when rewinding. Motion values update turning shadows and only change React stacking state when a sheet crosses the spine. These motion refinements replace the original easing and fixed closing delay.
