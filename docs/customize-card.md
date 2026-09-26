# Customize Card

The second **Card** style, extracted from the Silk configuration panel. It has a muted header and a white inset content surface, with dark-theme support.

- Header title: `text-sm` (14px), 20px line height, semibold.
- Header padding: 8px vertically and 12px horizontally, for a 36px single-line header, plus `mb-1` (4px) below it.
- Both card surfaces: `rounded-xl` (12px with the default Tailwind theme).
- Inset content padding: 12px.
- The Silk demo's control cells and color chips also use the `md` radius; slider fills use a 1px inset radius.

Preview: `detail.html?t=customize-card`. Installation entry: `r/customize-card.json`.

## Composition

```tsx
import {
  CustomizeCard,
  CustomizeCardHeader,
  CustomizeCardTitle,
  CustomizeCardContent,
} from '@/components/ui/customize-card'

export function SettingsCard() {
  return (
    <CustomizeCard>
      <CustomizeCardHeader>
        <CustomizeCardTitle>Customize</CustomizeCardTitle>
      </CustomizeCardHeader>
      <CustomizeCardContent>
        Your controls or other content
      </CustomizeCardContent>
    </CustomizeCard>
  )
}
```

Optional `CustomizeCardDescription` belongs inside the header; `CustomizeCardFooter` can contain actions below the inset content. All parts accept DOM props, refs and layout classes. The root can be composed with Base UI Popup through its `render` prop, just like Border Card; the overlay owns positioning and focus behavior.

The component imports its stylesheet and uses Tailwind CSS v4 utilities. Color tokens use the `--customize-card-*` prefix. Dark mode accepts `.dark` or `[data-theme="dark"]` ancestors.

The card's children are supplied by the host. The Card preview uses a mock memory collection with a locally drawn bunny-and-plant SVG, title, description and metadata. The Silk page retains its configuration controls inside the same card surface. The reusable card and installation entry are independent of Silk and WebGL.
