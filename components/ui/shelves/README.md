# Postly shelves

Ported from the user's Postly `src/components/home-shelves` directory on 2026-09-26. The original 3D geometry, wooden shelves, cover proportions, selection algorithms, drag/wheel handling and reduced-motion behavior are retained.

## Files

- `../bookshelf.tsx`: `Bookshelf`, with `items: Book[]`, optional `locale` and `className`.
- `../vinyl-shelf.tsx`: `VinylShelf` (CD/record shelf), with `items: VinylRecord[]`, optional `locale` and `className`.
- `types.ts`: public collection item and locale types.
- `shelves.css`: original materials and motion, scoped under `.postly-shelf`; blog grid oversizing is replaced by sizing to the host container.
- `cali-image.tsx`, `cali-locale.tsx`, `external-mark.tsx`, `use-reduced-motion.ts`: original small adapters.
- `CALI_LICENSE.md`: upstream MIT notice and asset exceptions.

Collections are passed as props; empty collections render nothing. Replacing collection contents resets selection and cancels the previous animation. The shelf width can be limited with `--shelf-width`; the default maximum is 42rem. Provide `locale="en"` for English labels; the default is Chinese.

The preview uses the user's original 11 books, 15 tracks and unchanged local cover images. Demo data is in `components/preview/shelf-data.ts`, and image provenance is retained in `assets/shelves/books/README.md` and `assets/shelves/records/README.md`. Installation entries contain reusable code; supply your own collection metadata and image paths through `items`.

The import adds component-scoped CSS automatically. Each registry item includes its helpers, types, styles, license and the shared `cn` utility. The native selection buttons are retained to preserve the original hit testing and keyboard behavior. No backend or music playback service is required.

Update this README when the responsibilities of this folder change.
