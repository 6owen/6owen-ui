# Grid Hero and Capsule Button

Adapted from the original reference portfolio. Preview `detail.html?t=grid-hero` and `detail.html?t=capsule-button`.

## Hero

The original green cutting mat uses a 20px grid, corner registration dots and a framed 56px header. Header controls retain their original translucent capsule surface. The desktop supports horizontal scrolling; the header arrows pan it, and Organize resets dragged items and scroll position.

The background DOM and CSS are ported directly from the reference: `#3a5f4a` stock, `#568368` one-pixel lines, `background-position: 0 0`, dimensions rounded down to complete 20px cells, and right/bottom borders. Four 8px dots join the frame to outward 48px rules; the bottom rules also extend downward. The 24px top gutter and 56px header retain the original frame geometry. Content occupies a separate layer starting at 80px, so scrolling and dragging do not move or clip the background frame.

```tsx
import { GridHero, GridHeroItem } from "@/components/ui/grid-hero"

<GridHero height={680} header={{
  brandName: "Your studio",
  brandHref: "/",
  blogHref: "/journal",
  productsHref: "/projects",
}}>
  <GridHeroItem label="Studio card" width={280} height={400}>
    <YourCard />
  </GridHeroItem>
</GridHero>
```

The shell accepts section props, `height`, `desktopLabel`, `onOrganize` and `children`. Its content is supplied by the host. The preview contains only three lightweight mock cards: a project overview, a short note and a next-steps list. It has no Receipt or Book imports.

`header` accepts brand/link properties, `linkTarget`, controlled `locale` (`en` / `zh`), `defaultLocale`, and `onLocaleChange`. Locale changes header labels; the host can use `onLocaleChange` to translate its content. `GridHeroHeader` is also exported from `grid-hero-header.tsx` for independent composition, with `onPanLeft`, `onPanRight` and `onOrganize` callbacks. Narrow headers hide pan arrows, product text and finally Organize, matching the source layout. Native scrolling remains available.

`GridHeroItem` accepts `label`, natural `width`/`height`, optional `scale`, `offsetY`, `draggable` and `className`. Mouse/pen drag moves a card; interactive descendants retain normal behavior. Touch is reserved for native scrolling. Focus an item and use arrow keys (Shift for larger steps), Home or Escape to return it. Organize resets all items with a short animation, or immediately when reduced motion is requested. Set `draggable={false}` for fixed content.

## Button

```tsx
import { CapsuleButton, capsuleButtonVariants } from "@/components/ui/capsule-button"

<CapsuleButton variant="primary" size="md">Confirm</CapsuleButton>
<CapsuleButton variant="warning" size="lg">Explore</CapsuleButton>
<CapsuleButton size="icon" aria-label="Next"><ArrowRight /></CapsuleButton>
<a className={capsuleButtonVariants({ variant: "glass" })} href="/journal">Blog</a>
```

| Prop | Options |
| --- | --- |
| `variant` | `primary`, `ink`, `info`, `warning`, `danger`, `secondary`, `ghost`, `outline`, `selected`, `icon`, `dashed`, `glass` |
| `size` | `sm` — 28px; `md` — 32px; `lg` — 40px; `icon-sm`, `icon`, `icon-lg` — corresponding square sizes |

All variants appear together, like the Soft Button preview. The size selector changes every variant; a separate row compares sm/md/lg. Default props are `variant="primary" size="md"`. Colored surfaces retain the original capsule, 4px blur and inset highlights. `glass` is the original white-at-10% header surface, shown on a green swatch. Semantic color variants are library additions. The Hero header explicitly uses `glass`, so its appearance stays consistent. For existing callers, `variant="default"` aliases glass, `variant="dark"` aliases ink, and `size="default"` aliases md. The component forwards its ref and Base UI button props, including `disabled` and `render`. Use `capsuleButtonVariants` on real anchors for links. Icon-only controls require an accessible label.

## Installation

Registry entries: `r/grid-hero.json`, `r/capsule-button.json`. Hero includes its header/button helpers, shared fonts and source notes. It requires Motion, Base UI and class utilities. Button requires Base UI, CVA and class utilities. No external image requests are required by either reusable component.

See [source notes](../components/ui/paper-craft/SOURCES.md) and font notices for provenance. `npm run test:paper-craft` checks menu selection, controlled locale, disabled buttons, keyboard movement and Organize/pan behavior, alongside the Book checks.
