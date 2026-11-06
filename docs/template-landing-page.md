# Template Landing Page

The current homepage from `downloader-frontend`, added to 6owen's **Template** category. It preserves the Template branding, Chinese copy, original local imagery, fixed glass navigation, chat demonstrations, Maker scenes, feature sections and Footer. The retained downloader form and API client are not part of this page.

Preview: `detail.html?t=template-landing-page`. Registry: `r/template-landing-page.json` (`registry:block`).

## Use the page

Install from this registry using the Install command in the component detail page. In a React application with Tailwind CSS v4:

```tsx
import { TemplateLandingPage } from '@/components/ui/template-landing-page'

export default function Page() {
  return <TemplateLandingPage />
}
```

Keep your application's `@import "tailwindcss"` entry. The component imports its own page stylesheet and the registry installs Base UI, Lucide, class-variance-authority, clsx, tailwind-merge, shadcn and tw-animate-css. No Next.js runtime or server file access is required. For TypeScript consumers, enable `resolveJsonModule` for the editable copy and artwork JSON files.

Mount **one instance on a dedicated route**. This is a complete document design with global typography, tokens, resets and fixed navigation. The 6owen preview uses an iframe to give the page its own viewport, scroll position and menu portals; installed applications render the React component directly.

Images and the Montserrat font are embedded in the installable source. The gallery build turns larger data URLs into local cached files. Neither version depends on the original project's directory, a development server, remote images or a downloader API.

## Edit the template

| File under `components/ui/` | Purpose |
| --- | --- |
| `template-landing-page.tsx` | Page composition |
| `template-landing-page/content.ts` | Trusted local main HTML snapshot; preserve `data-conversation` and section IDs when editing |
| `template-landing-page/chrome.tsx` | Brand label, navigation, contact links and Footer |
| `template-landing-page/assets.ts` | Template logo |
| `template-landing-page/copy.json` | Chat content, Maker scenes and footer copy |
| `template-landing-page/interactions.tsx` | Conversation playback, pause, scene selection, revision and input behavior |
| `template-landing-page/bubbles.tsx` | Layout measurement and SVG bubble mounting |
| `template-landing-page/styles.css` | Existing control adapters |
| `template-landing-page/main.css`, `page.css`, `logo.css` | Imported visual styles and local font |

Set your route's title, description, favicon and canonical URL in the host application. Footer contact links are intentionally blank until configured. Login, pricing, send and download buttons display the existing “coming soon” notice; they do not authenticate, submit data or download files. The HTML snapshot is trusted source code, not an input for arbitrary user HTML.

## Source and build

Adapted from the local `downloader-frontend` homepage snapshot on 2026-11-06. That page derives from the Cromma Chinese homepage. Source attribution, retained material and exact input hashes are in [SOURCES.md](../components/ui/template-landing-page/SOURCES.md) and `template-landing-page/source-snapshot.json`.

The original Next.js project remains independent. This port replaces its server-side HTML read with a bundled constant and packages its current page dependencies. It does not copy the old downloader components, deployment configuration, source-site scripts or Canvas.

`npm run build:site` creates the catalog, installable registry, isolated full-page preview and static distribution. `npm run check:components` checks TypeScript, and `npm run test:template-landing-page` checks the page interaction and registry installation paths.
