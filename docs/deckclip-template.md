# Deckclip Website Template

The Deck product website adapted into a standalone Next.js App Router template. The original English and Simplified Chinese pages share the captured Deck visuals and a local asset pack. The gallery preview opens the same React components in a separate document.

[Full-site preview](../assets/components/deckclip-template.html) · [中文版](../assets/components/deckclip-template.html?page=%2Fzh-cn) · [Original website](https://deckclip.app/)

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

- content/pages.json contains the rendered page content, with a route key and metadata for each page.
- content/chrome.json contains the shared header and footer by language.
- content/scenes.json contains the homepage demonstration states.
- content/media.json contains the local assets used by the site.
- app/deck-source.css preserves the published Deck styles. app/deck-interactions.css styles the locally implemented controls.
- components/ contains the React and shadcn/ui code for the interactive site.

The clipboard demo uses sample data. Copy buttons use the browser clipboard. Downloads use Deck's official release links. The feedback and survey pages open the corresponding official form to submit. Links beyond the included routes continue to the original site. The original animated canvas artwork is represented by captured frames.

Deck branding, page content, and media are attributed to Yuze Pan and Deck. Each source route is available at the corresponding path on deckclip.app. Check the terms of your reuse permission when redistributing the template or its media.
