# Winkfold source provenance

- Repository: https://github.com/AdityaKodez/winkfold
- Website: https://winkfold.akoder.xyz/
- Source commit: `3cfce6d251f89aa89d53b4282b69262babbe5ae2`
- Copyright: 2026 Aditya (adityakodez). Code and all four avatar packs are MIT licensed; original text is retained in `LICENSE.md` and `NOTICE.md`.
- `source-snapshot.json` records the SHA-256 of each copied upstream implementation file before adaptation.

## Preserved

The homepage Hero and CSS, physics field/simulation, spring implementation, blur reveals, command-copy control, site navigation, theme button, icons, code highlighting, name playground, page CSS, and interactive garden implementation are copied from upstream. Homepage avatar ordering is copied from `app/page.tsx`. All 86 catalog entries and animated/still SVG assets are bundled without visual edits.

## Adaptations

Next.js Link and pathname imports use a small query-router adapter. Sponsor images use native `img`. The original SSR GitHub star fetch and live sponsorship/payment backend are omitted; the browser star count behavior remains. The hero sponsorship slot uses the original empty state and links to the local Sponsor page. Server metadata and Vercel Analytics are omitted. Audio, fonts and SVG URLs are embedded for registry portability; the gallery build externalizes fonts and avatar images into local hashed files. Garden SVG fragments are inlined into `defs` because SVG `use` cannot reliably reference a data URL. The upstream garden animation remains intact.

Secondary pages retain original markup patterns and styles with reduced content: 20 library samples, three documentation sections plus the original playground, and two original-creator support links. No new visual design system is introduced.

Quicksand, Inter and Caveat are the original font families, redistributed from Fontsource as Latin variable WOFF2 files under their SIL Open Font Licenses. The three font license files are included beside this document. `fonts.css` binds them to the upstream CSS variables formerly assigned by Next.js.
