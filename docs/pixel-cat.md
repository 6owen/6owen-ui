# Pixel Cat

A configurable pixel cat for React 19, ported from [the upstream project by 0xdhrv](../components/ui/pixel-cat/SOURCES.md). It follows the pointer, reacts to touch, grooms, naps and speaks in little bubbles. Category: **Cursor**. [Preview](https://6owen-ui.netlify.app/detail.html?t=pixel-cat) · [Registry](https://6owen-ui.netlify.app/r/pixel-cat.json).

```tsx
"use client"

import { PixelCat } from "@/components/ui/pixel-cat"

export default function CatLayer() {
  return <PixelCat
    skin="calico"
    scale={2}
    speed={10}
    followDistance={28}
    bubbleText={["Hello, human.", "Any snacks around here?"]}
    grabbable
    pettable
    meow={false}
    seasonal={false}
    persistPosition={false}
    reducedMotion="rest"
  />
}
```

Mount it once in your layout. The animated cat and its bubble attach to `document.body` as fixed layers. The component requires React 19 (ref as a prop), but has no additional runtime dependencies. It is safe to import in an SSR application: effects create the animation only on the client. The static reduced-motion fallback also attaches to the body.

The preview renders only the cat, following the pointer across the entire library page. The standard **Customize** card below it exposes coat, size, speed, follow distance, naps, thought bubbles, picking up, bubble position/size, idle delay, laser pointer, sound and volume. **Copy JSX** copies the selected settings. Switching away from the component removes its cat; homepage tiles activate it only while hovered.

## Appearance and movement

| Prop | Default | Purpose |
| --- | --- | --- |
| `skin` | `classic` | One of 24 embedded coats; `PIXEL_CAT_SKINS` exports the catalog |
| `spriteSrc` | None | Custom 256 × 128 sprite sheet; 8 × 4 frames of 32 × 32 pixels, overrides `skin` |
| `scale` | `1` | Sprite size multiplier; the preview offers 1–4 |
| `speed` | `10` | Movement speed; the preview offers 1–24 |
| `followDistance` | `20` | Distance in CSS pixels at which the cat stops chasing |
| `followCursor` | `true` | Follow the pointer; false rests in place |
| `paused` | `false` | Freeze the current animation without unmounting |
| `sleepEnabled` | `true` | Allow naps |
| `idleThreshold` | `1000` | Milliseconds before idle activities become eligible; a nap is not guaranteed at this exact time |
| `initialPos` | Viewport center | Initial viewport position in CSS pixels |
| `persistPosition` | `true` | Remember position in localStorage |
| `storageKey` | `pixel-cat` | Use a distinct key for each independently remembered cat |
| `zIndex` | `2147483646` | Overlay layer |
| `opacity`, `hueRotate`, `rotationAmount` | `1`, `0`, `15` | Appearance and turning tilt |
| `animationSpeed` | `1` | Idle sprite animation speed |

Changing a skin, thought pool or movement setting updates the existing cat without resetting its position. `initialPos` is read on mount; remount with a new key to reset it. Supply finite, positive speed/scale values. The sprites use nearest-neighbor pixel rendering. No third-party image requests are needed for built-in coats.

## Thoughts, play and sound

| Prop | Default | Purpose |
| --- | --- | --- |
| `bubbleText` | Built-in thoughts | String or array; an awake thought pool without immediate repeats |
| `bubbleEnabled` | `true` | Automatic thought bubbles |
| `bubblePlacement` | `auto` | `auto`, `above` or `below` |
| `bubbleScale` | `1` | Bubble size multiplier in addition to cat scale, clamped to 0.5–2 and fitted to the viewport |
| `bubbleDisplayFrames`, `bubbleCooldown` | `180`, `120` | Bubble duration and cooldown at 10 frames per second |
| `bubbleChance` | `0.5` | Automatic thought frequency |
| `grabbable` | `false` | Click to pet; drag and release to toss |
| `pettable` | `false` | Keyboard reachable pet button; Enter/Space pets the cat |
| `treats` | `false` | Double-click empty page space to drop a treat |
| `laserPointer` | `false` | Replace the system cursor with a red laser dot while following |
| `meow`, `volume` | `false`, `0.5` | Optional audio and its volume |
| `soundBasePath` | `/cat-sounds` | Directory containing upstream `.ogg` recordings |

To use sound, copy this repository's `assets/pixel-cat/cat-sounds/` into your app's `public/cat-sounds/`, then set `meow`. Sound assets are excluded from the registry. Audio playback is subject to the browser's interaction policy. The preview includes those files and starts silent.

Bubbles use a white surface, dark stepped pixel border and pixel tail. Bubble styling uses `--pixel-cat-background`, `--pixel-cat-foreground`, `--pixel-cat-border` and `--pixel-cat-font` on the document root/body, since the animated bubble is mounted there. Defaults work without Tailwind or theme variables.

## Controls and integration

```tsx
import { useRef } from "react"
import { PixelCat, type PixelCatControls } from "@/components/ui/pixel-cat"

const cat = useRef<PixelCatControls>(null)
// <PixelCat ref={cat} />
cat.current?.say("Time for a break.", { duration: 3000 })
cat.current?.pet()
cat.current?.dropTreat(240, 180)
cat.current?.goTo({ x: 240, y: 180 }) // Promise<boolean>, true on arrival
cat.current?.sit()
cat.current?.follow()
```

`goTo` also accepts an Element or selector; `say` is an explicit action and works even when automatic bubbles are disabled. `onStateChange` reports activity. `liveStateRef` receives position and animation state without React renders. Event callbacks include `onPet`, `onSleep`, `onCatchCursor`, `onToss` and `onTreat`.

Keep important UI clear with `data-pixel-cat-zone="avoid"`, and mark favorite places with `data-pixel-cat-zone="attract"`. The `zones` prop also accepts selector/rectangle definitions; see the exported `PixelCatZone` type. Further upstream options remain available: `napWhileTyping`, `followFocus`, `perchOnHover`, `chase="cat"`, `seasonal`, `timeOfDay`, `affection`, `freerunChance`, `freerunDuration`, `zoneAttractionChance` and `zoneAttractionDuration`. Seasonal hats are enabled by default; the preview turns them off. `setCatsHidden` and `useCatsHidden` let visitors hide every cat on the site.

The engine pauses timers in hidden browser tabs and cleans up its listeners, animation, DOM and audio on unmount, including React StrictMode. With reduced motion, the default is to hide; `reducedMotion="rest"` renders a static sleeping sprite. On touch screens, tap empty space to call the cat without intercepting links or form controls. Normal pointer following does not block clicks; dragging and petting are opt-in.

[Source notes](../components/ui/pixel-cat/SOURCES.md) · [Sprite credits](../components/ui/pixel-cat/SKINS.md). Validation: `npm run test:pixel-cat`, `npm run check:components`, `npm run build:site`.
