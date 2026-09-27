# Grid Hero background fidelity

final result: passed

## Scope and evidence

Directly port the background and frame from the user-supplied reference homepage's `/en` page. Keep the existing neutral component names and simple mock cards.

- Reference CSS and DOM: public `pages-vJ_xmgct.css` and `pages-DbOu2mCq.js` bundles, captured on 2026-09-27.
- Same-size reference: `/tmp/grid-hero-fidelity/reference-936.png`.
- Same-size implementation: `/tmp/grid-hero-fidelity/implementation-936.png`.
- Side-by-side overview and enlarged frame details: `/tmp/grid-hero-fidelity/comparison.png`.
- Both comparison captures use a 936 × 440 CSS-pixel surface at DPR 2 (1872 × 880 image pixels). The implementation is cropped from a full-page browser capture.

## Corrections verified

- Copied the source's two 20px repeating linear gradients, zero grid offset, solid background and line colors.
- Restored cell-rounded frame dimensions and only right/bottom borders; top/left lines come from the gradients.
- Copied the source's 48px outward corner extensions, downward bottom extensions and 8px circular markers.
- Separated the content overlay from the fixed frame, starting below the 24px gutter and 56px header.
- Removed the header's permanent elevated stacking order, which had obscured the upper half of the mat's top corner markers. The language menu temporarily raises the header when open.

## Visual and functional checks

| Surface | Result |
| --- | --- |
| Typography | Existing embedded DM Sans and mock copy retained; no typography changes were required for this background correction. |
| Spacing and geometry | Header/mat junction, grid phase, right edge and bottom corners compared at identical dimensions. |
| Colors | Both browser PNG captures agree on the grid/background colors; the unobstructed outer-right background strip matches pixel for pixel. |
| Assets and texture | Background uses the source CSS gradients. The source's effective solid background overrides its earlier noise declaration. |
| Content | Three existing fictional cards retained as requested; reference portfolio content is outside this task's scope. |
| Narrow layout | Checked at a 390 × 844 viewport: framed grid remains aligned and mock cards retain horizontal scrolling. |
| Menu | Language menu opens above the content; Escape closes it and restores focus to its trigger. |
| Runtime | Browser console had zero messages during preview verification. |
| Build and checks | Component type check, all 9 Paper Craft tests, registry/preview build and whitespace check passed. |

No remaining P0/P1/P2 findings in the background/frame scope. Foreground mock content intentionally differs from the reference.
