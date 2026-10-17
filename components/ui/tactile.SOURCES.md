# Game Button and Porthole Avatar sources

Inspected 2026-10-18 in the live browser:

- [Channel](https://vibeloft.ai/channel): `.vibeloft-game-button--small`, including the blue refresh button and ink boarding button. The stylesheet was `ui-core-3ba8e7674550-BrBls6Uq.css`; rules were read from the loaded page's CSSOM.
- [Boarding pass](https://vibeloft.ai/boarding-pass): `span.relative.block.overflow-hidden.rounded-[45%].border.border-border.bg-card.h-[88px].w-[66px].shrink-0` and its three nested surfaces. The logged-out page shows the empty frame, which remains available without a name or image.

The button retains the source gradient, color mixes, inset highlight, three-step edge, hover sheen, 1px hover lift and 3px press. Primary, ink, jade and danger colors come from the source rules. Sizes 28/32/36px expose the base small height and the two observed page overrides. Native disabled handling, loading state and accessible focus are library integration features.

The avatar retains the original 66 × 88px dimensions, 5px inset, 45%/42%/40%/38% radii, 145° frame gradient, original inner shadows, 132° glass reflection and inset highlight ring. Both components explicitly retain the source's `corner-shape: superellipse(2)`; unsupported browsers receive a rounded-rectangle approximation. Light and dark tokens are isolated from the host page. Image loading/error handling, initials, optional glass and proportional sizing are library features.

The site uses Montserrat. The components reuse the library's existing Montserrat variable font bytes under a local family name, with the original SIL OFL notice in `tactile-font.LICENSE.txt`. The refresh SVG path is from the source button. Preview portraits are existing local project images; upstream user photos, site navigation, login and boarding-pass layout are excluded.
