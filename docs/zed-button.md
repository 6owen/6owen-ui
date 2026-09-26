# Zed Button

Button surfaces extracted from [Zed’s homepage](https://zed.dev/) on 2026-09-26, adapted to the Base UI Button primitive and Tailwind CSS v4.

The additional `ink`, `info`, `warning` and `danger` variants use the existing Cromma palette with Zed's 4px corners, typography and inset bottom shadow. These are local extensions to the original three Zed styles. All seven variants are displayed together in the preview.

```sh
npx shadcn@latest add http://127.0.0.1:4173/r/zed-button.json
```

```tsx
import { ZedButton } from "@/components/ui/zed-button"

<ZedButton variant="primary" shortcut="D">Download now</ZedButton>
<ZedButton variant="ink">Ink</ZedButton>
<ZedButton variant="info">Info</ZedButton>
<ZedButton variant="warning">Warning</ZedButton>
<ZedButton variant="danger">Danger</ZedButton>
<ZedButton variant="secondary">Clone source</ZedButton>
<ZedButton variant="ghost" size="sm">Sign up</ZedButton>
```

| Prop | Values | Default |
| --- | --- | --- |
| `variant` | `primary`, `ink`, `info`, `warning`, `danger`, `secondary`, `ghost` | `primary` |
| `size` | `sm` (32px), `default` (36px) | `default` |
| `icon` | React node | — |
| `iconPosition` | `start`, `end` | `start` |
| `shortcut` | Visual key hint | — |

Other Base UI Button props and refs are forwarded. Icon-only buttons require an accessible label.

The homepage’s 4px corners, 14px type, tight tracking, 2px inset shadows, hover colors, focus outline and desktop press movement are preserved. Dark mode follows `.dark` or `[data-theme="dark"]`. Key hints are hidden below 640px, matching the original. Reduced-motion users receive no press movement.

`shortcut` only displays a hint; bind keyboard actions in the host application. The preview buttons demonstrate clicks locally and do not download software or navigate away.

The bundled font is **iA Writer Quattro S Regular**, from [iA Fonts](https://github.com/iaolo/iA-Fonts), under SIL Open Font License 1.1. The full license accompanies the embedded font in `zed-button-font.css`. Override `--zed-button-font` to use another installed font. No remote font requests are required.

Source evidence: homepage button markup; `/_next/static/chunks/2v24yu7bw3-jq.css` for colors, radii, shadows and focus styles; `/_next/static/chunks/42mgy2f05oake.css` for font declarations. The component groups the observed homepage treatments under local variant names.
