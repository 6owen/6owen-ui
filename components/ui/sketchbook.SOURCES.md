# Sketchbook source notes

Reference: [Zhao Chunxiang's sketchbook](https://chunxiang.ai/), inspected 2026-10-17.

The public CSS (`/assets/index-BWTfdExU.css`) and client module (`/assets/index-DF2W7RLW.js`) were inspected to reproduce the original two-sided sheet geometry, clipping, lighting, spring constants and introductory sweep. The standalone React component is implemented locally, with scoped selectors, local keyboard/pointer handling, dynamic collections, reduced-motion support and lifecycle cleanup. It does not depend on the reference application's router, translations, OGL renderer or application code.

Preserved parameters: spread ratio 9:8; maximum book width 760px; perspective 1750px at 50% 46%; turn angle 180°; complete spring 170/26; return spring 150/24; drag distance 62% of book width; release threshold 0.42 or velocity above 1.1; tilt ±3.2°/±5° with 0.14 interpolation; sine-shaped page shade (18%) and glare (12%); opening turns 0.26−0.19×sin(πt) seconds with horizontal blur. The component scales typography and arrow spacing to its host instead of the application viewport.

The eight original JPG plates appear in the local demonstration for visual comparison only. The artwork remains the original author's property. Its public URLs and SHA-256 hashes are recorded in `assets/sketchbook/manifest.json`. No license for that artwork is asserted. The preview's Chinese journal text and keepsake notes are newly authored fictional demo content; they replace the reference site's captions, products, personal stories and awards. The installable registry item contains the reusable component and these notes; it does not include the artwork or demo content. Supply your own `pages` when using the component.

The background name and inner-page watermark are optional data supplied by the preview, rather than a hard-coded identity in the component. The preview uses `6OWEN JOURNAL` and contains no outbound article or product links. The reference links in these notes credit the source of the retained artwork and interaction.
