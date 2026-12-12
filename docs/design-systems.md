# Design systems

Design Systems collects reusable website styles as **DESIGN.md and Prompt**. Give either document to an Agent to apply the style to a new brief. A working preview makes the visual direction reviewable.

The first study is [Fieldwork](https://6owen-ui.netlify.app/design-systems/pierre/DESIGN-preview.html), based on the live terminal-style website at pierre.computer as observed on 2026-10-22. It is independent research, not an official brand specification. Observed rules and adaptations are distinguished in the reference.

## Content ownership

- `components/catalog.json` continues to own React components and the shadcn registry.
- `design-systems/catalog.json` owns style discovery, the source URL, two document filenames, and a separate preview path.
- `design-systems/<id>/DESIGN.md` is the complete, self-contained design reference. `PROMPT.md` is a shorter standalone instruction with a replaceable brief. Neither depends on a Skill or accompanying implementation files.
- `design-systems/<id>/preview/` contains the site's internal preview implementation. Its HTML and styling support the visual demonstration; they are not downloadable style deliverables in the collection.
- `build/design-systems.mjs` generates `dist/design-systems.html` and each study’s `DESIGN-preview.html`. The first study opens directly from `/design-systems.html`; individual study pages retain the complete list and active selection.
- The templates, CSS and TypeScript in [site/design-systems](../site/design-systems/) render the browser shell with a left style list, center Studio, and right About this style column. Details move below the Studio on smaller screens; the list becomes a horizontal strip on mobile.
- The preview displays the example page directly in one iframe, without browser or phone mockups. Web fills the available width; Mobile uses up to 390px and adapts to narrower screens.

## Adding a style

Inspect the live rendered site at desktop and mobile widths, including relevant interactions and supported themes. Record the observation date, computed typography and colors, composition, spacing, and responsive rules. Label inferred values, deliberate adaptations, and inaccessible states.

Write DESIGN.md with enough concrete detail to use on its own. Write PROMPT.md so it can be pasted directly into an Agent without reading another file: include the composition, type hierarchy and fallback, color roles, spacing, interactions, responsive variation, and validation criteria. Keep the user's actual product facts and links as brief inputs.

Create the internal preview separately, and add the style metadata, `files.design`, `files.prompt`, and `preview` path to `design-systems/catalog.json`. The palette and type/layout summary are extracted from the design reference. The preview may use HTML and CSS internally without making either part of the document delivery flow.

Run `npm run build:design-systems` for this collection, or `npm run build:site` for the complete static deployment. Generated page markup should not be edited directly.

## Using a style

Choose a style from the left list. The center Studio switches between Preview and Files; Files contains only DESIGN.md and Prompt. Copy or download either document. The top **Copy prompt** button copies exactly the standalone Prompt, ready for the user's brief.

Preview supports Web / Mobile widths, light/dark page themes, and reload. Switching widths keeps one iframe mounted so page state survives. The right information column holds the description, traits, typeface, palette, layout summary, and the two document downloads. Keep this panel concise for every style: omit observation dates, original-font notes, and research/source disclaimers, and do not add a left border. Each tab group supports arrow keys, Home, and End independently.

Card headers use the same sliding-pill appearance for Web / Mobile, Light / Dark, and DESIGN.md / Prompt. All header controls share a 36px height, compacting together to 32px on mobile. Icon buttons are equally sized squares with 16px icons and 8px gaps. The outer Preview / Files tabs and Copy prompt keep their existing positions.

Scroll areas follow the Components sidebar's existing treatment: native scrolling with hidden scrollbars and up to 24px of edge fade wherever content continues. The style list, right details, document viewport, and embedded preview use the same rule in both axes. Fades clear at the corresponding scroll boundary or when content fits, and refresh on resize and file/view changes. Preview scroll styling is applied only inside the embedded document; the standalone example keeps its own presentation.

The shell follows the Components detail-page layout: a 1240px page, 200px left list, 56px column gap, title and subtitle, then a separate row containing only the view tabs on the left and Copy prompt on the right. Leave 24px between that row and the content card. Reuse the Components sliding-pill tabs, Copy prompt button, 24px card corners, and muted stage surface. Web / Mobile, Light / Dark, reload, and open-preview controls belong inside the preview card. DESIGN.md and Prompt remain the two file tabs; the right information column stays separate.

Concrete constraints and validation improve consistency, but results still depend on the model, brief, and fonts. No cross-model repeatability benchmark is claimed. Check generated pages against the documented composition, type, wrapping, themes, focus, and motion behavior.
