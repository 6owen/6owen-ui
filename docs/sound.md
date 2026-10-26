# Now Playing

Bencho's [MIT Sound component](https://github.com/cabralorenzo/bencho/tree/91d66c97d2dc2cbef0089b220439eb41705f1303/blocks/sound), adapted as a reusable now-playing control. A compact bar expands into a player while its artwork, transport controls and progress line move together.

```tsx
import { Sound } from "@/components/ui/sound"

<Sound morph={50} corner={16} />
```

- `morph` controls opening speed, default `50`, bounded to `0–100`.
- `corner` controls the artwork radius, default `16`, range `0–32`. The outer radius follows it to preserve concentric corners.
- `title`, `artist` and `cover` replace the sample metadata and embedded local mountain photograph.
- `duration` and `currentTime` are seconds. Supplying `currentTime` controls progress externally. Without it, Play advances a demonstration clock.
- `playing` / `onPlayingChange` and `liked` / `onLikedChange` support controlled state. Without these props the component manages its own state.
- `onRestart` and `onNext` notify the host; both reset the local demonstration clock.
- `reducedMotion` and the live system preference disable shape and icon animation. `className` and `style` customize the frame.

This component provides playback controls and a demonstration clock. Connect the callbacks and controlled props to your own audio element or player; the default example does not load or play an audio file. The bundled image is independent of Bencho's excluded website photographs.

Click the header to open or collapse it. Escape and clicks outside collapse the expanded player. All controls are native buttons. The layout scales below its original 260px width; the animation frame loops and demonstration interval are cleaned up on unmount. The demo clock pauses in hidden tabs.

Styles are scoped. Customize `--sound-surface`, `--sound-ink`, `--sound-muted` and `--sound-on-ink` for your theme. Requires React and `lucide-react`. Preview: `detail.html?t=sound`; registry: `r/sound.json`. See the bundled [license and source notes](../components/ui/sound/SOURCES.md).
