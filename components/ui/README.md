# UI components

- `sticker-forge.tsx/css` → Sticker: React adapter for the supplied CatsJuice Sticker Forge engine. Text/SVG/image artwork, real WebGL curls, Snap/reset/stay release and four materials. Browser-only initialization, mutable source/options, default-muted sound and async GPU cleanup. Core modules and original MIT license are in `sticker-forge/`. See `../../docs/sticker-forge.md`.

Reusable components are registered in `../catalog.json`; their preview modules live in `../preview`. Update this file when adding a component or changing its public API.

- `frosted-folder-lookbook.tsx/css` opens a frosted folder and spreads up to four photo prints. The four default WebP images live in `frosted-folder-lookbook/images.ts`. [Usage](../../docs/frosted-folder-lookbook.md)

- `distortion-footer.tsx/css` → Footer: china-university's oversized 6owen-ui Distortion Footer shader panel with copyright, legal links and Light/System/Dark buttons. Exports `DistortionFooter` and standalone `DistortionTextPanel`. Includes local Outfit / Work Sans, static fallback, velocity decay, idle/offscreen pause and full lifecycle cleanup. See `../../docs/distortion-footer.md`.

- `brickyard-footer.tsx/css` → Footer: original Brickyard procedural brick playground, rolling die and simulated cursor crew. Customizable brand, separate brand home link, optional tagline and four link groups; Three.js and cannon-es, local Geist font, responsive containers, reduced-motion/static fallback and instance-local cleanup. Also powers the site's shared footer through `../site/`. See `../../docs/brickyard-footer.md` and `brickyard-footer/SOURCES.md`.

- `svg-border-bottom-card.tsx/css` → SVG: black card with the original locally downloaded Arc farewell white SVG wave. Exports `SvgBorderBottomCard` and the standalone decorative `SvgBorderBottomEdge`; preserves the original 845px × 56px repeat and -9px offset. The SVG is embedded for portable installation, with the unchanged original at `assets/svg/hero-edge.svg`. See `../../docs/svg-border-bottom-card.md`.

- `carousel.tsx/css` → Gallery: Bencho's MIT circular photo carousel. `Carousel` supports configurable images, endless drag/flick navigation, depth, floating, hover press and optional spin. Includes responsive fitting, keyboard navigation, reduced-motion and hidden/offscreen suspension. Default local photographs are embedded in `carousel-demo.ts`. See `../../docs/carousel.md`.

- `eye-tracker.tsx/css` → Cursor: Bencho's MIT Eye Tracker. `Watcher` / `EyeTracker` offers sphere-projected eyes, spring following, blinking, shape morphing and a keyboard-accessible poke bubble. Configure shape, eyes, follow, bounce, size and idle mode. Tracking stays within the nearest `data-eye-tracker-scope` or its own frame. Includes reduced-motion, pause and hidden/offscreen suspension. See `../../docs/eye-tracker.md`.

- `image-compare.tsx/css` → Gallery: Bencho's MIT-licensed curved image comparison slider. Exports `Compare` and `ImageCompare`; configurable images, labels, corner and frame size, spring divider, flick-to-edge, keyboard control and reduced-motion support. The embedded replacement photograph in `image-compare-demo.ts` keeps the default example portable. Upstream license and provenance are in `image-compare/`. See `../../docs/image-compare.md`.

- `metal-badge.tsx/css` → Badge: metallic SVG relief adapted from SchoolMedalPreview. Renderer reuse, hidden-geometry filtering, bounded distinct layers, error recovery, render suspension and GPU disposal. Filled vector artwork only; strokes/text/clipping require preprocessing. See `../../docs/metal-badge.md` and `../../docs/metal-badge-review.md`.

- `boai-agent-template.tsx`, `boai-agent-template.css`: Template category. BoAI Agent's unified Soft visual system and application shell, including light/dark tokens, rail, sidebar, main content, toolbar and optional details. Exports `BoaiAgentTemplate`, `BoaiAgentShell`, Sidebar/Content/Detail parts and matching Button/Card/Input/Textarea/Select/Toggle/Tabs/Separator/Icon controls. The local example accepts conversation data and callbacks; shell slots accept arbitrary application content. React-only; scoped stylesheet. `boai-agent-template-font.css` embeds the original Geist font with its OFL notice. See `../../docs/boai-agent-template.md`.

- `fluted-glass.tsx`, `fluted-glass.css`: Background → Glass. React port of anegelya's Vue FlutedGlass, with original fluted/cross/romb/circle masks and layered backdrop blur. Accepts `type`, `angle`, `children`, div props and ref. Foreground stays clear and interactive; provide a sized parent with artwork behind the glass. React-only dependency; upstream MIT notice in `fluted-glass.LICENSE.md`. See `../../docs/fluted-glass.md`.

- `select.tsx`, `select.css`: shared shadcn Base UI Select parts used by all active preview dropdowns. `SelectContent` accepts a portal `container` for isolated previews; standalone consumers use the normal body portal. Uses the existing Base UI and class utilities.
- `zed-noise.tsx`, `zed-noise.css`: Background → Noise. Original Zed WebP grain with `opacity` (0.03), `darkOpacity` (0.012), and `tileSize` (180px). CSS embeds the downloaded asset; use inside a positioned parent, with content above the decorative overlay. See `../../docs/zed-noise.md`.

- `soft-button.tsx`, `texture-button.tsx`, `zed-button.tsx`: Base UI button styles with independent variants, sizes and scoped stylesheets.
- `border-card.tsx`, `border-card.css`: Cult UI Popover Form's inset border as a reusable card surface. Exports Header, Title, Description, Content, Footer, Button and Handle parts. Footer separator/cutouts are optional. The root forwards refs and DOM props for Base UI Popup `render` composition; overlay behavior belongs to the host Dialog/Popover. The top notch is decorative unless supplied a labeled control via `topAction`. See `../../docs/border-card.md`.
- `customize-card.tsx`, `customize-card.css`: second Card style, extracted from the Silk Customize panel. Exports Header, Title, Description, Content and Footer parts; a 14px title with 8px vertical header padding plus `mb-1`, and `rounded-xl` outer/inner surfaces. The Card preview contains mock collection data and a local bunny SVG; Silk keeps its configuration controls. Content is supplied by the host. See `../../docs/customize-card.md`.
- `soft-card.tsx`, `soft-card.css`: third Card style, extracted from Chat Composer’s target menu. Keeps its 12px radius, fine border and layered shadow, with composable Header, Title, Description, Content and Footer. Ref forwarding supports Base UI Popup composition. No assistant runtime dependency. See `../../docs/soft-card.md`.
- `texture-card.tsx`, `texture-card.css`: Cult UI’s five-layer TextureCardStyled surface, exported as TextureCard and TextureCardStyled. Includes Header, Title, Description, Content, Footer and Base UI TextureSeparator. Original 24px outer corner, concentric inner corners and gradient; ordinary mock preview without a form. MIT notice preserved. See `../../docs/texture-card.md`.
- `chat-composer.tsx`: assistant-ui composer with a soft capsule surface; runtime supplied by the host.
- `bookshelf.tsx`, `vinyl-shelf.tsx`, `shelves/`: Postly collection shelves. See `shelves/README.md` for data, helpers and provenance.
- `silk.tsx`, `silk.css`, `silk.LICENSE.md`: two-color Silk WebGL background copied from work-agent. The original shaders, uniforms and defaults are preserved. The library adds a client boundary, named export (alongside default), `className`, `paused` and reduced-motion handling. Set an explicit parent height. Both colors use six-digit hex values. Requires React Three Fiber, Three.js and WebGL. Upstream React Bits includes a Commons Clause restriction on redistributing the components themselves.
- `texture-overlay.tsx`, `texture-overlay.css`: Background → Pattern. Cult UI's CSS gradient overlay textures, with `texture`, `opacity` and `className`. Place inside a positioned container. Decorative, hidden from accessibility tools and does not intercept clicks. See `../../docs/texture-overlay.md`.
- `bg-image-texture.tsx`, `bg-image-texture.css`: Background → Noise. Cult UI's five image-based textures bundled for portable installation. Accepts `variant`, `opacity`, `children` and container DOM props. Opacity affects only the decorative layer. See `../../docs/bg-image-texture.md`.

- `noise.tsx`, `noise.css`: Background → Noise, alongside Zed Noise and Arc Noise. Canvas-generated grain adapted from the BoAI Noise component; overlays any positioned component without an image asset. Keeps the five original pattern props and adds pause/reduced-motion support with offscreen/hidden-tab suspension. Named and default exports. See `../../docs/noise.md`.
- `boai-hero.tsx`, `boai-hero.css`: Hero category. Reusable BoAI landing hero with parameterized copy, logo, actions and grain/smoke effects. Includes original logo and fonts without application-path dependencies. See `../../docs/boai-hero.md`.
- `color-bends.tsx`, `color-bends.css`: supporting Three.js smoke effect used by BoaiHero, ported from the local React Bits ColorBends source. Shared upstream notice is in `react-bits.LICENSE.md`; font notices are in `boai-hero-fonts.LICENSE.md`.

- `boai-hero-header.tsx`, `boai-hero-header.css`: matching BoAI header helper for the Hero example. Preserves the transparent navigation over the blue surface, with responsive links and shared preview locale. Included in the BoAI Hero registry item.

- `neumorphic-button.tsx`, `neumorphic-button.css`: pinky-pig’s three-layer surface, wrapped in Base UI and CVA. Eleven Soft-style semantic variants, `sm` / `md` / `lg` (28/32/40px) and icon sizes. Default is primary/md. The 200px source geometry is available as `variant="secondary" size="original"`. Supports disabled, ref and render composition. MIT notice in `pinky-pig-button.LICENSE.txt`.
- `curly-cursor.tsx`, `curly-cursor.css`: Cursor category. Canvas spring trail from pinky-pig’s fork of Ksenia Kondrashova. `scope="viewport"` (default) or `container`; color, pointsNumber, widthFactor, spring, friction, intro and paused. Decorative, click-through, reduced-motion aware, pauses hidden/offscreen and cleans up listeners and animation frames. MIT notice included.
- `fan-pattern.tsx`, `fan-pattern.css`: Background → Pattern. Exact 56×28 fan SVG and original purple/60% opacity. Configure tileSize, opacity and backgroundColor; children and div props supported.
- `svg-paper.tsx`, `svg-paper.css`: Background → Paper. White SVG fractal texture (0.025 frequency, 5 octaves) with original lighting. `opacity` defaults to 1. Children and div props supported; unique SVG filter ids.
- `black-paper.tsx`, `black-paper.css`: Background → Paper. Exact dark paper SVG (0.06 frequency, 5 octaves, #080808 light, 18% opacity over #0a0a0a). Children and div props supported; unique filter ids.
- `laper-paper.tsx`, `laper-paper.css`: Background → Paper. Original Laper JPG embedded locally; 35% opacity, repeat, multiply blend, contrast(1.2). Supports children, div props, ref and opacity. The persistent asset replaces the nonportable blob URL. Original image retained in `assets/textures/laper-paper.jpg`.

- `arc-noise.tsx`, `arc-noise.css`: Background → Noise. Original Arc 220×220 PNG embedded unchanged; `opacity` defaults to 0.1 and `tileSize` to 220. Decorative absolute overlay; use a positioned parent. See `../../docs/arc-noise.md`.
- `mouse-tail-gsap.tsx`: Cursor. Original my-love GSAP trail with a 200px white ring, 50 round followers, 0.75 interpolation and 1% alpha per segment. Supports scope, color, size, opacity and paused. Uses a scoped GSAP context and pauses when idle.
- `mouse-tail.tsx`: Cursor. React conversion of arvin’s `MouseTailBackground.vue`: 18px tapered perfect-freehand stroke, currentColor, 10% opacity, no ring. Space toggles visibility; form fields and controls retain their normal keyboard behavior. Supports scope, color, size, opacity, toggleOnSpace and paused. Keeps the original immediate redraw and 32ms / 10% point decay; the loop stops at the final point. Source project MIT notice in `mouse-tail.LICENSE.txt`.
- `mouse-tail-events.ts`, `mouse-tail.css`: helpers bundled with both mouse-tail registry entries. Viewport/container coordinates, isolated pointer listeners, reduced-motion/visibility/offscreen handling and cleanup. Neither effect hides the native cursor or intercepts clicks. See `../../docs/mouse-tails.md`.

## Paper Craft components

- `profile-receipt.tsx/css` → Receipt: composable perforated profile receipt; image, bio, metadata, links and email props.
- `career-receipt.tsx/css` → Receipt: punched yellow timeline ticket; typed work/study/hatch rows and decimal-year positioning.
- `paper-book.tsx/css` → Book: single-book preview, three optional original cover variants, paper textures and interactive 3D spreads. Desktop geometry stays fixed during open/close; closing follows actual page animation completion, and onOpenChange(false) fires after the cover shuts. Exports `PaperBook` and `PaperBookContents`. Uses Base UI and Motion.
- `paper-craft/` holds original embedded artwork, shared fonts, checksums and source notices. See `docs/paper-craft.md` for API, page numbering and provenance.

- `grid-hero.tsx/css`, `grid-hero-header.tsx/css` → Hero: framed 20px cutting mat, responsive header, local Base UI language menu, pan and Organize. `GridHero` takes header options, height, children and onOrganize; `GridHeroItem` adds optional dragging and keyboard movement. Includes Motion and the independent button component. See `../../docs/grid-hero.md`.
- `capsule-button.tsx/css` → Button: Base UI + CVA, Soft-style semantic colors/surfaces plus original `glass`; sizes `sm` / `md` / `lg` and icon sizes. Default is primary/md; default/dark variant aliases retain the original surfaces. Exports `CapsuleButton` and `capsuleButtonVariants` for semantic link styling. 28px/32px/40px heights with the original capsule outline, blur and inset shadows.
- `../preview/paper-craft-demo-data.ts`: fictional receipt content, reserved example.com contacts, generated rabbit illustration and abstract company marks; used by Receipt previews. The Hero preview contains only three simple mock cards.

- `sound.tsx/css` → Media: `Sound` now-playing UI with morph, metadata, controlled playback/like/progress and transport callbacks. Default progress is a demonstration clock, without audio playback. See `../../docs/sound.md`.
- `seek.tsx/css` → Search: `Seek` expanding search input with scoped pointer attraction, controlled/local value, Enter submission and Escape/focus handling. See `../../docs/seek.md`.
- `bencho-motion.ts` shares live reduced-motion and element-width observation for Sound/Seek. Both registry items include it.

- `view-transition-theme-toggler.tsx/css` → Button: one component with Blueprint flip, seven shape reveals and a diagonal reveal, sharing theme state and lifecycle. See `../../docs/view-transition-theme-toggler.md`.
- `coverflow-cd-shelf.tsx/css` → Shelf: Jhey’s infinite GSAP Cover Flow with local collection data, tilted covers, reflection and scoped drag/wheel/keyboard navigation. See `../../docs/coverflow-cd-shelf.md`.

- `scroll-hide-header.tsx/css` → Header: Motion scroll-direction header; fixed/page or sticky/container scrolling, 150px threshold, focus reveal and reduced motion.
- `scroll-fade-header.tsx/css` → Header: landing-page shell with header/main/footer; the main viewport uses the original shadcn scroll-fade utility and a measured browser fallback. See `../../docs/scroll-headers.md`.

- `hero-film-track.tsx` renders a looping 35mm film strip with twelve composition stills, perforated rails and moving light. The renderer and stills ship in `hero-film-track/`.
- `draw-footer.tsx` draws a short brand name on a textured desk surface when the footer enters view. [Usage for both components](../../docs/hero-film-track-and-draw-footer.md).

- `studio-landing-template.tsx` composes a screenwriting homepage around a local sample film, with an editable script, a playable storyboard, a review desk and a guide library. [Template usage](../../docs/studio-landing-template.md).

- [李志的 CD 机](../../docs/lizhi-cd-template.md) restores the B&B 1701 player from `templates/lizhi-cd/`. Its React entry exports `LizhiCdTemplate` for embedding the standalone site.
