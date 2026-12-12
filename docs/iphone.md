# iPhone

The [Magic UI iPhone component](https://magicui.design/docs/components/iphone) is adapted from [upstream source](https://github.com/magicuidesign/magicui/blob/efe76fc5755eca1142dd4f74c1d6f0ace2887e3c/apps/www/registry/magicui/iphone.tsx) at revision `efe76fc5755eca1142dd4f74c1d6f0ace2887e3c`. This version adds a `showDynamicIsland` prop, which defaults to `true`. Set it to `false` to hide the camera island. The component is distributed under the included [MIT license](../components/ui/iphone/LICENSE.md).

Preview: [`detail.html?t=iphone`](https://6owen-ui.netlify.app/detail.html?t=iphone). Install from [`r/iphone.json`](https://6owen-ui.netlify.app/r/iphone.json).

```tsx
import { Iphone } from "@/components/ui/iphone"

export function Demo() {
  return <div style={{ width: 320, maxWidth: "100%" }}>
    <Iphone />
  </div>
}
```

Use `src` to fill the screen with an image, or `videoSrc` to fill it with a muted looping video. Size comes from the wrapper; the component maintains its original 433:882 aspect ratio. The component uses Tailwind utility classes, as in the upstream source.
