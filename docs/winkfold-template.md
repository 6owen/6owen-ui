# Winkfold Landing Template

A direct source port of [AdityaKodez/winkfold](https://github.com/AdityaKodez/winkfold), preserving its homepage instead of redesigning it. The original Quicksand typography, dot grid, navigation, light/dark toggle, headline avatar, gooey action pills, copy feedback and Matter.js avatar physics are retained.

Preview: `detail.html?t=winkfold-template`. Full page: `assets/components/winkfold-template.html`. Registry: `r/winkfold-template.json` (`registry:block`).

## Install

```sh
npx shadcn@latest add https://6owen-ui.netlify.app/r/winkfold-template.json
```

```tsx
import { WinkfoldTemplate } from '@/components/ui/winkfold-template'

export default function Page() {
  return <WinkfoldTemplate />
}
```

Requires React 19.2 or newer (`useEffectEvent`), Matter.js, next-themes and `@winkfold/avatars`. TypeScript applications need `resolveJsonModule`. The registry includes the component's stylesheet, local artwork, embedded fonts, sound and license notices. There is no Next.js runtime or payment backend requirement.

Mount one instance on a dedicated page. The original styles affect the document root, body and global theme; keep this page outside another themed product shell. The gallery isolates it in an iframe, while an installed application renders the component directly. This is plain CSS and does not require Tailwind's reset.

## Four pages

- **Home:** original layout, headline, full 86-avatar rotation and physical interaction. The sponsorship slot uses the original “Your brand” placeholder instead of representing a live sponsor.
- **Library:** four original packs, five samples each; hover/eye tracking, copy JSX and local SVG downloads. Full-library tools and inspector are omitted.
- **Docs:** original name playground, installation, basic usage and avatar group examples. Advanced props, migration, framework and server API sections are omitted.
- **Sponsor:** original typography, section styling and interactive garden; two links to the original website and creator. No checkout, prices, availability claims, payment collection or webhook.

Navigation stays on the mounted route using `?winkfold-page=library`, `docs` or `sponsor`, preserving unrelated query parameters. Refresh, browser history and section hashes work on a static server. The upstream nav and mobile menu remain intact. Theme follows the system and saves manual choice in `winkfold-template-theme`; press `D` to toggle, as on the original site.

All visual assets load locally. The original GitHub star button may request the public GitHub API and gracefully shows “Star” when unavailable. npm links and original-project links are external. Configure page title, metadata and favicon in the host application.

## Source and customization

Original repository commit: `3cfce6d251f89aa89d53b4282b69262babbe5ae2`. See [source notes](../components/ui/winkfold-template/SOURCES.md), [MIT license](../components/ui/winkfold-template/LICENSE.md) and [artwork notice](../components/ui/winkfold-template/NOTICE.md).

The copied source lives in `components/ui/winkfold-template/components/`, `lib/` and `app/`. `home.tsx` preserves the original avatar ordering. `pages.tsx` contains the reduced subpages. `navigation.tsx` replaces Next.js routing for portability. `fonts.css`, `avatars.json` and `garden-art.ts` bundle original assets. Keep notices when redistributing. Change the template's content and destination links before using it for another product.

`npm run build:site` generates the catalog entry, complete registry and isolated preview. `npm run check:components` checks types. `npm run test:winkfold` reconstructs and builds the installable registry independently.
