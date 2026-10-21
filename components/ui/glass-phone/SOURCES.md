# Glass phone mockup artwork

The phone shape and layout are adapted from [wabi.ai](https://wabi.ai/), checked on 22 October 2026. No image files from the Wabi site are included in the default screen.

The embedded demo photos are copies of these existing project assets, used under the [Unsplash License](https://unsplash.com/license):

| Embedded key | Project file | Original photo |
| --- | --- | --- |
| `village` | `assets/zoom-gallery/village-thumb.webp` | https://images.unsplash.com/photo-1516483638261-f4dbaf036963 |
| `architecture` | `assets/zoom-gallery/architecture-thumb.webp` | https://images.unsplash.com/photo-1487958449943-2429e8be8625 |
| `ocean` | `assets/zoom-gallery/ocean-thumb.webp` | https://images.unsplash.com/photo-1518837695005-2083093ee35b |

`portrait` comes from the project's existing `assets/avatars/avatar-2.webp`. The `focus`, `music` and `weather` SVG cards were drawn for this component. All seven assets are embedded as data URLs in `glass-phone-assets.ts`, so an installed component does not request images from Wabi or Unsplash at runtime.
