# Game Button and Porthole Avatar

A shallow game button and an inset porthole portrait, extracted as standalone React components. See the [original references](../components/ui/tactile.SOURCES.md). Each preview uses the library's standard Customize card.

## Button

[Preview](https://6owen-ui.netlify.app/detail.html?t=game-button) · [Registry](https://6owen-ui.netlify.app/r/game-button.json)

```tsx
import { GameButton } from "@/components/ui/game-button"

<GameButton variant="primary" size="lg" onClick={refresh}>
  Refresh
</GameButton>
<GameButton variant="ink" loading={saving}>Save changes</GameButton>
```

`variant` accepts `primary` (default), `ink`, `jade` and `danger`. `size` accepts `sm` (28px), `md` (32px, default) and `lg` (36px). The original `--small` class describes the shallow three-pixel edge; both observed channel buttons use it, with 36px and 32px height overrides.

Hover raises the face 1px and sweeps a highlight across it. Pressing sinks the face 3px and compresses the shadow. `loading` adds a spinner and disables activation; `disabled` and `aria-disabled` also prevent activation. Native button props, `ref`, `type`, `className` and `style` are supported. The default type is `button`; use `type="submit"` in a form. Children may contain text and SVG icons. Reduced motion disables transitions and spinner motion.

Override `--game-button-accent` and `--game-button-foreground` through `style` to create another color.

## Avatar

[Preview](https://6owen-ui.netlify.app/detail.html?t=porthole-avatar) · [Registry](https://6owen-ui.netlify.app/r/porthole-avatar.json)

```tsx
import { PortholeAvatar } from "@/components/ui/porthole-avatar"

<PortholeAvatar src="/portrait.webp" name="Alex Rivera" />
<PortholeAvatar name="Sam Lee" size={66} />
<PortholeAvatar alt="Empty porthole" />
```

| Prop | Default | Purpose |
| --- | --- | --- |
| `src` | None | Portrait URL; the image fills the inset window |
| `name` | Empty | Accessible name and initials when no image is available |
| `alt` | Name or `Avatar` | Override the accessible description; `""` makes it decorative |
| `size` | `88` | Height in pixels, minimum 24; width is 75% of height |
| `glass` | `true` | Diagonal glass reflection and inner highlight rim |
| `loading` | `false` | Force the loading placeholder |
| `objectPosition` | `center` | Portrait crop alignment |
| `fallback` | Name initials | Custom content when the image is absent or fails |

The original size is 66 × 88px. The frame inset scales from 5px with the height. Missing names and images leave the source's empty glass window. Loading and failed images never display a broken-image icon. Image changes reset the load state; each avatar manages its own image. Standard span props, styles and refs are supported. Dark mode follows an ancestor `.dark` or `[data-theme="dark"]`.

Both components bundle Montserrat locally and have no runtime dependency beyond React. Portraits are preview-only: provide your own image URL when installing. Their special corners use CSS `corner-shape` where available, with a rounded-rectangle fallback elsewhere. [Source notes and attribution](../components/ui/tactile.SOURCES.md).
