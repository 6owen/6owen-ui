# Template Landing Page sources

Ported on 2026-11-06 from the user's local `downloader-frontend` project. `source-snapshot.json` records SHA-256 fingerprints of the exact files read for this port. The source project was not modified.

The upstream page was a local adaptation of [Cromma's Chinese homepage](https://cromma.ai/zh-Hans/), with its branding changed to Template and its original imagery restored. This entry preserves that supplied design; it is not a new independently designed landing page.

Retained material:

- `content.ts`: the supplied `assets/cromma/main.html`, with local image paths embedded as data URLs.
- `main.css`, `page.css`, `logo.css`: the supplied `app/cromma/` styles; the font path is embedded locally.
- `copy.json` and `art.json`: original page copy, demo data and SVG artwork from the supplied project.
- `bubble-surface.js`: its extracted Cromma `toast-art-DdVb21Cg.js` geometry/rendering module, preserving the source attribution.
- Original avatars, connector illustrations and Montserrat font: the supplied `public/cromma/` resources.
- `assets.ts`: the supplied original Template logo from `public/template-logo.svg`.
- `chrome.tsx`, `interactions.tsx`, `bubbles.tsx`: the supplied React navigation, Footer and demo controllers, with portable relative imports.
- `ui/`: the supplied Base UI navigation wrapper and 6owen SoftButton. SoftButton background: [6owen credits](https://github.com/6owen/6owen-ui/blob/main/docs/credits.md).

The registry retains these source references and does not assign a new license to the upstream copy, illustrations or drawing code. Replace product copy, branding and contact details when adapting the template to another product.

The gallery's own preview document and packaging are implemented in 6owen. No source-site scripts, telemetry, Canvas, account service or downloader backend is loaded.
