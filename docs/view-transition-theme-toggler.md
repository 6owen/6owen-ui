# View Transition Theme Toggler

One theme toggle with nine transition variants. The `blueprint` variant comes from [Jhey's page-flip example](https://codepen.io/jh3y/pen/GRaWZrw); the seven clip-path reveals are adapted from [Magic UI](https://magicui.design/docs/components/animated-theme-toggler). The `diagonal` variant preserves the user-supplied light/dark polygon reveal. Both MIT notices are included in [the bundled license](../components/ui/view-transition-theme-toggler.LICENSE.md).

Preview: `detail.html?t=view-transition-theme-toggler`. Registry: `r/view-transition-theme-toggler.json`. The previous `animated-theme-toggler` and `blueprint-theme-toggler` detail URLs resolve to this single catalog entry.

```tsx
import { ViewTransitionThemeToggler } from "@/components/ui/view-transition-theme-toggler"

<ViewTransitionThemeToggler variant="blueprint" />
<ViewTransitionThemeToggler variant="circle" />
<ViewTransitionThemeToggler variant="diagonal" />
<ViewTransitionThemeToggler variant="star" duration={600} fromCenter />
```

The preview keeps the Blueprint scene, including the supplied bear, arrow and sun/moon SVGs. Its top-right button flips the page. Eight reveal buttons below the scene's text each change the same theme with their corresponding reveal; they are direct actions, not a variant selector. The entire example runs in an isolated document.

| Prop | Default | Behavior |
| --- | --- | --- |
| `variant` | `"circle"` | `blueprint`, `circle`, `square`, `triangle`, `diamond`, `rectangle`, `hexagon`, `star`, `diagonal` |
| `duration` | `1000` for blueprint, `700` for diagonal, `400` for shapes | Milliseconds; `0` switches immediately |
| `scale` | `0.5` | Blueprint's minimum scale, clamped to `0.1–1` |
| `fromCenter` | `false` | Seven shape reveals expand from the viewport center; blueprint/diagonal ignore this |
| `theme` | unset | Controlled `"light"` / `"dark"`; pair with `onThemeChange` |
| `onThemeChange` | unset | Receives the next theme |
| Native button props | — | Custom children, class, style, accessible label, disabled state and cancellable click handler |

Diagonal changes direction according to the incoming theme and uses `var(--expo-out, cubic-bezier(.16, 1, .3, 1))`. Its default duration is 700ms; the preview’s shared Duration control starts at 700ms and applies to every button.

`TransitionVariant`, `ViewTransitionTheme`, and `ViewTransitionThemeTogglerProps` are exported types. The component imports its CSS and uses inline SVG, React and React DOM. No icon or animation package is required.

The host supplies its theme colors. An opaque body fills the page snapshot during a Blueprint flip:

```css
html { color-scheme: light; }
html.dark { color-scheme: dark; }
body { margin: 0; min-height: 100vh; background: Canvas; color: CanvasText; }
```

All variants share one theme contract: they observe the document's `.dark` class and set both `.dark` and `data-theme` on toggle. Uncontrolled usage stores `localStorage.theme` when available. Apply saved/system preferences in the host before rendering.

With a theme provider such as `next-themes`, use class mode and pass its resolved theme and setter:

```tsx
const { resolvedTheme, setTheme } = useTheme()
<ViewTransitionThemeToggler
  variant="blueprint"
  theme={resolvedTheme === "dark" ? "dark" : "light"}
  onThemeChange={setTheme}
/>
```

Controlled mode leaves persistence to the provider. The component synchronously updates the document class before capturing the new snapshot.

The transition stylesheet must be loaded in the button's document; styles confined to Shadow DOM cannot style document-level transition pseudo-elements. Blueprint temporarily captures the body and reveals the blue grid behind it. Other named transitions or inline root/body `view-transition-name` declarations should be reconciled by the host.

Reduced motion, unsupported APIs and zero duration switch immediately. Repeated clicks across all instances are ignored during an active transition. Unmount cancels only that instance's transition and removes its temporary styles.

Validation: TypeScript and static-site generation. Browser/E2E acceptance is left to the user as requested.
