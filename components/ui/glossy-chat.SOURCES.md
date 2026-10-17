# Glossy Bubble and Glass Avatar

Reference: [the reference site, network section](https://cromma.ai/#network), inspected 2026-10-17. These are ports of the public SVG drawing code, rather than CSS approximations of the screenshots.

Inspected resources:

- `https://cromma.ai/assets/toast-art-CpDe56kG.js`: bubble corner/cubic-tail geometry, the nine SVG paint layers, avatar outline sampling, porthole frame, inset light and transparent AI slot.
- `https://cromma.ai/assets/main-JeLED40K.css`: original incoming/outgoing light/dark paints and avatar material tokens.
- `https://cromma.ai/assets/App-DsSpWZre.js` and `App-BTpFM-pO.css`: network previews, `network-memory-faces`, avatar sizing and inline demo images.
- `https://cromma.ai/assets/montserrat-Dk9Pm7OY.woff2`: original Montserrat font, embedded unchanged in `glossy-chat-font.css`. Its SIL OFL notice is bundled in `glossy-chat-font.LICENSE.txt`.

`GlossyBubble` keeps the original 20px radius, 0.6 smoothing, 0.05 tail fillet, five cubic tail segments, 15px/10px padding and 13px/22px text. It draws the original base gradient, broad lower shade, two Gaussian light spots, blurred edge glow, inner line, two directional rims and outer line. The capsule form and optional tail correspond to the network example. The full chat application's grouped-message shape, metadata, audio, markdown and messaging runtime are outside this component.

`GlassAvatar` keeps the original exponent-4.5, 128-segment outline; rendered height `(size + 4)` and width `height × 0.9202454`; human 2%/AI 4% porthole frame; 145° frame light; 132° AI glass; original blur, bevel and slot dimensions. The bot slot is subtracted with an SVG mask, so the host background shows through. Empty/broken sources use a local initial fallback; SVG image loading and errors are handled independently per instance. Person and bot variants correspond to the requested pair; group-owner badges and presence are outside this extraction.

The local demonstrations use the existing project portrait `assets/avatars/avatar-2.webp` and a locally authored robot illustration, `assets/glossy-chat/avatar-robot.svg`. The original portraits have been replaced. The registry items include the components, geometry, font and notices, but exclude the demo portraits. The demo asset sources and hashes, and the font hash, are recorded in `assets/glossy-chat/manifest.json`.

Both components are independent React components with scoped selectors and custom properties. They have no dependency on the reference site's router, account system, application providers or chat service.
