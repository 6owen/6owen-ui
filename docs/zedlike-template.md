# ZedLike Landing Template

ZedLike Landing Template is a bilingual Next.js App Router template adapted from the Deck website. The gallery preview opens the same React components in a separate document.

[Full-site preview](https://6owen-ui.netlify.app/assets/components/zedlike-template.html) · [中文版](https://6owen-ui.netlify.app/assets/components/zedlike-template.html?page=%2Fzh-cn) · [Original website](https://deckclip.app/)

## Run the standalone template

From the 6owen-ui checkout:

```sh
cd templates/deckclip
npm ci
npm run dev
```

Open the address reported by Next.js. Start at / or /zh-cn. The Chinese primary routes are /zh-cn/docs, /zh-cn/use-cases, /zh-cn/compare and /zh-cn/changelog. The corresponding English routes and direct destinations in the header resource menu are also included. The documents have working sidebar links with individual URLs.

Use npm run build to generate a static export in out/. The asset preparation step runs automatically for dev and build. The gallery uses query parameters for routing within its single preview document.

## Edit the template

- `content/pages/` holds the page markup and metadata, grouped by locale and by documentation or marketing. Each entry is keyed by its URL path.
- `content/chrome.ts` holds the shared header, footer, and frame rulers for each locale.
- `app/deck-source.css` holds the formatted styles. Class names identify their region, such as `deck-site-menu-panel`, `deck-feature-list`, and `deck-docs-layout`. `app/deck-interactions.css` styles the local controls.
- `components/` holds the React and shadcn/ui code. Edit `deck-pixel-blast.tsx` to tune the blue heading and news cover backgrounds and `deck-site.tsx` to tune the footer wordmark. The template uses the React Bits components [Pixel Blast](https://reactbits.dev/backgrounds/pixel-blast) and [Tech Text](https://reactbits.dev/text-animations/tech-text).
- `content/media.json` holds the local asset pack.

The Homebrew copy buttons use the browser clipboard. Outbound links, release downloads, and the sample feedback and survey dialogs lead to the preview homepage. The standalone Next.js export uses its own homepage for these links. The blue heading runs Pixel Blast with a captured frame as a fallback. Other canvas artwork retains its captured frames where available.

Deck branding, page content, and media are attributed to Yuze Pan and Deck. Each source route is available at the corresponding path on deckclip.app. Check the terms of your reuse permission when redistributing the template or its media.
