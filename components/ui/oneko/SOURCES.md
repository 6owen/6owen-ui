# Oneko source notes

Ported from [0xdhrv/oneko](https://github.com/0xdhrv/oneko) at commit `2e25e51205a130f3de0817be13d83c3f4b68a824`, inspected 2026-10-18. The upstream installable registry is the source of the React shell, hooks, animation engine, pathfinding, controls, zones, pixel art and embedded skins. Playground/editor components are not installed.

The module tree is kept together under `components/ui/oneko/`; framework-specific `@/` imports were converted to relative imports. `components/ui/oneko.tsx` provides named and default exports, plus the skin catalog and defaults. Bubbles use a black-and-white stepped pixel frame and tail. Bubble colors and typography have standalone defaults (`--oneko-background`, `--oneko-foreground`, `--oneko-border`, `--oneko-font`) instead of depending on the upstream site's theme. Audio created by an instance is stopped and released on unmount. Oversized bubbles scale down to fit narrow viewports. The original behavior, sprites, state machine and 10 Hz animation loop are retained.

The library preview renders this same viewport cat directly in the host document. It follows the pointer across the whole page, with settings in the shared Customize card. Hidden component previews unmount their cats; compact homepage previews activate only while hovered. Both the animated cat and reduced-motion resting sprite attach to document.body.

Code retains the upstream [MIT license](LICENSE.txt). Artwork credits are reproduced in [SKINS.md](SKINS.md); the code license does not relicense that artwork. All 24 bundled sheets are copied unchanged. Optional audio is copied unchanged from the upstream `public/cat-sounds/` into the site's `assets/oneko/cat-sounds/`; sound is off by default and audio files are not part of the installable registry.
