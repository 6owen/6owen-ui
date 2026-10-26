# Search

Bencho's [MIT Seek component](https://github.com/cabralorenzo/bencho/tree/91d66c97d2dc2cbef0089b220439eb41705f1303/blocks/seek), adapted as an expanding search field. A search icon compresses slightly, then stretches into a text field on a spring. The closed icon leans toward nearby pointers within its own frame, or a surrounding `data-seek-scope`.

```tsx
import { Seek } from "@/components/ui/seek"

<Seek onSearch={query => runSearch(query)} />
```

- `give` controls pointer attraction and `spring` controls width settling; both default to `50`, range `0–100`.
- `corner` defaults to `32`, range `0–32` pixels.
- `width` sets the open field width, bounded to `240–400`; defaults to `270` on desktop and `240` on narrow screens. The field also fits narrower parents.
- Use `value` / `onValueChange` for controlled input, or `defaultValue` for an initial local value.
- `onSearch` receives the current query on Enter, except during IME composition. It does not perform network requests itself.
- `placeholder`, `aria-label`, `disabled`, `className` and `style` customize the field.
- `reducedMotion` and the live system preference disable pointer attraction and width animation.

Opening focuses the input. Empty fields collapse on blur; text remains visible when a nonempty field loses focus. Escape clears, collapses and restores focus to the search button. The reusable input accepts the normal on-screen keyboard on touch devices.

Use `--seek-surface`, `--seek-ink` and `--seek-muted` to theme the component. It imports its scoped CSS and needs React only. Timers, animation frames, resize observers and preference/pointer listeners are cleaned up on unmount.

Preview: `detail.html?t=seek`; registry: `r/seek.json`. The installation includes the [MIT notice and pinned source notes](../components/ui/seek/SOURCES.md).
