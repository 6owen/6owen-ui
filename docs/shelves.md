# Bookshelf and CD Shelf

Copied from the Postly `home-shelves` components, with their original wooden shelves, cover geometry, paper textures and interactions. The library exposes collection data as props and sizes each shelf to its container.

## Installation

With the local preview server running:

```sh
npx shadcn@latest add http://127.0.0.1:4173/r/bookshelf.json
npx shadcn@latest add http://127.0.0.1:4173/r/vinyl-shelf.json
```

Each entry includes its scoped stylesheet, helpers, types and license. Styles are imported by the component. Use a React application with CSS import support. Preview artwork is stored locally in `assets/shelves`; installed components receive your own image URLs through `items`.

## Usage

```tsx
import { Bookshelf, type Book } from "@/components/ui/bookshelf"
import { VinylShelf, type VinylRecord } from "@/components/ui/vinyl-shelf"

const books: Book[] = [
  {
    title: "My book",
    author: "Author",
    spineColor: "#e7e0cb",
    spineInk: "#202020",
    art: "/images/book.jpg",
    coverWidth: 600,
    coverHeight: 900,
    spine: 26,
  },
]

const records: VinylRecord[] = [
  {
    title: "My song",
    artist: "Artist",
    album: "Album",
    year: 2026,
    genre: "Pop",
    spineColor: "#d3d4ca",
    spineInk: "#202020",
    art: "/images/record.jpg",
  },
]

export function Collections() {
  return (
    <div className="grid gap-12">
      <Bookshelf items={books} />
      <VinylShelf items={records} />
    </div>
  )
}
```

Both components accept `locale="zh" | "en"` (default `zh`) and `className`. Empty collections render nothing. Replacing the data resets the selection. Optional `url` fields show a separate title link; clicking a cover selects it. Missing `art` uses the original text cover fallback. Use unique book titles and unique record URLs or artist/title pairs.

Book `coverWidth` and `coverHeight` preserve the source image aspect ratio; `spineTitle` and `spineAuthor` can shorten the text on narrow spines. The default shelf maximum width is `42rem`; override `--shelf-width` through a class on the component if needed. Dark surfaces follow a `.dark` or `[data-theme="dark"]` ancestor.

## Interactions

- Bookshelf: click a spine to expand; Left/Right wrap through books; Home/End select the first/last book.
- CD Shelf: click, drag horizontally, or use horizontal wheel/trackpad input. Left/Right and Home/End select a record. Vertical scrolling remains available for the page.
- Both maintain one selection in the tab sequence and honor reduced-motion preferences.

Source: [Postly](https://postly.mmeme.me/), adapted from Cali's MIT-licensed shelves. See `components/ui/shelves/CALI_LICENSE.md` for provenance and artwork exceptions.
