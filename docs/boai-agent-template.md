# BoAI Agent Template

The first **Template** in 6owen-ui: a reusable application layout and unified Soft visual system extracted from the user's BoAI Agent desktop application. It combines the navigation rail, toolbar, inset workspace frame, sidebar, main content and optional detail panel with matching controls.

Preview: `detail.html?t=boai-agent-template`. Installation entry: `r/boai-agent-template.json` (`registry:block`).

## Start with the example

```tsx
import { BoaiAgentTemplate } from '@/components/ui/boai-agent-template'

export function Workspace() {
  return <BoaiAgentTemplate brandName="My workspace" theme="auto" responsive />
}
```

The module imports its stylesheet. React is the only runtime dependency; the stylesheet includes its own scoped tokens and does not require Tailwind. The example uses local sample data and local state. Conversation selection, search, navigation, composer and detail controls demonstrate the layout without an application server.

The example accepts `conversations` (an array of `BoaiAgentConversation`), `initialConversationId`, `initialPage` (`conversations`, `schedules`, `library` or `settings`) and `initialDetailsOpen`. `onMessageSend(message, conversation)` and `onPageChange(page)` expose local interaction callbacks. Unsent drafts and message records are kept separately for each conversation. Replace the convenience example with shell slots when connecting your own application data and services.

Use `theme="light"` or `theme="dark"` to force a theme. The default `auto` follows a `.dark` or `[data-theme="dark"]` ancestor, including the library's isolated preview mount.

## Compose your application

`BoaiAgentShell` accepts `rail`, `toolbar`, `sidebar`, `detail`, `detailToolbar` and `children` slots. Use these slots for your own application navigation and content. `BoaiAgentSidebar`, `BoaiAgentContent` and `BoaiAgentDetail` supply matching panel structure. `sidebarWidth` and `detailWidth` accept pixel numbers or CSS lengths; their defaults are 312px and 360px. The shell and convenience template preserve these desktop widths by default. Set `responsive` to enable container-based adaptation; the library preview enables it.

```tsx
import {
  BoaiAgentShell, BoaiAgentSidebar, BoaiAgentContent, BoaiAgentDetail,
  BoaiAgentButton, BoaiAgentCard, BoaiAgentInput,
} from '@/components/ui/boai-agent-template'

export function ProjectWorkspace() {
  return (
    <BoaiAgentShell
      theme="auto"
      responsive
      style={{ height: '100dvh' }}
      toolbar={<span>Projects</span>}
      rail={<BoaiAgentButton variant="ghost" aria-label="Projects">P</BoaiAgentButton>}
      sidebar={<BoaiAgentSidebar style={{ padding: 16 }}>Your project list</BoaiAgentSidebar>}
      detailToolbar={<span>Project details</span>}
      detail={<BoaiAgentDetail style={{ padding: 16 }}>Your detail view</BoaiAgentDetail>}
    >
      <BoaiAgentContent style={{ padding: 24 }}>
        <BoaiAgentCard style={{ padding: 16 }}>
          <label>Project name <BoaiAgentInput placeholder="Untitled project" /></label>
        </BoaiAgentCard>
      </BoaiAgentContent>
    </BoaiAgentShell>
  )
}
```

The shared controls are exported from the same module: `BoaiAgentButton`, `BoaiAgentCard`, `BoaiAgentInput`, `BoaiAgentTextarea`, `BoaiAgentSelect`, `BoaiAgentToggle`, `BoaiAgentTabs` and `BoaiAgentSeparator`. Render them inside a shell to inherit the shared tokens and skin. The example demonstrates their composition; the host application supplies its own data, actions and persistence.

`BoaiAgentButton` has `primary`, `secondary`, `ink`, `outline`, `ghost` and `destructive` variants; `xs`, `sm`, `default`, `lg` and icon sizes; and optional `round` corners. `BoaiAgentSelect` accepts native select props and option children. `BoaiAgentToggle` is a native checkbox with switch semantics. `BoaiAgentTabs` takes `items`, `value` and `onValueChange`, with `soft`, `line` or `window` treatment; optional item content creates linked panels. Arrow, Home and End keys navigate enabled tabs. `BoaiAgentIcon` provides the local line icons used by the example.

## Extracted visual system

The template keeps the original Soft gradients, inset highlights, layered shadows, divider treatment and squircle corners where supported. It bundles the original offline Geist variable font with its SIL Open Font License; Chinese text uses the original system font fallbacks. Controls, fields, cards, tabs and composer share one scoped visual system.

| Layout token | Original default |
| --- | --- |
| Navigation rail | 52px |
| Toolbar | 44px |
| List sidebar | 312px |
| Detail panel | 360px |
| Inset frame radius | 12px |
| Conversation header | 64px |

With responsive adaptation enabled, columns become overlay panels on narrow screens. The library preview uses the source's minimum sidebar/detail widths (232px and 300px) so all three columns remain readable within the documentation page. The compact homepage tile scales the full application into a thumbnail; the detail view remains interactive. Keyboard focus indicators remain visible on controls.

Theme tokens and selectors live under `.boai-agent-template` with the `--boai-agent-` prefix, so installing the template does not replace the host application's theme or component skin.

## Source map

The extraction follows the current renderer implementation in the local `boai-agent` project:

| Source | Extracted responsibility |
| --- | --- |
| `src/shared/appearance/index.ts` | Runtime light/dark appearance colors and layout defaults |
| `src/renderer/styles/colors.css` | Soft shadows, highlights, radii and semantic surfaces |
| `src/renderer/components/ui/skin.css` | Shared buttons, fields, cards, tabs, dividers and composer skin |
| `src/renderer/styles/legacy.css` | Rail, toolbar, inset frame, sidebar/content/detail layout |
| `src/renderer/styles/group-chat.css` | Current conversation header, message spacing and bubbles |
| `src/renderer/assets/Geist.woff2`, `Geist-OFL.txt` | Original offline variable font and its notice |

Desktop window controls and application services are supplied by BoAI Agent itself. This template extracts their visual structure and uses local demonstration behavior for previewing the reusable interface.

## Optional Dashboard page

Pass `dashboard` for page content and `dashboardSidebar` for its sidebar. The Dashboard navigation button appears when content is supplied; `initialPage="dashboard"` opens it first. The page participates in back/forward history and `onPageChange`, and its content stays mounted while hidden to preserve form state. Tonal Workspace Template uses these slots for its controls and color-token dashboard.
