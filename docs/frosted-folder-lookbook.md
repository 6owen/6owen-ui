# Frosted Folder Lookbook

Click the folder or activate **Open file** to release the binder clip, swing the cover open and slide the prints onto the table. **Close file** and Escape put the prints back. The open layout uses a single row on wide stages and two columns on narrow ones. Reduced-motion mode switches directly between the open and closed positions.

```tsx
import { FrostedFolderLookbook } from "@/components/ui/frosted-folder-lookbook"

export default function FrostedFolderLookbookDemo() {
  return <FrostedFolderLookbook />
}
```

The registry item installs the component, its adjacent stylesheet and four default photos under `components/ui`. The component imports its own CSS. The default stage height is `100svh`. Use `height="560px"` to embed it in a section.

## Customize the lookbook

Pass up to four portrait photos through `sheets`. Each sheet requires an `image` URL and a `title`; `alt`, `code` and `detail` describe the photo and label its print. If you supply more than four sheets, the first four are displayed.

```tsx
<FrostedFolderLookbook
  title="Field Notes"
  wordmark="Alpine"
  height="560px"
  sheets={[
    {
      image: "/photos/ridge.webp",
      alt: "Low clouds rolling across a mountain ridge",
      title: "North Ridge",
      code: "Plate 01",
      detail: "Morning mist",
    },
  ]}
/>
```

Set `subtitle`, `line`, and `footer` for the cover copy. The `tint`, `paper`, and `background` props control the plastic, print borders, and table. `openLabel` and `closeLabel` set the button labels. Set `defaultOpen` to start with the prints spread out and use `onOpenChange(open)` to observe subsequent toggles.

## Sources

The React implementation was supplied for this integration. The four default prints come from the Kedhar Components lookbook assets. [Shell Jacket](https://kedhar-components.pages.dev/frosted-folder-lookbook/look-1.webp) · [Ice Knit](https://kedhar-components.pages.dev/frosted-folder-lookbook/look-2.webp) · [Strap Cargo](https://kedhar-components.pages.dev/frosted-folder-lookbook/look-3.webp) · [Rain Coat](https://kedhar-components.pages.dev/frosted-folder-lookbook/look-4.webp)
