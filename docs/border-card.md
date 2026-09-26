# Border Card

A **Card** style adapted from [Cult UI Popover Form](https://www.cult-ui.com/docs/components/popover-form). It preserves the inset frame, white inner surface, dashed divider, cutout paths and submit-button shadow. The original MIT notice is included in the source.

Preview: `detail.html?t=border-card`. Install through `r/border-card.json` in the library's Installation page.

## Compose a card

```tsx
import {
  BorderCard, BorderCardHeader, BorderCardTitle, BorderCardDescription,
  BorderCardContent, BorderCardFooter, BorderCardButton,
} from '@/components/ui/border-card'

export function Example() {
  return (
    <BorderCard className="max-w-sm">
      <BorderCardHeader>
        <BorderCardTitle>Project details</BorderCardTitle>
        <BorderCardDescription>A place for your content.</BorderCardDescription>
      </BorderCardHeader>
      <BorderCardContent>Your content</BorderCardContent>
      <BorderCardFooter>
        <BorderCardButton className="ml-auto">Continue</BorderCardButton>
      </BorderCardFooter>
    </BorderCard>
  )
}
```

The surface has no fixed height or application logic. `className` controls layout. Each part forwards its ref and DOM props. Buttons use the Base UI Button primitive. The source imports its stylesheet; the host compiles Tailwind CSS v4 utilities.

| Part | Options |
| --- | --- |
| `BorderCard` | `topDetail?: boolean` (default `false`), `topAction?: ReactNode` |
| `BorderCardHeader` | Groups title and description |
| `BorderCardTitle` | Heading; can be the render target for an overlay Title |
| `BorderCardDescription` | Supporting text |
| `BorderCardContent` | Content with 12px padding |
| `BorderCardFooter` | `separator?: boolean`, `cutouts?: boolean` (both default `true`) |
| `BorderCardButton` | Original compact submit surface; defaults to `type="button"`; set `type="submit"` inside forms |
| `BorderCardHandle` | Small chevron with a 32px hit area; supply an accessible name and action |

`topDetail` is decorative. Providing `topAction` shows the notch and places a control in it. No close behavior or button is added implicitly. The preview's Feedback form validates locally and does not send data.

## Use as a Dialog surface

```tsx
import { Dialog } from '@base-ui/react/dialog'
import {
  BorderCard, BorderCardHandle, BorderCardHeader,
  BorderCardTitle, BorderCardDescription, BorderCardContent,
} from '@/components/ui/border-card'

export function CardDialog() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>Open dialog</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 bg-black/20" />
        <Dialog.Popup render={
          <BorderCard
            className="fixed top-1/2 left-1/2 w-[364px] max-w-[calc(100vw-32px)] -translate-x-1/2 -translate-y-1/2"
            topAction={<Dialog.Close render={<BorderCardHandle />} aria-label="Close dialog" />}
          />
        }>
          <BorderCardHeader>
            <Dialog.Title render={<BorderCardTitle />}>Feedback</Dialog.Title>
            <Dialog.Description render={<BorderCardDescription />}>
              Tell us what you think.
            </Dialog.Description>
          </BorderCardHeader>
          <BorderCardContent>Your form or other content</BorderCardContent>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
```

## Use as a Popover surface

```tsx
import { Popover } from '@base-ui/react/popover'
import {
  BorderCard, BorderCardHandle, BorderCardHeader,
  BorderCardTitle, BorderCardContent,
} from '@/components/ui/border-card'

export function CardPopover() {
  return (
    <Popover.Root>
      <Popover.Trigger>Open popover</Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner sideOffset={12}>
          <Popover.Popup render={
            <BorderCard
              className="w-[364px] max-w-[calc(100vw-32px)]"
              topAction={<Popover.Close render={<BorderCardHandle />} aria-label="Close popover" />}
            />
          }>
            <BorderCardHeader>
              <Popover.Title render={<BorderCardTitle />}>Details</Popover.Title>
            </BorderCardHeader>
            <BorderCardContent>Your content</BorderCardContent>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
```

Base UI owns opening, focus management, Escape and outside-click dismissal. The card supplies the same visual surface in each context. Theme tokens use the `--border-card-*` prefix; dark mode supports `.dark` or `[data-theme="dark"]` ancestors.
