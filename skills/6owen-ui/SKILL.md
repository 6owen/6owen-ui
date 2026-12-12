---
name: 6owen-ui
description: Find, preview, and integrate React components and full-page templates from the 6owen-ui shadcn registry. Use when a user names 6owen-ui, links a component from its gallery, or asks to use one of its designs such as the hero film track, drawn wordmark footer, CD shelf, or screenwriting studio template.
---

# 6owen-ui

## Choose the item

Open the [component catalog](references/catalog.md). It lists registry IDs, named React exports, and visual descriptions in the gallery’s browsing order. Match the requested scope first. For example:

| Request | Registry ID | Integration |
| --- | --- | --- |
| 编剧工作室整页 / screenwriting studio landing page | `studio-landing-template` | Mount `StudioLandingTemplate` once on the destination route. The gallery iframe is for the demo. |
| A moving strip of film in an existing hero | `hero-film-track` | Place `HeroFilmTrack` inside the existing hero. |
| A footer that draws the brand name as you scroll | `draw-footer` | Use `DrawFooter`. For brick physics choose `brickyard-footer`; for a pointer-distorted wordmark choose `distortion-footer`. |
| A before/after image slider | `image-compare` | Import the named export `Compare`. |
| A chat input in an assistant-ui application | `chat-composer` | Mount `ChatComposer` inside the application's existing `AssistantRuntimeProvider`. |

For a browsing request, return the closest matches, with a specific reason and preview for each. A preview uses `https://6owen-ui.netlify.app/detail.html?t=<id>`. For items added since this skill was installed, search the [live registry](https://6owen-ui.netlify.app/r/registry.json) by name or description.

## Use it in a project

1. Read the target route or component and its `components.json` to identify the app root, aliases, and CSS setup. Use the selected item's registry JSON for its files and dependencies. The [installation guide](https://6owen-ui.netlify.app/detail.html?doc=installation) lists the import, JSX usage, and setup notes under each component title.
2. From the consumer app, install the **item URL** with the project's shadcn CLI. For example, to install just the film strip:

   ```sh
   npx shadcn@latest add https://6owen-ui.netlify.app/r/hero-film-track.json
   ```

   For templates, use the same command with the template ID. The registry item carries its companion styles, assets, and shared components. If files already exist, inspect the CLI diff and retain local customizations. For a local checkout of 6owen-ui, run `npm ci` and `npm run build:components` in that checkout, then supply the absolute path to `dist/r/<id>.json` from the target project.

3. Import the catalog's **named export** from the file the CLI wrote. Items with `~/components/…` targets are written under the project root. If `@/` points to `src/`, import the film strip from `../components/ui/hero-film-track` in `src/App.tsx`. With a root-based `@/` alias, use:

   ```tsx
   import { HeroFilmTrack } from "@/components/ui/hero-film-track"

   export function FilmIntro() {
     return <HeroFilmTrack />
   }
   ```

4. Render the component in the requested surface. Keep its CSS import and any required provider or client boundary. For a full-page template, replace the mock content relevant to the task. Run the consumer's type check or build and exercise the interaction that motivated the choice.
