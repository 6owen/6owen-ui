# Scroll headers

Two components under **Header**, each previewed inside a small landing page with header, main and footer. Both previews scroll independently of the catalog page.

## Scroll Hide Header

Reference: [Motion — Scroll Direction: Hide Header](https://motion.dev/examples/react-scroll-hide-header). Preview: `detail.html?t=scroll-hide-header`. Registry: `r/scroll-hide-header.json`.

```tsx
import { ScrollHideHeader } from "@/components/ui/scroll-hide-header"

export function Page() {
  return <>
    <ScrollHideHeader><YourNavigation /></ScrollHideHeader>
    <main style={{ paddingTop: 64 }}><YourContent /></main>
    <footer><YourFooter /></footer>
  </>
}
```

The header hides after scrolling downward past `hideAfter` (default `150` pixels), and appears as soon as scrolling upward. It translates by its own height, fades, and uses the reference's 300ms ease-in-out transition. System reduced motion removes the transition. Keyboard focus reveals the navigation and keeps it visible while a descendant has focus.

Default `position="fixed"` tracks the page; reserve space for your header in the content. For an embedded page, use `position="sticky"` and pass the scroll container's ref. Keep the header directly inside that container so its sticky range covers the whole page:

```tsx
const containerRef = useRef<HTMLDivElement>(null)

<div ref={containerRef} style={{ height: 480, overflow: "auto" }}>
  <ScrollHideHeader containerRef={containerRef} position="sticky">
    <YourNavigation />
  </ScrollHideHeader>
  <main><YourContent /></main>
  <footer><YourFooter /></footer>
</div>
```

Supports `children`, `className`, `style`, header motion/DOM props, `hideAfter`, `position`, `containerRef` and `disabled`. The animation's `initial`, `animate` and `transition` are owned by the component. Colors use `--scroll-header-background` and `--scroll-header-foreground`. Requires React and `motion`; the scoped stylesheet is imported by the component.

## Scroll Fade Header

Reference: [shadcn — scroll-fade](https://ui.shadcn.com/docs/utils/scroll-fade). Preview: `detail.html?t=scroll-fade-header`. Registry: `r/scroll-fade-header.json`.

This is a landing-page shell: the header and optional footer stay visible while its main region scrolls. The original `scroll-fade` utility masks only the content, keeping the shell's background, border, header and footer crisp. At the top only the bottom fades; mid-scroll both edges fade; at the bottom only the top fades. Non-overflowing content stays crisp.

```tsx
import { ScrollFadeHeader } from "@/components/ui/scroll-fade-header"

export function Page() {
  return <ScrollFadeHeader
    height="100dvh"
    header={<YourNavigation />}
    footer={<YourFooter />}
  >
    <YourContent />
  </ScrollFadeHeader>
}
```

Use as the page shell: it renders semantic `header`, `main` and optional `footer` elements. Supply their inner content; avoid wrapping it in another `main` or passing another `main` as its content.

| Prop | Default | Meaning |
| --- | --- | --- |
| `header` | required | Header content, always visible |
| `children` | required | Main content, scrolls within the available space |
| `footer` | omitted | Optional footer content, always visible |
| `height` | `480` | Container height; accepts a CSS length or pixel number |
| `fade` | `true` | Enable edge masks |
| `fadeSize` | `40` | Maximum fade depth in pixels, also capped at 12% of the viewport |
| `revealDistance` | `96` | Scroll distance in pixels for fading in/out |
| `mainLabel` | `Page content` | Accessible name of the focusable main scroll area |
| Div props | — | Wrapper `className`, `style` and DOM events |

Requires React, **Tailwind CSS v4** and `shadcn`. Your global CSS must import `tailwindcss`. The component stylesheet already imports `shadcn/tailwind.css`; no extra global shadcn import is required. Keep Tailwind's source scanning enabled for these TSX files so it emits `scroll-fade` and `scroll-fade-none`.

Supporting browsers use the original CSS scroll timeline without JavaScript scroll listeners. Other browsers measure the actual overflow, update the two fade properties, and observe viewport/content resizing. That fallback removes listeners and observers on unmount and leaves non-overflowing content unmasked. It does not animate over time and does not force smooth scrolling. No fonts, images or remote assets are required.

The catalog's Shadow DOM preview registers the upstream scroll-fade properties at document scope, because CSS property registration inside a shadow stylesheet does not take effect in Chromium. Installed components in a regular document use the stylesheet's original `@property` declarations.

Validation commands: `npm run test:headers`, `npm run check:components`, `npm run build:site`. The preview's Forma name, copy and mark are local demonstration content; links scroll to sections within the same demo.

Verified locally on 2026-11-10: 5 header interaction/fallback tests, 6 preview-loading regressions, TypeScript, complete static-site generation and registry/source parity. Headless Chromium checks covered downward/upward scrolling, focus reveal, native fade at start/middle/end, stationary header/footer, no-overflow content, demo anchor navigation, category filtering, compact previews, 320px/375px layouts and reduced motion.
