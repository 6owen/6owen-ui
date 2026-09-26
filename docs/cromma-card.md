# Cromma Card

The third **Card** style, extracted from Cromma Composer's “为我制作” target menu. The surface retains the original off-white background, 12px radius, fine border, outer highlight and layered shadow. It also carries over the composer's dark-theme surface values.

Preview: `detail.html?t=cromma-card`. Installation entry: `r/cromma-card.json`.

## Composition

```tsx
import {
  CrommaCard,
  CrommaCardHeader,
  CrommaCardTitle,
  CrommaCardDescription,
  CrommaCardContent,
  CrommaCardFooter,
} from '@/components/ui/cromma-card'

export function NoteCard() {
  return (
    <CrommaCard className="max-w-sm">
      <CrommaCardHeader>
        <CrommaCardTitle>周末的小计划</CrommaCardTitle>
        <CrommaCardDescription>留一点时间，给喜欢的事情。</CrommaCardDescription>
      </CrommaCardHeader>
      <CrommaCardContent>去公园走走，收集今天的颜色。</CrommaCardContent>
      <CrommaCardFooter>更新于今天</CrommaCardFooter>
    </CrommaCard>
  )
}
```

The root has 4px padding, matching the original menu. Its optional Header, Content and Footer parts add 12px horizontal padding. Children are supplied by the host; the preview uses local mock content and a small flower SVG.

All parts forward DOM props and refs. Use `render={<CrommaCard className="w-80" />}` on a Base UI `Popover.Popup` or `Dialog.Popup` to reuse the surface. The overlay owns positioning, focus, dismissal and accessible titles. The card does not require assistant-ui or an assistant runtime.

The component imports its stylesheet and uses Tailwind CSS v4 utilities. Override `--cromma-card-*` tokens to customize the surface. Dark mode accepts `.dark` or `[data-theme="dark"]` ancestors. To retain inherited tokens in a portal, place the theme class on an ancestor of the portal content.

Source: this project's `cromma-composer.css`, originally adapted from [Cromma](https://cromma.ai/). The composer keeps its existing menu implementation.
