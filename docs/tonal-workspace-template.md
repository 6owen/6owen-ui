# Tonal Workspace Template

The BoAI Agent workspace with one VS Code Modern color palette. Dark mode uses the familiar dark gray workspace and blue actions; light mode uses white content and gray chrome. Workspace colors reference VS Code's official Dark Modern and Light Modern themes. Supplemental 12-step scales and status colors come from Radix Colors.

Preview: `detail.html?t=tonal-workspace-template`. Install: `r/tonal-workspace-template.json`. Requires React and Tailwind CSS v4. The registry installs official shadcn/ui Radix source, Radix primitives, Lucide icons, Sonner, `@shadcn/react` message scrolling, Radix Colors, and the shadcn/Tailwind utility packages.

## Use the workspace

```tsx
import { TonalWorkspaceTemplate } from '@/components/ui/tonal-workspace-template'

<TonalWorkspaceTemplate initialPage="dashboard" defaultTheme="dark" />
```

Dashboard is available through the workspace navigation rail. Set `initialPage="dashboard"` to open it first; the component otherwise follows BoAI's conversation start page. Dashboard forms keep their edits while switching sections or visiting another workspace page.

The template shares `BoaiAgentShell` geometry and layout parts, with a shadcn application implementing conversation navigation/search, drafts, local message sending, sidebar and detail toggles, schedules, library, and settings. It accepts `brandName`, `conversations`, `initialConversationId`, `initialPage`, `initialDetailsOpen`, `onMessageSend`, and `onPageChange`. Local example state resets on reload.

Only `vscode` is available as a palette. There is no palette selector. Settings and the preview retain a display-mode control: `dark`, `light`, or `auto`. The preview mounts the complete workspace directly and starts on Dashboard in dark mode. Dashboard has three sidebar sections: Overview, Components, and Color Tokens. Appearance controls, interactive control examples, semantic tokens, raw color scales, and theme export live inside that page. Copy theme exports both modes, with a selectable CSS dialog as a clipboard fallback. There is no external preview toolbar.

Use `defaultTheme` for internal state, or control appearance with `theme` and `onThemeChange`:

```tsx
const [theme, setTheme] = useState<TonalAppearance>('dark')

<TonalWorkspaceTemplate theme={theme} onThemeChange={setTheme} />
```

`auto` follows the nearest explicit light/dark ancestor across shadow boundaries, then the OS. Explicit modes override inherited appearance. No document classes or global variables are changed. Mode changes preserve mounted application state.

## Compose your application

```tsx
import {
  TonalWorkspaceShell, TonalWorkspaceSidebar, TonalWorkspaceContent,
  TonalWorkspaceDetail, TonalButton, TonalInput,
} from '@/components/ui/tonal-workspace-template'

<TonalWorkspaceShell
  theme="dark"
  rail={<TonalButton variant="ghost" aria-label="Conversations">Chat</TonalButton>}
  toolbar={<span>Workspace</span>}
  sidebar={<TonalWorkspaceSidebar>Your conversations</TonalWorkspaceSidebar>}
  detail={<TonalWorkspaceDetail>Your selected conversation</TonalWorkspaceDetail>}
  detailToolbar={<span>Details</span>}
  sidebarWidth={232}
  detailWidth={300}
  responsive
>
  <TonalWorkspaceContent>
    <label>Workspace name <TonalInput /></label>
    <TonalButton>Save changes</TonalButton>
  </TonalWorkspaceContent>
</TonalWorkspaceShell>
```

`TonalTheme` supplies tokens without layout. The shell wraps `BoaiAgentShell`, and sidebar/content/detail re-export its layout parts. Geometry remains shared: 44px toolbar, 52px rail, inset frame, 640px default height, and 312px / 360px default panel widths. The preview matches BoAI at 560px high with 232px / 300px panels. Responsive behavior also follows BoAI.

## shadcn components

Dashboard and the workspace use the official shadcn Radix components: Button, Card, Input, Textarea, Select, Switch, Checkbox, Badge, Tabs, Dialog, Dropdown Menu, ScrollArea, Separator, Field, InputGroup, Avatar, Empty, Message, Bubble, Attachment, and MessageScroller. Icon actions use Tooltip. The sources and MIT notice are bundled in `components/ui/shadcn/`.

`ScrollArea` and message viewports use the official `scroll-fade` utilities from `shadcn/tailwind.css`. Saved actions, copies, menu actions, and notification examples use Sonner, with an isolated Toaster per workspace. Dialogs and menus retain Radix keyboard handling, focus trapping, Escape dismissal, focus restoration, and portal positioning.

`TonalButton`, `TonalInput`, `TonalTextarea`, `TonalCard`, `TonalBadge`, `TonalSwitch`, and `TonalSelect` re-export their shadcn counterparts. Their APIs now follow shadcn: Button variants include `default`, `secondary`, `outline`, `ghost`, and `destructive`; Select uses `value` / `onValueChange`, Trigger, Value, Content, Group, and Item. Switch uses `onCheckedChange`. `TonalTabs` and `TonalDialog` are convenience compositions of shadcn primitives. New code can import any component directly from `ui/shadcn/`.

The stylesheet imports `shadcn/tailwind.css`, `tw-animate-css`, and Sonner styles. It maps the existing VS Code tokens to shadcn's `--background`, `--foreground`, `--primary`, `--card`, `--popover`, `--muted`, `--accent`, `--border`, `--input`, `--ring`, and related semantic variables. Layout remains shared; widget styling comes from the official components.

The optional `portalContainer` prop supports embedded or Shadow DOM applications. Portals get a matching theme root outside clipped workspace panels. The catalog supplies a styled portal target automatically. In a normal application, portals mount under `document.body` and inherit scoped tokens from their own theme root.

## Color tokens

| Role | Light Modern | Dark Modern |
| --- | --- | --- |
| Canvas / sidebar | `#f8f8f8` | `#181818` |
| Content surface | `#ffffff` | `#1f1f1f` |
| Input surface | `#ffffff` | `#313131` |
| Subtle border | `#e5e5e5` | `#2b2b2b` |
| Control border | `#cecece` | `#3c3c3c` |
| Primary action | `#005fb8` | `#0078d4` |
| Primary hover | `#0258a8` | `#026ec1` |
| Body text | `#3b3b3b` | `#cccccc` |

Semantic variables use the `--tonal-` prefix: `bg-app`, `bg-surface`, `bg-subtle`, `bg-control`, `bg-hover`, `bg-active`, `bg-selected`, `border-subtle`, `border-control`, `border-hover`, `action`, `action-hover`, `on-action`, `text`, `text-secondary`, `text-accent`, `text-selected`, and `focus-ring`.

Raw variables remain `--tonal-neutral-1` through `12`, with equivalent `accent`, `success`, `warning`, and `danger` scales. Neutral and accent use Radix Gray and Blue; workspace semantic roles use the VS Code values above, with supplemental hover, selection and status states adapted for this component system. This is a color adaptation rather than an editor clone.

`getTonalTokens('vscode', mode)` returns scoped CSS properties. `getTonalThemeCss()` exports both modes. Override tokens through `TonalTheme`'s `style` prop, rechecking foreground/background contrast after changing colors. The shared workspace maps these roles to its existing `--boai-agent-*` variables.

## Validation and references

Run `npm run test:tonal`, `npm run check:components`, and `npm run build:site`.

- [VS Code Dark Modern source](https://github.com/microsoft/vscode/blob/main/extensions/theme-defaults/themes/dark_modern.json)
- [VS Code Light Modern source](https://github.com/microsoft/vscode/blob/main/extensions/theme-defaults/themes/light_modern.json)
- [shadcn Select](https://ui.shadcn.com/docs/components/radix/select)
- [shadcn scroll-fade](https://ui.shadcn.com/docs/utils/scroll-fade)
- [shadcn Sonner](https://ui.shadcn.com/docs/components/radix/sonner)
- [Radix Colors scale roles](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale)

The install includes shared BoAI layout source/CSS, the embedded Geist font with its SIL Open Font License, and the official shadcn source with its MIT license and source notes. Radix Colors is distributed under its MIT license through the package dependency.
