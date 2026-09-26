# Texture Card

Adapted from [Cult UI Texture Card](https://www.cult-ui.com/docs/components/texture-card). The upstream demo uses `TextureCardStyled`: five 1px borders with radii of 24, 23, 22, 21 and 20px, plus a neutral gradient and a two-tone separator. These values and the nested border structure are preserved here. The preview contains ordinary mock notes; it has no form, authentication UI or submit action.

Preview: `detail.html?t=texture-card`. Installation entry: `r/texture-card.json`.

## Composition

```tsx
import {
  TextureCard,
  TextureCardHeader,
  TextureCardTitle,
  TextureCardDescription,
  TextureCardContent,
  TextureCardFooter,
  TextureSeparator,
} from '@/components/ui/texture-card'

export function NotesCard() {
  return (
    <TextureCard className="max-w-sm">
      <TextureCardHeader>
        <TextureCardTitle>灵感收集册</TextureCardTitle>
        <TextureCardDescription>收集日常里，一闪而过的好点子。</TextureCardDescription>
      </TextureCardHeader>
      <TextureSeparator />
      <TextureCardContent>给想象力留一点空间。</TextureCardContent>
      <TextureSeparator />
      <TextureCardFooter>12 个灵感</TextureCardFooter>
    </TextureCard>
  )
}
```

`TextureCard` renders the upstream demo's styled surface; `TextureCardStyled` is an alias for compatibility with its example name. A default export is also available. Header, Title, Description, Content and Footer accept refs, DOM props and layout classes. Header defaults to a vertical stack; align it using layout classes as needed. `TextureSeparator` uses the Base UI Separator primitive and supports horizontal and vertical orientation.

The component imports its stylesheet and uses Tailwind CSS v4 utilities. Colors are scoped to `--texture-card-*` tokens; `--texture-card-radius` defaults to 24px and controls all five concentric corners. Dark mode accepts `.dark` or `[data-theme="dark"]` ancestors. Dark body text is adjusted for readability. The surface has no external assets, noise image or animation dependency. The preview's bottom panel uses the original demo's muted footer color.

The root forwards props and its ref, so it can be passed to Base UI `Dialog.Popup` or `Popover.Popup` through `render`. The overlay owns positioning, focus, accessible titles and dismissal.

Source: [Cult UI texture-card.tsx](https://github.com/nolly-studio/cult-ui/blob/main/apps/www/registry/default/ui/texture-card.tsx). The upstream MIT notice is preserved in the component source.
