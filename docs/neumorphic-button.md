# Neumorphic Button

Source: [pinky-pig’s 拟物风样式](https://codepen.io/pinky-pig/pen/ZEqQLpd). The original CSS was exported from CodePen; its MIT license is included.

```tsx
import { NeumorphicButton } from "@/components/ui/neumorphic-button"

<NeumorphicButton onClick={save}>Button</NeumorphicButton>
<NeumorphicButton size="sm" disabled>Disabled</NeumorphicButton>
```

Default dimensions preserve the original: 200×200px outer surface (30px corner), 175×172px middle surface (25px), 158×158px inner surface (20px), and original gradients/shadows. `sm` scales the surfaces to a 104px outer button. The neutral reference is one visual treatment, so no additional color variants are invented. The library adds Base UI semantics, keyboard focus, disabled and pressed states. Ref and `render` props are supported. Use an accessible label for icon-only content.

Preview: `/detail.html?t=neumorphic-button`. Registry: `/r/neumorphic-button.json`.
