# Neumorphic Button

Adapted from [pinky-pig’s CodePen](https://codepen.io/pinky-pig/pen/ZEqQLpd). Preserves the nested outer case, raised edge and gradient face, with semantic colors and ordinary button dimensions.

```tsx
import { NeumorphicButton } from "@/components/ui/neumorphic-button"

<NeumorphicButton variant="primary" size="md" onClick={save}>Save</NeumorphicButton>
<NeumorphicButton variant="danger" size="sm" disabled>Delete</NeumorphicButton>
<NeumorphicButton variant="secondary" size="lg">Cancel</NeumorphicButton>
<NeumorphicButton variant="ink" size="icon" aria-label="Continue"><ArrowRight /></NeumorphicButton>
```

| Prop | Options |
| --- | --- |
| `variant` | `primary`, `ink`, `info`, `warning`, `danger`, `secondary`, `ghost`, `outline`, `selected`, `icon`, `dashed` |
| `size` | `sm` — 28px; `md` — 32px; `lg` — 40px; `icon-sm`, `icon`, `icon-lg` — square equivalents |

Default: `primary` / `md`. The preview displays all variants together, with the same size selector and disabled control as Cromma Button. The bottom row compares all three sizes. Colors and standard sizes are additions to the original design; secondary retains its neutral gray/white surfaces. Ghost, outline, dashed and icon use lighter treatments.

The Base UI primitive provides disabled state, keyboard behavior, ref forwarding and `render` composition. Icon-only controls need an accessible label. Scoped CSS supports light/dark themes and reduced-motion preferences. CVA and `neumorphicButtonVariants` are exported; the three inner surfaces must be present to preserve the full raised appearance.

For the original 200px CodePen geometry, use `<NeumorphicButton variant="secondary" size="original">Button</NeumorphicButton>`. The previous 104px `sm` was replaced by the standard 28px size. `size="default"` aliases md; `variant="default"` aliases secondary.

Preview: `detail.html?t=neumorphic-button`. Registry: `r/neumorphic-button.json`. Source MIT notice is retained in `components/ui/pinky-pig-button.LICENSE.txt`.
