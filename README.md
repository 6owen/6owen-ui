# 6owen-ui

A personal collection of React components, application templates, and reusable website design systems. Components are organized as **category → visual style → variants**. Preview each style, copy the source, or install it through the shadcn registry. Design systems provide standalone prompts and DESIGN.md references for generating pages in a consistent visual language.

```sh
npm install
npm run build
npm run dev
```

Open http://127.0.0.1:4173/detail.html?t=soft-button. The previous `?t=button` URL resolves to Soft Button.

Open http://127.0.0.1:4173/design-systems.html for the design collection: a style list on the left, a Preview / Files Studio in the center, and style details on the right. Files contains DESIGN.md and Prompt, each usable directly in an Agent. The first study is [Fieldwork — Terminal editorial](design-systems/pierre/DESIGN-preview.html), independently researched from pierre.computer on 2026-10-22. **Copy prompt** copies the standalone style prompt. Typography, composition, theme behavior, responsive rules, and adaptations are documented with concrete values. See [Design systems](docs/design-systems.md) for usage, authoring, and validation boundaries.

Run `npm run build:design-systems` to rebuild this collection alone; `npm run build` and `npm run build:site` include it. `npm run test:design-systems` checks artifact generation, navigation, and the copy/tab/preview interactions.

## Deployment

The active component library is a static site: it needs no application server, database or runtime secrets. Use Node.js 24 (specified in `.node-version`).

```sh
npm ci
npm run build:site
```

This rebuilds the components and creates `dist/` with the homepage, component details, assets, registry entries and documentation. It excludes development files and the inherited upstream demo/account/payment pages. `npm run build` and `npm run dev` retain their existing local workflow.

### Netlify

The live site is [6owen-ui.netlify.app](https://6owen-ui.netlify.app/). It is connected to the `main` branch of `6owen/6owen-ui`; pushing to that branch automatically builds and publishes the site. A local commit alone does not trigger deployment.

Import this Git repository into Netlify. The root `netlify.toml` sets the build command to `npm run build:site` and publish directory to `dist`. No environment variables are required.

With Netlify CLI installed and authenticated, `netlify deploy` builds and creates a preview deployment; use `netlify deploy --prod` to publish to production. The CLI will ask you to select or create a site if this directory is not linked yet. If the CLI is not installed globally, use `npx --yes netlify-cli deploy` instead.

### Cloudflare Workers Static Assets

With Wrangler 4 installed and authenticated, run:

```sh
wrangler deploy
```

The root `wrangler.jsonc` runs `npm run build:site` before deploying `dist/` as the `6owen-ui` Worker. Change `name` first if that name already belongs to a different project in your account. Use `wrangler login` if authentication is needed, `wrangler deploy --dry-run` to validate without publishing, or `wrangler dev` to preview locally.

For a Cloudflare Workers Git integration, use `npx wrangler deploy` as the deploy command; Wrangler runs the build specified in its configuration. You can leave the separate dashboard build command empty to avoid building twice. Cloudflare Pages can also publish the same `dist/`: set its build command to `npm run build:site` and output directory to `dist` (the included Wrangler configuration targets Workers).

After deploying, check `/`, `/detail.html?t=soft-button` and `/r/soft-button.json`. Component installation commands automatically use the current site's origin. Missing files return 404; the site does not need an SPA fallback.

Configuration references: [Netlify](https://docs.netlify.com/build/configure-builds/file-based-configuration/) and [Cloudflare Static Assets](https://developers.cloudflare.com/workers/static-assets/get-started/).

## Component catalog

`components/catalog.json` is the source of truth for categories, names, source references, preview modules, component files and registry dependencies. The build generates the homepage cards, grouped documentation navigation data, installation instructions, source panels and one registry item per style.

Previews load per component: detail pages initialize only the selected component, and homepage cards load near the viewport. Source code is fetched separately, and preview fonts/images are cached as independent assets. See [preview performance](docs/preview-performance.md). Run `npm run test:preview-loading` after the build to check loading behavior and payload budgets.

```text
Components
  Hero
    Boai Hero
    Grid Hero
  Button
    Soft Button
    Capsule Button
    Texture Button
    Zed Button
    Neumorphic Button
    Game Button
    View Transition Theme Toggler
  Search
    Search
  Media
    Now Playing
  Chat Input
    Chat Composer
  Bubble
    Glossy Bubble
  Avatar
    Glass Avatar
    Porthole Avatar
  Shelf
    Bookshelf
    CD Shelf
    Coverflow CD Shelf
  Receipt
    Profile Receipt
    Career Receipt
  Book
    Paper Book
    Sketchbook
    Leaf Book
  Background
    Animated
      Silk
    Pattern
      Texture Overlay
      Fan Pattern
    Noise
      Background Image Texture
      Zed Noise
      Noise
      Arc Noise
    Paper
      SVG Paper
      Laper Paper
      Black Paper
    Glass
      Fluted Glass
  Card
    Border Card
    Customize Card
    Soft Card
    Texture Card
  Cursor
    Pixel Cat
    Eye Tracker
    Curly Cursor
    Mouse Tail GSAP
    Mouse Tail
  Sticker
    Sticker Forge
  Badge
    Metal Badge
  Folder
    Gallery Folder
  Gallery
    Zoom Gallery
    Image Compare
    Carousel
  Template
    BoAI Agent Template
    Tonal Workspace Template
    Template Landing Page
  Mockup
    Glass Phone Mockup
    Glass Pad Mockup
    Safari
    iPhone
    Pad
```

- `components/ui/soft-button.tsx` — `SoftButton`, `softButtonVariants`, 11 variants and 3 sizes.
- `components/ui/soft-button.css` — Soft Button surface tokens and themes.
- `components/preview/soft-button-preview.tsx` — this style's variants, sizes and state controls.
- `components/preview/mount.tsx` — shared isolated preview mounting and theme synchronization.
- `build/components.mjs` — catalog-driven build.
- `r/soft-button.json` — independent shadcn installation entry.

[Template Landing Page](docs/template-landing-page.md) ports the current `downloader-frontend` marketing page, including its local images, chat demos, navigation and Footer. Preview: `detail.html?t=template-landing-page`; install: `r/template-landing-page.json`. The gallery runs the full page in an isolated document; the registry provides editable React source for a dedicated route.

```tsx
import { SoftButton } from "@/components/ui/soft-button"

<SoftButton variant="secondary" size="medium">Confirm</SoftButton>
```

## Texture Button

[Cult UI Texture Button](https://www.cult-ui.com/docs/components/texture-button) retains its original two-layer gradients, six variants and four sizes. It uses Base UI and Tailwind CSS v4. Preview: `detail.html?t=texture-button`; install: `r/texture-button.json`. The original MIT notice is included in the component source.

## Zed Button

[Zed Button](docs/zed-button.md) uses the primary, secondary and ghost button surfaces extracted from [zed.dev](https://zed.dev/), extended with Soft Button-inspired ink, info, warning and danger colors. All seven variants appear together, with 32px/36px sizes, leading/trailing icons and optional key hints. Preview: `detail.html?t=zed-button`; install: `r/zed-button.json`. Includes iA Writer Quattro S Regular and its SIL OFL license.

## View Transition Theme Toggler

[View Transition Theme Toggler](docs/view-transition-theme-toggler.md) combines the Blueprint page flip, seven shape reveals and a diagonal light/dark reveal in one component. The preview keeps the Blueprint scene, with shape buttons below that each switch the same theme. Preview: `detail.html?t=view-transition-theme-toggler`; install: `r/view-transition-theme-toggler.json`. The previous two detail URLs remain aliases.

## Chat input

[Chat Composer](docs/chat-composer.md) follows assistant-ui composer primitives and uses a capsule surface. Its runtime is supplied by the host application. Open `detail.html?t=chat-composer` for a local interactive demonstration; install via `r/chat-composer.json`.

Run `npm run test:composer` to check the interaction behavior.

## Shelves

[Bookshelf and CD Shelf](docs/shelves.md) are ported from the original Postly components, preserving the wooden shelves, 3D covers, selection and motion. Both accept collection data through `items`. The previews include the original 11 books, 15 tracks and local cover images.

Open `detail.html?t=bookshelf` or `detail.html?t=vinyl-shelf`; install independently using `r/bookshelf.json` or `r/vinyl-shelf.json`. Run `npm run test:shelves` for keyboard selection, links and collection replacement checks.

[Coverflow CD Shelf](docs/coverflow-cd-shelf.md) adds Jhey’s infinite cover flow as another Shelf style: tilted covers, reflections and centered enlargement, with local drag, wheel and keyboard browsing. It reuses the existing local CD collection. Preview: `detail.html?t=coverflow-cd-shelf`; install: `r/coverflow-cd-shelf.json`.

## Backgrounds

Backgrounds are grouped by rendering type. **Animated** contains motion backgrounds, **Pattern** contains CSS / SVG patterns, **Noise** contains Canvas grain and image-based textures, **Paper** contains paper surfaces, and **Glass** contains frosted glass surfaces. Choose Background on the homepage to filter these types; the documentation sidebar uses the same groups. The optional `subcategory` field in the catalog controls this grouping.

Run `npm run test:backgrounds` to check layering, custom class names, opacity, DOM props and accessibility.

[Fluted Glass](docs/fluted-glass.md) converts [anegelya's Vue component](https://github.com/anegelya/fluted-glass/blob/main/src/components/FlutedGlass.vue) to React, preserving its fluted, cross, diamond and ring masks, layered backdrop blur and clear foreground content. Choose a finish and angle in Customize Card. Preview: `detail.html?t=fluted-glass`; installation entry: `r/fluted-glass.json`. Scoped CSS and the original MIT license are bundled; Vue is not required.

[Texture Overlay](docs/texture-overlay.md) adapts [Cult UI Texture Overlay](https://www.cult-ui.com/docs/components/texture-overlay): dots, grids, diagonal lines, halftone and other CSS gradient textures. Its decorative layer supports adjustable opacity without blocking content interactions. Preview: `detail.html?t=texture-overlay`; installation entry: `r/texture-overlay.json`.

[Background Image Texture](docs/bg-image-texture.md) adapts [Cult UI BackgroundImageTexture](https://www.cult-ui.com/docs/components/bg-image-texture). Five original image textures ship with the component: fabric-of-squares, grid-noise, inflicted, debut-light and groovepaper. The texture opacity is independent of its children. Preview: `detail.html?t=bg-image-texture`; installation entry: `r/bg-image-texture.json`.

[Zed Noise](docs/zed-noise.md) uses the exact noise WebP supplied from Zed's website, downloaded to `assets/textures/zed-noise.webp` and embedded in the installable stylesheet. Defaults are 180px repeating tiles, 3% light-mode opacity and 1.2% dark-mode opacity. Preview: `detail.html?t=zed-noise`; installation entry: `r/zed-noise.json`.

Texture controls and galleries live inside Customize Card. Their opacity controls share one implementation. Component customization dropdowns use the shared shadcn Base UI Select; its menus keep their theme and styling outside clipped preview cards. The standalone BoAI Agent Template exports a native Select with the matching outlined control surface.

[Silk](docs/silk.md) retains the two-color shader from the local work-agent component. It fills a parent with an explicit height and supports shadow/highlight colors, speed, scale, noise, rotation and pause. Preview: `detail.html?t=silk`; installation entry: `r/silk.json`. The preview includes the original component defaults and the Work Agent light configuration. React Three Fiber and Three.js are installed as dependencies. See the bundled upstream license for the Commons Clause restriction on component redistribution.

## Cards

[Border Card](docs/border-card.md) extracts the inset frame, dashed footer and side cutouts from Cult UI Popover Form. Compose its header, content and footer freely, or use the same surface with Base UI Dialog / Popover. Preview: `detail.html?t=border-card`; installation entry: `r/border-card.json`. The Feedback preview stays local. The original MIT notice is preserved.

[Customize Card](docs/customize-card.md) is the second Card style, extracted from the Silk settings panel. It uses a compact 14px header and `rounded-xl` surfaces, with composable header/content/footer parts. Preview: `detail.html?t=customize-card`; installation entry: `r/customize-card.json`. Silk uses the same card component.

[Soft Card](docs/soft-card.md) extracts the “为我制作” menu surface from Chat Composer: 12px corners, a fine border, an off-white background and the original layered shadow. Header, content and footer are composable, with ordinary mock notes in the preview. Preview: `detail.html?t=soft-card`; installation entry: `r/soft-card.json`.

[Texture Card](docs/texture-card.md) preserves Cult UI’s five concentric border layers, neutral gradient and two-tone separators. Its preview uses ordinary mock notes without a form. Preview: `detail.html?t=texture-card`; installation entry: `r/texture-card.json`.

## Noise components

[Noise](docs/noise.md) is a standalone Canvas grain component extracted from BoAI's local Noise implementation. Overlay it on a card, button, image or other positioned component. It generates grain without image assets and supports intensity, size, scale, refresh interval and pause controls. Reduced-motion preferences, hidden tabs and offscreen previews stop animation. It is listed in **Background → Noise**, alongside Zed Noise and Arc Noise.

Preview: `detail.html?t=noise`; installation entry: `r/noise.json`. Run `npm run test:noise` to check animation suspension, cleanup and parameter changes.

## Heroes

[Boai Hero](docs/boai-hero.md) is the first **Hero** style, adapted from the BoAI homepage. It retains the blue surface, original logo, Instrument Serif italic heading, paired pill links and lower-left ColorBends smoke with Canvas grain. The example includes the matching BoAI header with brand, navigation and language control. Text, actions and logo are configurable; the reusable component has no BoAI application-config or i18n dependency. The required visual components, embedded assets and font notices are included in its registry item.

Preview: `detail.html?t=boai-hero`; installation entry: `r/boai-hero.json`.

Noise and ColorBends retain the independently verified React Bits MIT + Commons Clause notice in `components/ui/react-bits.LICENSE.md`, including its restriction on redistributing the components themselves.

## Stickers

[Sticker Forge](docs/sticker-forge.md) adds peelable text, SVG and image stickers under **Sticker**. It preserves the supplied Three.js engine's real curl, Snap release, residue, shadows and four materials. The preview includes appearance controls and reset/replay actions. Preview: `detail.html?t=sticker-forge`; install: `r/sticker-forge.json`. Audio defaults to muted. Run `npm run test:sticker-forge` for React lifecycle and source-update checks. The upstream MIT license ships with the component.

## Metal badges

[Metal Badge](docs/metal-badge.md) adds a Three.js SVG relief component under **Badge**, adapted from the local SchoolMedalPreview. It includes enamel/gold/silver/copper finishes, rotation, an SVG editor and explicit errors for unsupported artwork. Hidden-layer and dense-layer conversion issues are corrected; source replacement reuses the renderer and disposes old geometry. Preview: `detail.html?t=metal-badge`; install: `r/metal-badge.json`. See the [code review](docs/metal-badge-review.md) and run `npm run test:metal-badge`.

## Gallery folders

[Gallery Folder](docs/gallery-folder.md) extracts the translucent folder and spring-driven sticker stack from [CatsJuice/sticker-forge](https://github.com/CatsJuice/sticker-forge). Hover or focus opens the previews; color, size, artwork and expansion are configurable. Includes the upstream MIT license and reduced-motion support, with no animation-library dependency. Preview: `detail.html?t=gallery-folder`; install: `r/gallery-folder.json`. Run `npm run test:gallery-folder` for interaction and animation cleanup checks.

[Zoom Gallery](docs/zoom-gallery.md) ports the local Postly image gallery with masonry, print tilt, corner marks and FLIP zoom. The grid loads lightweight thumbnails; original images load only after activation, with a thumbnail placeholder, keyboard dismissal and focus restoration. The demo uses separate local replacement photographs. Preview: `detail.html?t=zoom-gallery`; install: `r/zoom-gallery.json`. Run `npm run test:zoom-gallery` for loading, focus, portals and cleanup checks.

[Image Compare](docs/image-compare.md) adapts Bencho's MIT-licensed comparison slider with a curved divider, matching image mask and flick-to-edge glide. Images, labels, corner and dimensions are configurable; keyboard and reduced-motion support are included. The default example embeds a replacement Unsplash photograph. Preview: `detail.html?t=image-compare`; install: `r/image-compare.json`.

[Carousel](docs/carousel.md) adapts Bencho's MIT ring of floating photo cards, with endless swiping, inertial settling, inward pointer tilt and configurable depth, spread and motion. Includes local demo images, custom image lists, responsive sizing, keyboard navigation and reduced-motion support. Preview: `detail.html?t=carousel`; install: `r/carousel.json`. Run `npm run test:carousel` for focused interaction and lifecycle checks.

## Device mockups

[Glass Phone Mockup](docs/glass-phone-mockup.md) adapts the glass phone from [wabi.ai](https://wabi.ai/) as a single transparent mockup with a chromatic rim and a custom home screen. Width, brand and screen content are configurable. Preview: `detail.html?t=glass-phone-mockup`; install: `r/glass-phone-mockup.json`. Replacement Unsplash photos and original SVG cards are embedded for standalone installation; [source notes](components/ui/glass-phone/SOURCES.md) record their origin.

[Glass Pad Mockup](docs/glass-pad-mockup.md) offers a separate transparent tablet with the glass shell and refractive rim from Glass Phone Mockup, plus concentric inner contours and a chromatic screen edge. Preview: `detail.html?t=glass-pad-mockup`; install: `r/glass-pad-mockup.json`.

[Safari](docs/safari.md) copies the MIT-licensed [Magic UI Safari component](https://magicui.design/docs/components/safari): its SVG window, 1203:753 proportions, default and simple modes, and image/video slots. The wrapper controls its width. Preview: `detail.html?t=safari`; install: `r/safari.json`.

[iPhone](docs/iphone.md) adapts the MIT-licensed [Magic UI iPhone component](https://magicui.design/docs/components/iphone): its SVG phone frame, 433:882 proportions and image/video slots, plus an optional Dynamic Island that is shown by default. The wrapper controls its width. Preview: `detail.html?t=iphone`; install: `r/iphone.json`.

[Pad](docs/pad.md) preserves the original dark tablet bezel, inset screen and layered shadow from the local tanplate `ContainerScroll` card, without scroll animation. The screen accepts an image or custom React content, and uses `#e5e5e5` when empty. Preview: `detail.html?t=pad`; install: `r/pad.json`.

## Add another style

1. Add its component and stylesheet, such as `components/ui/texture-button.tsx` and `texture-button.css`. Keep CSS selectors and custom tokens scoped to that style.
2. Add a preview module exporting a default React component accepting `{ compact?: boolean }`. Each preview owns its variant and size options.
3. Add an entry to `components/catalog.json` with a unique `id`, `category: "Button"`, file paths, exported component name, usage, dependencies and registry files. Use the Soft Button entry as the schema example.
4. Run `npm run build` and `npm run check:components`.

The new style receives its own `?t=<id>` route, code panels and `r/<id>.json` installation entry. No HTML or shared preview controller changes are needed. `aliases` preserves earlier route names when renaming styles.

## Application templates

[BoAI Agent Template](docs/boai-agent-template.md) is the first **Template** entry. It extracts the shared visual system and desktop layout from BoAI Agent: light/dark tokens, Soft buttons, fields, cards, tabs and dividers, a navigation rail, inset workspace, sidebar and optional detail panel. The local example demonstrates conversations, schedules, a document library and shared interface settings. Layout and control parts can also be composed with your own content.

Preview: `detail.html?t=boai-agent-template`; installation entry: `r/boai-agent-template.json`. The template is a `registry:block`, with React, its own scoped stylesheet and the original offline Geist font with its OFL notice. `registryType` is optional in the catalog; ordinary components keep `registry:ui`. Run `npm run test:template` for workspace interactions and composition checks.

[Tonal Workspace Template](docs/tonal-workspace-template.md) reuses the BoAI Agent workspace layout and interactions with one VS Code Modern color palette, light/dark modes, official shadcn/ui Radix controls, Sonner notifications, and shared semantic tokens. Both templates use the same rail, toolbar, sidebar, content and optional detail panel. Tonal adds a Dashboard page for appearance controls, interactive component examples, color tokens, and theme export. Selects, menus, dialogs, tabs, switches, scroll areas, and message UI use shadcn components; scroll edges use the official `scroll-fade` utility. Tailwind CSS v4 is required. Preview: `detail.html?t=tonal-workspace-template`; install: `r/tonal-workspace-template.json`. Run `npm run test:tonal` for its interaction and theme checks.

The two build aliases `build:button` and `build:components` run the catalog build. `build:transitions` retains the upstream skill extractor separately.

Soft Button’s [source reference](docs/credits.md) was inspected on 2026-09-24. Its variant definitions and surfaces are adapted onto the Base UI Button primitive, with the original 13/14px sizing. Supply Montserrat in the host application for the original Latin typeface; system font fallbacks are included.

## Credits

The documentation framework is adapted from [Transitions.dev](https://github.com/Jakubantalik/transitions.dev). Component sources and third-party notices are documented in [Credits](docs/credits.md). The inherited transition demos, CLI and Refine sources are retained as upstream reference material; the active library is generated from `components/catalog.json`.

## CodePen additions

- [Neumorphic Button](docs/neumorphic-button.md): pinky-pig’s original three-layer button, adapted to Base UI.
- [Curly Cursor](docs/curly-cursor.md): the original spring cursor, with container/viewport scope and lifecycle cleanup.
- [Fan Pattern](docs/fan-pattern.md): the original repeating fan SVG under Background → Pattern.
- [Paper backgrounds](docs/paper-backgrounds.md): SVG Paper and Black Paper preserve the original SVG lighting; Laper Paper bundles the original image and blend settings.

## Arc Noise and mouse tails

[Arc Noise](docs/arc-noise.md) uses the unchanged 220×220 PNG from Arc, embedded for portable installation with adjustable opacity. Preview: `detail.html?t=arc-noise`; install: `r/arc-noise.json`.

[Mouse Tail GSAP and Mouse Tail](docs/mouse-tails.md) contain the white GSAP ring/trail from my-love and the fine 18px freehand trail converted from arvin’s Vue `MouseTailBackground.vue`. Mouse Tail inherits the text color, uses 10% opacity, and toggles visibility with Space. Each supports viewport or container scope, pause, reduced motion and complete cleanup. Previews: `detail.html?t=mouse-tail-gsap` and `detail.html?t=mouse-tail`. Run `npm run test:cursor` for pointer, isolation and lifecycle checks.

## Paper receipts and book

[Profile Receipt, Career Receipt and Paper Book](docs/paper-craft.md) extract the two original paper tickets and three book covers from the reference portfolio. Receipt and Book are separate categories. The book supports opening, page turns, contents navigation and keyboard controls; the preview displays one book, with three cover variants available through its API.

## Grid Hero and Capsule Button

[Grid Hero and Capsule Button](docs/grid-hero.md) retain the original green cutting mat, framed navigation and translucent capsule surfaces. The Hero accepts your own cards; its preview shows three simple mock cards, which return home with Organize. Capsule Button and Neumorphic Button show Soft-style color/surface variants together, with sm/md/lg sizes and disabled controls. Receipt examples use fictional text, contacts and locally drawn SVG illustrations.

## Sketchbook

[Sketchbook](docs/sketchbook.md) recreates the open image-and-text book from [chunxiang.ai](https://chunxiang.ai/), including the two-sided page turn, original drag/spring behavior, pointer tilt, changing light and fast opening sweep. The preview starts at the red gate illustration and pairs all eight original plates with newly written fictional everyday journal text and a `6OWEN JOURNAL` watermark. Provide your own `pages` to use the component; artwork and demo content are excluded from the registry item. Preview: `detail.html?t=sketchbook`; install: `r/sketchbook.json`. Run `npm run test:sketchbook` for interaction and lifecycle checks.

## Glossy Bubble and Glass Avatar

[Glossy Bubble and Glass Avatar](docs/glossy-chat.md) are extracted from the reference site’s network section. Bubble preserves the actual cubic tail and all nine SVG paint layers. Avatar preserves the original person/AI porthole outlines, bevels, glass and transparent AI slot. Both bundle the original Montserrat font and light/dark colors. The demos use a replacement project portrait and a locally drawn robot. Preview: `detail.html?t=glossy-bubble` and `detail.html?t=glass-avatar`; registry: `r/glossy-bubble.json` and `r/glass-avatar.json`.

Run `npm run test:glossy-chat` to check live-source outline fixtures, responsive bubble redraws, observer cleanup, image replacement and independent SVG references.

## Leaf Book

[Leaf Book](docs/leaf-book.md) extracts the supplied **Summer, collected. · Leaf** edition into a reusable React component with its original Three.js clothbound cover, curved sheets, studio lighting, drag gestures and optional paper sounds. Its preview includes the supplied ten-page collection; the registry contains the component, renderer, font and license notices. Provide your own image URLs to install it. Preview: `detail.html?t=leaf-book`; install: `r/leaf-book.json`. Run `npm run test:leaf-book` for geometry and reader lifecycle checks.

## Pixel Cat

[Pixel Cat](docs/pixel-cat.md) ports [the upstream project by 0xdhrv](components/ui/pixel-cat/SOURCES.md) into the Cursor collection, including the original pixel-cat engine, 24 embedded coats, thoughts, naps, touch input, petting, optional sounds and keep-out zones. The preview cat follows the pointer across the whole page; the standard Customize card offers live settings and JSX export. The installable React 19 component mounts directly in your app. Preview: `detail.html?t=pixel-cat`; install: `r/pixel-cat.json`. Run `npm run test:pixel-cat` for lifecycle, interaction, skin and accessibility checks.

## Eye Tracker

[Eye Tracker](docs/eye-tracker.md) adapts Bencho's MIT character with spherical eyes, scoped cursor following, blinking, shape morphing and poke-to-talk bubbles. Shape, eye style, size, follow and bounce are configurable; keyboard, reduced-motion and idle modes are supported. Preview: `detail.html?t=eye-tracker`; install: `r/eye-tracker.json`. Run `npm run test:eye-tracker` for focused interaction and lifecycle checks.

## Game Button and Porthole Avatar

[Game Button and Porthole Avatar](docs/tactile.md) extract the channel’s shallow game button and the boarding-pass porthole avatar. Their previews use the standard Customize card. Button preserves the original press, hover and color variants; Avatar retains the inset frame and glass, with local replacement portraits. Preview: `detail.html?t=game-button` and `detail.html?t=porthole-avatar`. Run `npm run test:tactile` for activation, loading and image fallback checks.

## Now Playing and Search

[Now Playing](docs/sound.md) adds Bencho's expanding playback controls; [Search](docs/seek.md) adds the spring-driven icon-to-field interaction. Both include MIT notices, scoped theme defaults, host callbacks and responsive/reduced-motion support. Previews: `detail.html?t=sound` and `detail.html?t=seek`; registry items: `r/sound.json` and `r/seek.json`. Run `npm run test:bencho-controls` for focused interaction and cleanup checks.
