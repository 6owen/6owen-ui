# Credits

6owen-ui is curated and maintained by [6owen](https://github.com/6owen).

## Documentation framework

The site layout and original documentation interactions are adapted from [Transitions.dev](https://github.com/Jakubantalik/transitions.dev), created by Jakub Antalik. The [upstream archive](../legacy/) keeps the transition data, generators, notices and a link to the complete historical snapshot. The original skills, CLI and Refine packages retain their own directories.

## Components

- **Paper Texture and Sunlight Shadows** use the original Evergarden paper-mask and tree-shadow PNGs served from its public assets, embedded byte for byte. [Evergarden reference](https://evergarden.day/) · [Component documentation](evergarden-backgrounds.md)

- **Frosted Folder Lookbook** uses the supplied React implementation and four original lookbook prints from Kedhar Components. [Component and photo sources](frosted-folder-lookbook.md#sources)

- **View Transition Theme Toggler:** includes the user-supplied diagonal reveal and combines [Magic UI’s shape reveals](https://magicui.design/docs/components/animated-theme-toggler) and [Jhey’s Blueprint flip](https://codepen.io/jh3y/pen/GRaWZrw), retaining supplied SVGs and [both MIT notices](../components/ui/view-transition-theme-toggler.LICENSE.md).
- **Coverflow CD Shelf:** adapts [Jhey’s Infinite Cover Flow](https://codepen.io/jh3y/pen/WNRvqJP), preserving the GSAP pose curves and reflections. [MIT notice](../components/ui/coverflow-cd-shelf.LICENSE.md); demo artwork reuses the library’s local CD collection.


- **Glass Phone Mockup:** the single glass phone shape and layout are visually adapted from the `dcard` mockup on [wabi.ai](https://wabi.ai/). The frame is implemented locally in CSS and React. The default screen uses replacement Unsplash photography, a project portrait and original SVG cards. See [source notes](../components/ui/glass-phone/SOURCES.md) and [usage](glass-phone-mockup.md).

- **Safari:** the component is copied from [Magic UI's Safari source](https://github.com/magicuidesign/magicui/blob/efe76fc5755eca1142dd4f74c1d6f0ace2887e3c/apps/www/registry/magicui/safari.tsx), revision `efe76fc`, under MIT. Its [license](../components/ui/safari/LICENSE.md) ships with the registry item. See [usage](safari.md).

- **iPhone:** the component is adapted from [Magic UI's iPhone source](https://github.com/magicuidesign/magicui/blob/efe76fc5755eca1142dd4f74c1d6f0ace2887e3c/apps/www/registry/magicui/iphone.tsx), revision `efe76fc`, under MIT. This version adds an optional Dynamic Island toggle. Its [license](../components/ui/iphone/LICENSE.md) ships with the registry item. See [usage](iphone.md).

- **Metal Badge:** adapted from the user's local `china-university` SchoolMedalPreview, model builder and viewport helper. Preserves its metallic relief, dimensions, camera and neutral light settings, with conversion and lifecycle corrections described in the [review](metal-badge-review.md). Three.js MIT notice is bundled; demo seals are locally authored synthetic vectors. See [source map](../components/ui/metal-badge/SOURCES.md).

- **Sticker Forge:** the eight engine modules are copied unchanged from the user's local `china-university/apps/web/src/lib/sticker-forge`, which vendors [CatsJuice/sticker-forge](https://github.com/CatsJuice/sticker-forge/tree/068caa49), revision `068caa49`, under MIT. Original headers and license are bundled. The React adapter and SVG badge are authored locally; the image preview reuses the existing local robot artwork. See [source notes](../components/ui/sticker-forge/SOURCES.md) and [usage](sticker-forge.md).

- **Game Button and Porthole Avatar:** extracted from [the reference site's channel](https://vibeloft.ai/channel) and [boarding pass](https://vibeloft.ai/boarding-pass). Preserve the game-button surface and porthole frame/glass. Montserrat is reused from the project’s existing OFL font; preview portraits are local project images. See [source notes](../components/ui/tactile.SOURCES.md) and [usage](tactile.md).

- **Leaf Book:** extracted from the user-provided `Summer, collected.html` Leaf edition. Preserves its Three.js sheet geometry, cloth cover, lighting and paper audio in a scoped React component. The local preview uses the original embedded edition assets. Three.js and Manrope license notices accompany the component. See [source notes](../components/ui/leaf-book.SOURCES.md) and [usage](leaf-book.md).

- **Glossy Bubble and Glass Avatar:** extracted from [the reference site’s network section](https://cromma.ai/#network). Preserve its original nine-layer bubble SVG renderer and the person/AI porthole geometry, glass and transparent slot from `network-memory-faces`. Demo avatars use an existing project portrait and a locally authored robot; the registry includes the components and original Montserrat font with its SIL OFL notice. See [source notes](../components/ui/glossy-chat.SOURCES.md) and [usage](glossy-chat.md).

- **Sketchbook:** page-turn geometry, spring constants, lighting and opening sweep reference [Zhao Chunxiang’s homepage](https://chunxiang.ai/). The standalone React implementation uses scoped styles and local interaction handling. Eight original JPG plates are retained only in the local demo for visual comparison and remain the original author’s property. The journal text and keepsake notes are newly authored fictional demo content. Artwork and demo content are excluded from the installable component. See [source notes](../components/ui/sketchbook.SOURCES.md) and [documentation](sketchbook.md).

- **BoAI Agent Template:** extracted from the user's local `boai-agent` renderer. Preserves the runtime `shared/appearance` colors, canonical `styles/colors.css` Soft tokens, `components/ui/skin.css` surfaces and `styles/legacy.css` application layout. The standalone template uses local sample data and icons. Original Geist variable font bytes are embedded unchanged with the SIL OFL notice in `components/ui/boai-agent-template-font.LICENSE.txt`. See [the extraction source map and API](boai-agent-template.md).

- **Fluted Glass:** converted from [anegelya's FlutedGlass.vue](https://github.com/anegelya/fluted-glass/blob/a4133410d42d3193c9aa4266bd0c61908835f624/src/components/FlutedGlass.vue). The React port keeps all four original mask types, layered backdrop blur, colors and 6px texture period. The upstream MIT license is bundled in `components/ui/fluted-glass.LICENSE.md`. Preview artwork is authored locally.

- **Noise and Boai Hero:** ported from the user's BoAI landing-page source. Noise and the Hero's supporting ColorBends shader originate from [React Bits Noise](https://reactbits.dev/animations/noise) and [ColorBends](https://reactbits.dev/backgrounds/color-bends). Their [official license at commit ecdd797](https://raw.githubusercontent.com/DavidHDev/react-bits/ecdd797468fc87f7b463157627d1174b0c36fdf5/LICENSE.md) was independently verified and is included in `components/ui/react-bits.LICENSE.md`; it includes a restriction on redistributing components themselves. The Hero preserves the local project's original logo, copy and layout, including the header adapted from its layout/header.tsx. Bundled Instrument Serif and Inter font notices are in `components/ui/boai-hero-fonts.LICENSE.md`.

- **Select:** shared dropdown composition adapted from the [shadcn Base UI Select](https://ui.shadcn.com/docs/components/base/select), using the existing Base UI dependency and scoped styles for isolated previews.
- **Zed Noise:** the exact [Zed noise image](https://zed.dev/_next/static/media/noise.39crxspbwi88m.webp) supplied by the user, downloaded unchanged and embedded for portable installation. Source URL and checksum are recorded in [the component documentation](zed-noise.md).
- **Soft Button and Composer:** visual reference from [the reference site](https://cromma.ai/). The button uses Base UI; the composer uses assistant-ui primitives.
- **Soft Card:** extracted from this project’s Chat Composer target menu, retaining its original surface tokens and layered shadow. The preview’s mock notes and flower SVG are authored locally.
- **Texture Card:** adapted from [Cult UI Texture Card](https://www.cult-ui.com/docs/components/texture-card), preserving the original demo’s five border layers, gradient and separator treatment. The upstream MIT notice remains in the source. The preview uses locally authored mock content without the original form.
- **Texture Button:** adapted from [Cult UI](https://www.cult-ui.com/docs/components/texture-button). Its original MIT notice remains in the component source.
- **Texture Overlay:** CSS gradient texture patterns adapted from [Cult UI Texture Overlay](https://www.cult-ui.com/docs/components/texture-overlay), with the upstream MIT notice preserved.
- **Background Image Texture:** adapted from [Cult UI BackgroundImageTexture](https://www.cult-ui.com/docs/components/bg-image-texture). The five original texture images are bundled with the component; source and asset attribution are recorded in [the component documentation](bg-image-texture.md).
- **Border Card:** surface, cutout SVG paths and button shadow adapted from [Cult UI Popover Form](https://www.cult-ui.com/docs/components/popover-form). The visual surface is extracted from its original animation into composable card parts. The Cult UI MIT notice remains in the component source.
- **Customize Card:** extracted from this project's Silk configuration panel. Its visual reference is the Customize panel on [React Bits Tech Text](https://www.reactbits.dev/text-animations/tech-text), with the user's compact header and `rounded-xl` adjustments. The card surface and configuration controls are implemented locally.
- **Zed Button:** visual reference from [Zed](https://zed.dev/). The bundled iA Writer Quattro font retains its SIL Open Font License.
- **Bookshelf and CD Shelf:** ported from the user's Postly components, originally adapted from Cali Castle's shelves. The upstream MIT license and artwork exceptions remain in `components/ui/shelves/CALI_LICENSE.md`. Cover provenance is recorded alongside the demo assets.
- **Silk:** copied from the user's work-agent `custom-ui/silk.tsx`, based on [React Bits Silk](https://reactbits.dev/backgrounds/silk) by David Haz. The user's shadow/highlight color mapping is preserved. The upstream MIT + Commons Clause text is included in `components/ui/silk.LICENSE.md`; it restricts redistribution of the components themselves.

Source links, dependencies and installation files are listed per component in `components/catalog.json`. Original references identify the source of a design; they do not imply endorsement.

- **Distortion Footer:** extracted from the user's china-university `apps/web/src/pages/_app/-components/layout/footer/distortion-text-panel.tsx` and sibling footer layout. The source remains unchanged; snapshots, hashes, original parameters and font behavior are recorded in [source notes](../components/ui/distortion-footer/SOURCES.md). Outfit and Work Sans come from the source project's Fontsource packages and include their SIL OFL notices. The three-way appearance switch is implemented locally to match the supplied screenshot.

- **Brickyard Footer:** adapted from [the live demo](https://brickyard-footer.vercel.app/) and its public [main.js](https://brickyard-footer.vercel.app/main.js) / [style.css](https://brickyard-footer.vercel.app/style.css). Procedural geometry, physics, palette, dice and simulated crew behavior are retained. Source snapshots and hashes are recorded in [source notes](../components/ui/brickyard-footer/SOURCES.md). No upstream demo license was supplied. Three.js / cannon-es retain their package MIT licenses; the reused offline Geist font includes its SIL OFL notice.

## Additional CodePen references

- [Neumorphic Button / 拟物风样式](https://codepen.io/pinky-pig/pen/ZEqQLpd), pinky-pig. Original three-layer CSS exported from CodePen. MIT notice: `components/ui/pinky-pig-button.LICENSE.txt`.
- [Curly Cursor](https://codepen.io/pinky-pig/pen/QWoqWXg), pinky-pig’s fork of [Ksenia Kondrashova](https://codepen.io/ksenia-k/pen/rNoBgbV). Source exported from the requested Pen. MIT notice: `components/ui/curly-cursor.LICENSE.txt`.
- [Fan Pattern / 扇子 SVG 背景](https://codepen.io/editor/pinky-pig/pen/019cfed3-d460-7019-8837-34a2b3bd6316), pinky-pig. Original embedded SVG path, tile dimensions and purple surface retained.
- [SVG Paper texture](https://codepen.io/pinky-pig/pen/bGvydEm) and [Rough Paper Texture Black](https://codepen.io/pinky-pig/pen/vYRMdgR), pinky-pig. Original SVG noise and diffuse-lighting parameters retained. The white-paper Pen also references [Codrops’ SVG texture tutorial](https://tympanus.net/codrops/2019/02/19/svg-filter-effects-creating-texture-with-feturbulence/).
- [Laper Paper](https://laper.ai/): original [paper texture image](https://imagedelivery.net/1W11ZO-eGbuX7N6NEDrE4Q/textures/paper_background/public) and overlay styles from the public homepage. Original JPG is retained in `assets/textures/laper-paper.jpg`; Laper’s artwork is attributed separately from the MIT-licensed CodePen examples.

## Arc and local cursor additions

- **Arc Noise:** the original [noise-light.png](https://arc.net/noise-light.png) is bundled unchanged. Dimensions, checksum and embedding details are recorded in [Arc Noise](arc-noise.md).
- **Border Bottom SVG Card:** the original [Arc farewell hero-edge.svg](https://arc.net/farewell/assets/hero-edge.svg) is saved unchanged and embedded in CSS, using the user-supplied repeat and positioning. The React wrapper and preview are local adaptations. See [component documentation](svg-border-bottom-card.md) and [source notes](../components/ui/svg-border-bottom-card/SOURCES.md).
- **Mouse Tail GSAP:** ported from the user’s `my-love/src/components/ui/MouseTailGSAP.tsx`, preserving the white ring and original GSAP follower chain.
- **Mouse Tail:** converted from the user’s `arvin/src/components/normal/MouseTailBackground.vue` to React. Retains perfect-freehand, the 18px tapered stroke, currentColor at 10% opacity and Space visibility toggle. The source project’s MIT notice is preserved in `components/ui/mouse-tail.LICENSE.txt`.

## Paper receipts and books

**Profile Receipt, Career Receipt and Paper Book** are extracted from the original reference portfolio, including its original CSS measurements, perforations, paper texture and three cover/inside-cover image pairs. Book page geometry comes from the public React bundle, with opening and closing motion refined for this library. Original book artwork bytes are embedded unchanged. Receipt previews use fictional data and locally drawn illustrations; the book preview displays one cover and a short set of demonstration pages. Source bundles and license scope are recorded in `components/ui/paper-craft/SOURCES.md`; upstream-relative asset paths and hashes are in `asset-manifest.json`. DM Sans and Fira Code retain their SIL OFL notices.

## Pixel Cat

- **Pixel Cat:** ported from [upstream project by 0xdhrv](https://github.com/0xdhrv/oneko), revision `2e25e51205a130f3de0817be13d83c3f4b68a824`. The original React shell, animation engine, 24 bundled sprite sheets and optional sound recordings are retained. Upstream MIT code license and separate artwork credits ship with the component. See [source notes](../components/ui/pixel-cat/SOURCES.md) and [skin credits](../components/ui/pixel-cat/SKINS.md).

## Scroll headers

- **Scroll Hide Header:** behavior adapted from Motion’s [Scroll Direction: Hide Header](https://motion.dev/examples/react-scroll-hide-header), inspected 2026-11-10. Preserves the 150px threshold, upward reveal, opacity/translation and 300ms ease-in-out. The Forma landing-page demo, content and mark are authored locally.
- **Scroll Fade Header:** composes the [original shadcn scroll-fade utility](https://ui.shadcn.com/docs/utils/scroll-fade) from the MIT-licensed `shadcn` dependency; the utility is imported from `shadcn/tailwind.css`, not vendored. The header/main/footer shell and measured fallback are authored locally. The [upstream documentation source](https://github.com/shadcn-ui/ui/blob/main/apps/v4/content/docs/utils/scroll-fade.mdx) was inspected 2026-11-10.

## Hero Film Track and Draw Footer

The Hero film strip references `.laper-hero-film-track`. Its twelve composition stills come from Laper’s camera presets and are bundled in display-sized copies. The Footer references the final `.landing-draw-scope.laper-monologue-desk-floor` and uses the library’s existing OFL-licensed Montserrat font. [Laper](https://laper.ai/) · [Component notes](hero-film-track-and-draw-footer.md)

The Studio Landing Template adapts the homepage layout into a fictional production workspace. The six harbor stills were generated for the mock film *The Last Ferry*. The template supplies these stills to Hero Film Track and the cinema preview. The manuscript uses the locally bundled Laper Paper texture. [Design reference](https://laper.ai/) · [Template notes](studio-landing-template.md)

## 李志的 CD 机

[李志的 CD 机](https://zhuang.bi/?astra) supplies the original B&B 1701 front-end build, player graphics, album artwork, catalog, sound effects and icons. The site credits [ventuss/nanjing-lizhi](https://huggingface.co/datasets/ventuss/nanjing-lizhi) for music. The [template](lizhi-cd-template.md) does not bundle song recordings or grant redistribution rights.
