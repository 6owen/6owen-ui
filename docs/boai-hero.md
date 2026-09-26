# BoAI Hero

Ported from the local BoAI landing page's `apps/web/src/pages/_app/homepage/-components/hero.tsx`. It preserves the original `#113074` blue background, BoAI logo, oversized Instrument Serif italic headline, Inter text, two pill links, footer copy, animated grain and the black ColorBends smoke in the lower left. The example also includes the source layout's transparent navigation header, adapted as `BoaiHeroHeader`.

## Usage

```tsx
import { BoaiHero } from '@/components/ui/boai-hero'

export function Home() {
  return <BoaiHero />
}
```

The English defaults are the source project's actual copy and links: “Skill Consistency / Management”, “A local-first personal AI asset manager.”, Download → BoAI releases, Visit GitHub → BoAI repository, “Built on Craft” and “BoAI · available as open source”. No application configuration or i18n provider is required.

The component fills at least one dynamic viewport by default. For an embedded section, set its minimum height through `style={{ minHeight: 600 }}` or `--boai-hero-min-height`. The original page's negative top margin compensated for its sticky navigation; this standalone component does not assume a surrounding header.

```tsx
<BoaiHero
  brandName="Your product"
  logoSrc="/your-logo.png"
  logoHref="/"
  headline={['A personal space', 'for your ideas.']}
  description="A short introduction to your product."
  primaryAction={{ label: 'Get started', href: '/start' }}
  secondaryAction={{ label: 'Learn more', href: '/about' }}
  footerLeft="Made with care"
  footerRight="Available today"
  style={{ minHeight: 640 }}
/>
```

## Props

| Prop | Default | Description |
| --- | --- | --- |
| `brandName` | `BoAI` | Name used in the default logo alt text |
| `logoSrc` | Embedded original PNG | Logo image URL; `null` hides the logo |
| `logoAlt` | `{brandName} logo` | Alternative text |
| `logoHref` | — | Optional link around the logo |
| `headline` | Original two English lines | Array of React nodes, one line per item |
| `headingAs` | `h1` | Use `h2` when embedding below another page heading |
| `description` | Original English description | Supporting content |
| `primaryAction`, `secondaryAction` | Original BoAI links | Anchor props plus `label`; `null` hides that link |
| `footerLeft`, `footerRight` | Original English footer | Bottom content |
| `grain` | `true` | Show the animated Noise canvas |
| `smoke` | `true` | Show the original masked ColorBends shader |
| `paused` | `false` | Freeze both effects |
| `className`, `style`, section attributes | — | Standard section customization |

`BoaiHeroProps` and `BoaiHeroAction` are exported. `boaiHeroContent.en` and `boaiHeroContent.zh` contain the original locale strings, extracted from the source project's message catalog. To use the original Chinese version:

```tsx
import { BoaiHero, boaiHeroContent } from '@/components/ui/boai-hero'

<BoaiHero {...boaiHeroContent.zh} lang="zh-CN" />
```

## Header composition

`BoaiHeroHeader` is a companion to this Hero. It preserves the original 64px sticky header, left-aligned italic BoAI brand, centered serif navigation, globe language menu and optional white Download pill. The library demo hides the header Download button. The original source manifest enables Home and Blog and disables Changelog, so the default navigation contains exactly those two links.

Use the two components as siblings. The Hero's negative top margin lets its blue background sit behind the transparent header while its original top padding keeps the logo and text clear of the navigation:

```tsx
'use client'

import { useState } from 'react'
import { BoaiHero, boaiHeroContent } from '@/components/ui/boai-hero'
import {
  BoaiHeroHeader,
  type BoaiHeroHeaderLocale,
} from '@/components/ui/boai-hero-header'

export function LandingHero() {
  const [locale, setLocale] = useState<BoaiHeroHeaderLocale>('en')

  return (
    <div style={{ position: 'relative', isolation: 'isolate', background: '#113074' }}>
      <BoaiHeroHeader locale={locale} onLocaleChange={setLocale} />
      <BoaiHero
        {...boaiHeroContent[locale]}
        lang={locale === 'zh' ? 'zh-CN' : 'en'}
        style={{ marginTop: -64 }}
      />
    </div>
  )
}
```

The header responds to its own container width. At 560px and above it shows the desktop navigation; in narrower containers it keeps the brand, language and download actions visible and puts navigation inside a keyboard-accessible menu. This works in the library's 720px preview independently of the browser's viewport width. Its original dark-blue gradient scrim fades in after the nearest scroll container moves more than 8px.

| Header prop | Default | Description |
| --- | --- | --- |
| `brandName` | `BoAI` | Left brand label and accessible name |
| `brandHref` | `https://boai.mmeme.me/` | Brand link destination |
| `links` | Original Home / Blog navigation | Array of `{ href, label, active? }` |
| `locale`, `onLocaleChange` | — | Controlled `en` / `zh` language selection |
| `defaultLocale` | `en` | Initial language when uncontrolled |
| `downloadHref` | BoAI GitHub releases | Download button destination; `null` hides it, as in the library demo |
| `downloadLabel` | Localized Download label | Override the button text |
| `disableNavigation` | `false` | Render header destinations as buttons without URLs; language and mobile menus remain interactive |
| `linkTarget` | Same tab | Set `_blank` to open header links separately |
| `className`, `style`, header attributes | — | Standard header customization |

`BoaiHeroHeaderProps`, `BoaiHeroHeaderLink` and `BoaiHeroHeaderLocale` are exported. The language menus use the existing Base UI dependency and communicate through props; there is no dependency on the source application's router, translations, stored locale or theme controls. Default links point to the original manifest's public site, `https://boai.mmeme.me/` and `/blog`, and the original GitHub releases URL. The library demo sets `disableNavigation`, keeping header buttons without any destination URLs on desktop and mobile.

The preview header and Customize language control share one locale state, so changing either updates both and the Hero copy. Its compact tile uses the same composition with a 32px header and scaled content.

## Effects and accessibility

Noise retains the source's `patternAlpha={15}`, `patternRefreshInterval={2}`, `patternScaleX={1}`, `patternScaleY={1}` and `patternSize={250}` settings. The smoke retains all original ColorBends parameters and its `65% × 85%` lower-left container with the original radial mask. The vertex and fragment shaders are copied without modification.

Both effects honor reduced-motion preferences and pause when the document is hidden or they leave the viewport. ColorBends creates its renderer only when visible, releases its geometry, material and WebGL context when hidden/unmounted, and retains its elapsed animation time when resuming. Noise retains a static frame while inactive. If WebGL is unavailable, the text, links, blue background and grain remain usable.

The texture layers are decorative, hidden from assistive technology and do not intercept input. Text and actions remain normal HTML; action links have visible keyboard focus. The component includes a labelled section and configurable heading level. The library preview uses the original English/Chinese text, with a language control and pause control; the compact preview keeps the same composition at a smaller scale.

## Assets and installation

The original PNG is embedded in `boai-hero.tsx`. Latin subsets of the original Instrument Serif 400 italic and Inter variable fonts are embedded in `boai-hero.css`; the header's normal Instrument Serif 400 face is embedded in `boai-hero-header.css`. No request to the source application or a third-party font host is needed. Chinese characters use the source project's CJK serif fallback stack. Copies of the original assets and font licenses are retained under `assets/boai/` for provenance, while installed components use the embedded copies.

Registry files must include the Hero TSX/CSS, Hero Header TSX/CSS, ColorBends TSX/CSS, Noise TSX/CSS, shared `cn` utility, `boai-hero-fonts.LICENSE.md` and `react-bits.LICENSE.md`. Runtime dependencies are React, Three.js, `@base-ui/react`, `clsx` and `tailwind-merge`; TypeScript projects also need `@types/three`. The Hero stylesheet imports both effect stylesheets and the header stylesheet so an install preserves the layer layout and all three font faces.

## Provenance

Visual composition, logo, text and links come from the user's local BoAI project. The exact source files are the Hero component, `src/pages/_app/-components/layout/header.tsx`, its private `language-switcher.tsx` / `header-actions-menu.tsx`, `src/config/app.ts`, `src/config/content.ts`, `src/composables/i18n/messages.ts`, `src/styles/tailwind.css`, `project.manifest.json` and `public/boai-logo.png` in that landing-page repository. The fonts come from its installed `@fontsource/instrument-serif` and `@fontsource-variable/inter` packages; their SIL Open Font Licenses are preserved in `boai-hero-fonts.LICENSE.md`.

ColorBends and Noise are based on [React Bits](https://reactbits.dev/), copyright 2026 David Haz. Their [MIT + Commons Clause license](https://github.com/DavidHDev/react-bits/blob/ecdd797468fc87f7b463157627d1174b0c36fdf5/LICENSE.md) is preserved in `react-bits.LICENSE.md`, including its restriction on selling, sublicensing or redistributing the components themselves. This port does not grant additional rights to the BoAI logo or other source artwork.
