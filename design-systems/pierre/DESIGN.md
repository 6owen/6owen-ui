# Fieldwork — Terminal Editorial Design System

Independent design research by 6owen-ui. Observed on 2026-10-22 at [pierre.computer](https://pierre.computer/), with [On Highlighting Code](https://pierre.computer/writing/on-highlighting-code) as a secondary article reference. This describes the current site, rather than an earlier Pierre marketing site. It is not an official Pierre specification.

This self-contained rulebook separates **observed** website behavior from **adaptation** choices for a fresh implementation. Give it directly to an Agent as style context, or use the shorter, standalone `PROMPT.md`. No Skill installation or companion source files are required. The preview is an original example for visually reviewing the style.

## 1. Visual Theme & Atmosphere

Pierre's current homepage reads like a small corporate README opened in a terminal. A short masthead sits at the upper left of a nearly empty page. The entire document uses small monospaced text. Uppercase headings, hash prefixes, literal Markdown-style link punctuation, and hyphenated lists supply the hierarchy. The content column stays narrow as the viewport grows, leaving most of a wide screen unused. This combination feels technical, personal, direct, and unhurried. The intent is a readable document rather than a large promotional composition.

The atmosphere comes from deliberate constraints: one font size, a short line length, visible text syntax, a strong line rhythm, and very few moving parts. Do not translate “minimal” into a centered hero, oversized typography, or a grid of rounded cards. Preserve the composition as well as the palette.

### Key Characteristics

- Left-anchored, single-column document: 480px maximum on the homepage.
- Uniform 12px monospaced text on a 20px baseline; 18px line height in the masthead.
- Headings use weight and textual prefixes instead of a larger font size.
- Near-white and near-black themes follow the operating system.
- Underlined links remain visible as links, surrounded by optional literal Markdown punctuation.
- Large empty space around a small amount of content; flat surfaces and square geometry.
- A small block cursor is the homepage's only observed recurring animation.

## 2. Color Palette & Roles

| Role | Semantic Name | Value | Usage |
| --- | --- | --- | --- |
| Light canvas | Paper | #F7F7F8 | Entire page in light mode |
| Dark canvas | Carbon | #151516 | Entire page in dark mode |
| Light text | Ink | #070707 | Approximate sRGB conversion of the source color mix |
| Dark text | Chalk | #E8E8EA | Approximate sRGB conversion of the source color mix |
| Syntax marker | Quiet gray | #8E8E95 | Approximate sRGB conversion of oklch(65% 0.01 286) |
| Selection background | Highlight yellow | #FFFF00 | Selected text only |
| Selection text | Black | #000000 | Text on yellow selection |
| Article secondary text, light | Reading gray | #5E5E66 | Byline and captions in the article reference |
| Article secondary text, dark | Reading gray inverse | #BFBFC5 | Article byline and captions in dark mode |
| Article border, light | Rule | #DEDEE2 | Article code-block border |
| Article border, dark | Rule inverse | #363638 | Article code-block border in dark mode |

### Primary

There is no colored brand action on the homepage. Text and links share the foreground color. Yellow belongs to text selection, not to buttons, panels, or a hero background.

### Interactive

- Homepage links inherit foreground color and retain the browser's underline.
- Homepage hover has no custom color, transform, or transition rule.
- Homepage keyboard focus was observed as the browser's blue automatic outline.
- The article reference explicitly sets a 2px focus outline with 5px offset: `#005FCC` in light mode and `#B6DAFF` in dark mode. Its links brighten to black or white on hover.
- **Adaptation:** use that explicit article focus treatment for all links in a new semantic implementation. Keep it out of the resting-state palette.

### Neutral Scale

The homepage source defines its gray as `oklch(65% 0.01 286)`. Its light foreground is `color-mix(in srgb, black 95%, var(--color-gray))`; its dark foreground is `color-mix(in srgb, white 80%, var(--color-gray))`. These formulas and the table above supply the color specification directly. The hex foreground values above are rounded fallbacks, not separately observed source tokens.

### Surface & Overlay

- Surface: the page canvas itself; homepage content has no separate card fill.
- Overlay: none observed on the homepage.
- Article code: a very subtle foreground tint for inline code; outlined, square code blocks.

### Theme Modes

#### Light Mode

- Background: #F7F7F8.
- Text: approximately #070707.
- Syntax: oklch(65% 0.01 286).
- Notes: `color-scheme: light dark` and `light-dark()` select the system preference.

#### Dark Mode

- Background: #151516.
- Text: approximately #E8E8EA.
- Syntax: the same gray as light mode.
- Notes: no on-page appearance switch was present. The review board's Light / Dark controls are preview tools added by 6owen-ui.

### Shadows & Depth

- Border/ring treatment: no borders around homepage sections.
- Card shadow stack: none.
- Focus treatment: visible outline; do not remove it to preserve visual quietness.

## 3. Typography Rules

### Font Family

- Primary: the live site declares `BerkeleyMono`, loaded from its `BerkeleyMonoVariable.woff2` with a 100–900 weight range.
- Monospace: `"BerkeleyMono", ui-monospace, "SF Mono", "SFMono-Regular", Menlo, Monaco, "Cascadia Mono", Consolas, "Liberation Mono", monospace`.
- OpenType Features: no custom feature settings were observed on the homepage.
- Font delivery: [Berkeley Mono](https://usgraphics.com/products/berkeley-mono) is distributed by U.S. Graphics Company. This kit includes no proprietary font files and makes no request to Pierre's font URL. Use your own licensed webfont or the system fallback. The fallback changes glyph shapes and may change line breaks.
- Chinese content: **adaptation**, append `"PingFang SC", "Microsoft YaHei"` before the generic fallback and check wrapping; the original English layout does not establish Chinese font metrics.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| Homepage masthead | Berkeley Mono | 12px | 400 | 18px | normal | Three short uppercase lines; block cursor on the first |
| Homepage main heading | Berkeley Mono | 12px | 700 | 20px | normal | Uppercase; muted `# ` prefix |
| Homepage section heading | Berkeley Mono | 12px | 700 | 20px | normal | Uppercase; muted `## ` prefix |
| Body and links | Berkeley Mono | 12px | 400 | 20px | normal | Same metrics across paragraphs and lists |
| Article heading | Berkeley Mono | 12px | 600 | 20px | normal | Uppercase h1/h2; headings stay body-sized |
| Article byline | Berkeley Mono | 12px | 400 | 20px | normal | Muted; separate from main copy |
| Article figure caption | Berkeley Mono | 10px | 400 | 16px | normal | Specific to the observed article |

### Principles

- Keep font sizes, line heights, and weights in shared tokens; do not scatter independent sizes through components.
- Distinguish homepage headings with weight 700 and markers, rather than scaling them up.
- Keep normal tracking. This system does not use the tight negative tracking common in large marketing headlines.
- Preserve the modest reading scale for faithful English pages. Increasing it for another audience is an explicit adaptation that needs a new wrapping check.

## 4. Component Stylings

### Buttons and Links

- **Primary CTA:** an ordinary underlined text anchor, often part of a sentence or list. No filled CTA was observed on the homepage.
- **Secondary CTA:** another text anchor; priority comes from placement and copy.
- Text links: homepage text displays a link as `[Label](URL)`, with the URL as the actual anchor. For new content, use a real reachable destination and an accessible link name; do not use dead `href="#"` placeholders.
- Hover and active feel: immediate, quiet, and native. There is no homepage hover lift, shimmer, scaling, spring, or animated underline.
- Forms and disabled buttons: absent from the homepage; do not invent a supposedly observed pattern for them.

### Cards and Containers

- Surface style: an unboxed text section on the page canvas.
- Radius: 0px.
- Border: none on homepage sections.
- Shadow or elevation: none.
- Internal spacing: use document spacing rather than card padding.
- **Adaptation:** if a task calls for a collection, use stacked text entries with headings, descriptions, and links. A collection does not require a tile grid.

### Inputs and Interactive Controls

There are no homepage form controls. If a product brief requires a form, treat its styling as an extension: shared mono type, a square 1px neutral border, a clear label, and the explicit visible focus outline. Do not represent this extension as an observed Pierre form system.

### Navigation

- Structure: short masthead, then content links grouped by topic. No separate horizontal navigation bar on the homepage.
- Background treatment: identical to the canvas.
- Link style: inline and underlined.
- Sticky or scroll behavior: normal document flow; no sticky header or scroll-triggered transformation observed.

### Image Treatment

The homepage has no content imagery. The article reference includes bespoke interactive artwork; that artwork is a page-specific exception, not a default visual asset or required effect. This kit does not reproduce it. New article figures should fit the reading column and have a small mono caption.

### Distinctive Components

- Masthead: organization name, document type, and year, in three 18px lines. Keep it small and left aligned.
- Separator: one short line of typographic ornaments; its homepage wrapper adds an 80px top margin after the masthead's normal line flow.
- Markdown headings: muted hash prefix, foreground uppercase text, equal type size.
- Resource list: literal hyphen or semantic list with a hyphen marker, one item per line.
- Cursor: `█` after the organization name; original homepage animation is 1s, opaque through 50%, transparent from 51% to 100%. **Adaptation:** disable it for reduced motion and hide the glyph from assistive technology.

## 5. Layout Principles

### Spacing System

- Base unit: 20px reading line, with a separate 18px masthead rhythm.
- Repeated spacing values: 20px, 40px, 80px.
- Homepage gaps: a blank text line separates paragraphs and section groups; preserve the visual line rhythm.
- Article paragraphs: 20px block margins. Article h1/h2: 40px top margin and `1ch` bottom margin.
- Do not force a 4px or 8px grid onto evidence that is driven by line height.

### Grid & Container

- Grid logic: one column; all content anchored to the left.
- Max content width: 480px homepage; 576px article at the observed 12px root size (`48rem`).
- Page inset: homepage uses 40px on all sides, including the observed mobile viewport.
- Section spacing: generally the 20px document rhythm; use the one distinctive 80px masthead pause rather than giant gaps everywhere.
- A 1280px viewport leaves the homepage column at x=40 with 480px width; a 390px viewport leaves 310px available.

### Whitespace Philosophy

Empty space belongs to the composition. Do not center the small column, stretch it to fill a wide monitor, add a second column, or fill the right-hand emptiness with decoration. Keep long URLs breakable so the document can remain narrow.

### Border Radius Scale

- Micro: 0px.
- Standard: 0px.
- Large: 0px.
- Pill: not used in the homepage system.

## 6. Depth & Elevation

| Level | Treatment | Use |
| --- | --- | --- |
| Flat | Canvas plus text; no shadow | Homepage and ordinary reading sections |
| Ring | Square 1px neutral border | Article code blocks only |
| Card | Not observed | Do not introduce as a homepage default |
| Focus | Explicit 2px outline and 5px offset | Adaptation based on the observed article |

### Depth Principles

Use typography and spacing to communicate structure. Blur, translucent glass, floating surfaces, gradient backgrounds, and soft card shadows are outside the homepage language. Article code blocks may have a boundary because it separates technical content, rather than giving it elevation.

## 7. Do's and Don'ts

### Do

- Anchor the document to the upper left and preserve its maximum width.
- Use real headings, paragraphs, lists, and anchors while matching the original preformatted visual rhythm.
- Keep headings small, uppercase, and weighted; use quiet textual prefixes.
- Support both system themes and break long strings safely.
- Use the user's organization, facts, content, and destinations.
- Identify extensions and unavailable source details as such.

### Don't

- Turn the page into a centered SaaS hero with a giant title and pill buttons.
- Add card grids, stock photographs, glows, or gradients to occupy the empty canvas.
- Add scroll reveals, smooth scrolling, loaders, or typewriter effects by default.
- Copy Pierre's identity, article artwork, proprietary fonts, contact information, or product claims into a fresh site.
- Assume the documentation, preview, or a prompt guarantees identical results from every model.

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
| --- | --- | --- |
| Homepage mobile | Observed at 390px | Same 40px inset and 12px/20px type; 310px column; text wraps |
| Homepage tablet | Observed at 768px | Same 40px inset; column capped at 480px |
| Homepage desktop | Observed at 1280px | Same 40px inset and 480px column; right-side whitespace grows |
| Article mobile | At or below 600px | Padding becomes 24px 20px, heading top margins 32px, code padding 14px |

### Touch Targets

Homepage anchors are native inline text links, not 44px button components. **Adaptation:** when links become a primary touch navigation, add sufficient separation or a larger clickable wrapper while preserving the visible small type. Keep keyboard access and browser zoom functional.

### Collapsing Strategy

- Desktop behavior: one narrow reading column.
- Tablet behavior: identical structure; no new navigation mode.
- Mobile behavior: text and URLs wrap; no horizontal page scrolling.
- Homepage source uses `white-space: pre-wrap` and `overflow-wrap: anywhere`, with no media queries.
- Semantic adaptations may use normal paragraph flow with `overflow-wrap: anywhere`. Do not put a complete document in a code block solely to force line breaks.

## 9. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: foreground text with an underline.
- Background: #F7F7F8 light / #151516 dark.
- Heading text: approximately #070707 light / #E8E8EA dark.
- Body text: same foreground as headings.
- Border or ring: none on homepage sections.
- Accent: #FFFF00 only for selection.

### Quick Summary

Build a small corporate README as a real web document. Keep it left aligned with 40px padding and a 480px maximum width. Set mono type to 12px/20px, masthead to 12px/18px, and uppercase hash-prefixed headings to weight 700. Use neutral light/dark canvases, plain underlined anchors, and line-based spacing. Keep the right side empty. Retain semantic HTML and real links.

### Example Component Prompts

- Hero: “Create a three-line organization / document type / year masthead at 12px/18px, with one optional reduced-motion-aware cursor. Add a short ornament after the masthead pause. Keep the document at x=40 and no wider than 480px.”
- Card: “Represent each project as an unboxed text entry in a vertical list. Use a small uppercase section heading, one sentence, and an underlined destination. Keep the canvas continuous.”
- Navigation: “Group real text links under hash-prefixed topic headings in the document. Use the content list itself as navigation.”
- Button or badge: “Express the action as an underlined mono anchor or a textual status. Keep the same type scale; add a form control only when the brief requires one and label that as an extension.”

### Ready-to-Use Prompt

Use this Fieldwork terminal editorial design system to build a webpage for the brief below. Preserve the composition, typography, spacing, palette, link syntax, and native document behavior. Implement the concrete values in this document using the project's own style system. Replace all organization names, copy, and destinations with the brief's own facts. Deliver working source and check it at 390px and 1280px in both themes, with keyboard focus and reduced motion. Report deviations or unavailable checks. Brief: [describe the actual organization, page purpose, sections, and destinations].

### Iteration Guide

1. Establish the small left-aligned document and shared tokens before adding content.
2. Check width, inset, font metrics, heading weight, and line rhythm first.
3. Check wrapping in both themes and at mobile and desktop widths; different font fallbacks can change line breaks.
4. Confirm links work, focus is visible, and reduced motion stops the cursor.
5. Revise against these constraints and the example. Change the style only when the brief explicitly requests it.

## Observed Pages & Evidence Notes

- [Homepage](https://pierre.computer/): live DOM, complete readable stylesheet, font-loading state, computed styles, full-page scrolling, link hover/focus, selection, and 390px / 768px / 1280px viewports. Both system color schemes were measured. Homepage content is a `pre > code` document with span headings; the semantic HTML in the example is an intentional adaptation.
- [Article](https://pierre.computer/writing/on-highlighting-code): inspected as a secondary layout and typography reference. It establishes the 576px reading column, responsive inset, muted metadata, explicit focus styling, and code borders. The interactive artwork was not activated or reproduced; its animation is not part of the default recipe.
- [Berkeley Mono](https://usgraphics.com/products/berkeley-mono): font vendor reference. Typeface files are not distributed with this kit.
- No homepage buttons, form fields, dropdown navigation, sticky header, card grid, or application dashboard was observed. This document does not invent state specifications for them.
- Stability comes from concrete constraints, reusable CSS, a working reference, and validation. Model/version differences, the actual brief, and font availability can still change generated output. No cross-model repeatability benchmark has been run.
