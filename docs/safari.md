# Safari

The [Magic UI Safari component](https://magicui.design/docs/components/safari) is copied from [upstream source](https://github.com/magicuidesign/magicui/blob/efe76fc5755eca1142dd4f74c1d6f0ace2887e3c/apps/www/registry/magicui/safari.tsx) at revision `efe76fc5755eca1142dd4f74c1d6f0ace2887e3c`. The component is distributed under the included [MIT license](../components/ui/safari/LICENSE.md).

Preview: [`detail.html?t=safari`](https://6owen-ui.netlify.app/detail.html?t=safari). Install from [`r/safari.json`](https://6owen-ui.netlify.app/r/safari.json).

```tsx
import { Safari } from "@/components/ui/safari"

export function Demo() {
  return <div style={{ width: 900, maxWidth: "100%" }}>
    <Safari url="google.com" />
  </div>
}
```

`imageSrc` or `videoSrc` fills the window. `mode="simple"` hides the extra toolbar icons. Size comes from the wrapper; the component maintains its original 1203:753 aspect ratio. The component uses Tailwind utility classes, as in the upstream source.
