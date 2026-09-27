# Paper receipts and book

Source: the original reference portfolio, inspected 2026-09-27. The public page's actual CSS, React bundle and image assets were used for this extraction.

## Receipts

Two entries under **Receipt**:

- `profile-receipt`: white 280px perforated receipt, mono header and metadata, dithered photo and link footer.
- `career-receipt`: yellow 300px career ticket, punched hole, clipped corner, year ruler, company logos and striped gaps.

```tsx
import { ProfileReceipt } from "@/components/ui/profile-receipt"
import { CareerReceipt } from "@/components/ui/career-receipt"

<ProfileReceipt
  heading="About me"
  date="09.27.2026"
  image={{ src: "/portrait.png", alt: "Owen" }}
  bio="I build things for the web."
  items={[{ label: "Role", value: "Designer" }]}
  links={[{ label: "Website", href: "https://example.com", handle: "Owen" }]}
/>

<CareerReceipt
  summary="A timeline of my work"
  rows={[
    { type: "work", start: 2023 + 4 / 12, end: 2026, title: "Designer", company: "Studio" },
    { type: "hatch", start: 2023, end: 2023 + 4 / 12 },
    { type: "study", start: 2020, end: 2023, title: "Design", description: "Graduated in 2023" },
  ]}
/>
```

`ProfileReceipt` also accepts `email` for clipboard copying and `children` for additional sections. No date or age is inferred; supply your own values. The preview is a snapshot of the original public profile.

`CareerReceipt` sorts valid rows newest first and maps their dates to absolute positions. `pixelsPerYear` defaults to 54. Explicit `hatch` rows create striped gaps. Company links and logos are optional. Avoid overlapping periods unless intentionally layering roles. A timeline with very short jobs may need a larger `pixelsPerYear` to fit the labels.

## Book

`paper-book` is under **Book**. The preview displays one book, using the highlighted cover. The component still accepts these original cover variants:

| Variant | Cover |
| --- | --- |
| `highlighted` | Purple Highlighted Projects |
| `side` | Orange/cream Side Projects |
| `writing` | White Speech & Writing |

```tsx
import { PaperBook, PaperBookContents } from "@/components/ui/paper-book"

<PaperBook
  variant="highlighted"
  pages={[
    <PaperBookContents key="contents" entries={[{ title: "First project", page: 2 }]} />,
    <section key="intro"><h2>First project</h2><p>Your introduction.</p></section>,
    <img key="art" src="/project.png" alt="First project" />,
  ]}
/>
```

Page faces are paired front/back. The first page is on the right; turning it reveals page 2 on the left and page 3 on the right. An odd last page gets a blank back. `PaperBookContents` takes physical page numbers, not array indices. Links, buttons and inputs inside pages retain their own interaction.

Optional props: `title`, `cover`, `insideCover`, `paper`, `frontCoverContent`, `backCoverContent`, `defaultOpen`, `onOpenChange`. Supply custom image URLs to replace the original artwork. The component fits its host up to a 960px spread. Below a 560px host width, opening switches to vertically stacked paper pages, following the source website’s mobile reader. Contents links scroll to the matching page; close and navigation controls stay above the pages.

Open with the cover. Click a page, use the navigation controls or Left/Right to turn. Home returns to the contents, End goes to the last spread, Escape closes. On desktop, open and closed states share the same scale and reserved height. Cover rotation and centering animate together, with a soft turning shadow. Closing begins immediately at the contents; from later pages it follows actual rewind completion. `onOpenChange(false)` fires after the cover has shut, and focus returns without scrolling. Opening can be interrupted with Escape. Hidden page faces are inert. Reduced-motion preferences skip animation. No application-wide pointer listeners or portal are required.

The demo includes one original project image per book and short sample pages; it does not include the source site's entire portfolio, sounds or draggable desktop.

## Installation and provenance

Each entry includes its own CSS and shared bundled fonts. The book additionally includes the original cover, inside-cover and paper PNGs in a self-contained TypeScript asset module. Registry files: `r/profile-receipt.json`, `r/career-receipt.json`, `r/paper-book.json`.

See [source and artwork notes](../components/ui/paper-craft/SOURCES.md), [asset checksums](../components/ui/paper-craft/asset-manifest.json) and [font licenses](../components/ui/paper-craft/FONTS.LICENSE.txt).

## Verification

`npm run test:paper-craft` covers directory navigation, page bounds, keyboard controls, closing/rewinding, focus restoration, dynamic page counts, observer cleanup, the narrow-host reader, real animated open/close interruption, stable geometry and closing during a multi-page turn. Build with `npm run build` and type-check with `npm run check:components`.

## Receipt demo content

Both Receipt previews use fictional content: Pip the illustrated rabbit, invented studios, made-up career dates, abstract SVG logos, and reserved example.com links/contact addresses. The original visual treatment is preserved; the source site’s personal portrait, biography, résumé and contact details are not used in these previews.
