# Sticker Forge

A React component for the peelable WebGL stickers from the user's local `china-university/apps/web/src/lib/sticker-forge`. The engine is based on [CatsJuice/sticker-forge, revision 068caa49](https://github.com/CatsJuice/sticker-forge/tree/068caa49) and retains its MIT license.

Preview: [`detail.html?t=sticker-forge`](https://6owen-ui.netlify.app/detail.html?t=sticker-forge). Install using the command on the component's detail page, or the [`r/sticker-forge.json`](https://6owen-ui.netlify.app/r/sticker-forge.json) registry entry.

```tsx
import { useRef } from "react"
import { StickerForge, type StickerForgeHandle } from "@/components/ui/sticker-forge"

export function Sticker() {
  const sticker = useRef<StickerForgeHandle>(null)
  return <>
    <StickerForge
      ref={sticker}
      source={{ type: "text", text: "PEEL ME", color: "#3163ef" }}
      options={{
        material: { type: "holographic", intensity: 0.86 },
        peel: { release: "snap", detachThreshold: 0.74 },
        sound: { enabled: false },
      }}
      style={{ height: 420, background: "#eeeee9", borderRadius: 16 }}
    />
    <button onClick={() => sticker.current?.reappear()}>Replay entrance</button>
  </>
}
```

The component is transparent and 420px high by default. Set its `style` or `className` to change its size and surface. It imports its own scoped CSS. Three.js and its TypeScript definitions are included as registry dependencies; Tailwind is not required.

## Artwork

The required `source` is one of:

```tsx
{ type: "text", text: "STAY CURIOUS", color: "#3163ef", fontWeight: 900 }
{ type: "svg", svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">…</svg>' }
{ type: "image", src: "/stickers/mascot.png" }
```

SVG is sanitized before rendering. Images may use `/`, `./`, `../`, data, blob, HTTP or HTTPS URLs. Remote images must allow CORS so their pixels can be sampled. Transparent PNG/WebP images work well. Text supports `fontFamily`, `fontWeight` and the engine's `richText` blocks. Keep `source` and `options` stable with `useMemo` when their values do not change.

## Options and interaction

| Option | Behavior |
| --- | --- |
| `material.type` | `original`, `holographic`, `glitter` or `reflective` |
| `material.intensity` | Material response from 0 to 1 |
| `outline` | White die-cut outline by default; set `width` and `color` |
| `peel.release` | `snap` detaches after a long pull and re-enters, `reset` springs back, `stay` holds the curl |
| `peel.radius`, `peel.stiffness` | Curl shape and spring response |
| `peel.residue`, `peel.surfaceShadow` | Adhesive residue and the lifted sheet's shadow |
| `back`, `shadow`, `lighting` | Back-face finish, ground shadow and light direction |
| `tilt`, `wind`, `quality` | Rotation in degrees, curl flutter and mesh density |
| `sound` | Muted by default. Custom audio requires `enabled: true` and `src`; no audio files are bundled |

Drag a visible edge inward to curl the sticker. A long pull past the Snap threshold detaches it and starts its spring/laser entrance. The focused canvas also supports arrow keys to adjust peeling and Space to reset. The engine honors reduced-motion preferences.

`onReady(instance)` exposes the full `StickerInstance`. `onPeelChange(progress)` reports values from 0 to 1, and `onError(error)` reports artwork or WebGL failures. The ref offers `reset()`, `reappear()`, `setPeelProgress(progress, motion?)` and `getState()` (null before initialization). Updates to `source` and partial `options` reuse the renderer. Options merge with the current engine settings; pass explicit values to restore defaults.

The engine initializes only in a browser effect. Source decoding and late initialization are cleaned up on unmount, including React Strict Mode. A status message appears if initialization or source decoding fails. Browser WebGL is required; a valid source update can recover from an artwork error. Context loss requires remounting or reloading.

The preview has text, SVG badge and image examples, all four materials, release modes, curl and outline controls, and reset/replay actions. Preview artwork is excluded from installation. See [source notes](../components/ui/sticker-forge/SOURCES.md) and the bundled [MIT license](../components/ui/sticker-forge/LICENSE.md).

Validation: `npm run check:components`, `npm run test:sticker-forge` and `npm run build:site`.
