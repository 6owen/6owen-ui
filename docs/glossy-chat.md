# Glossy Bubble and Glass Avatar

Glossy chat bubbles and glass-framed avatars, ported with the original SVG geometry, paint layers and light/dark colors. See the [original reference](../components/ui/glossy-chat.SOURCES.md). Both include the original Montserrat font for offline use.

## Bubble

Preview: `detail.html?t=glossy-bubble`. Category: **Bubble**. Registry: `r/glossy-bubble.json`.

```tsx
import { GlossyBubble } from "@/components/ui/glossy-bubble"

<div style={{ display: "grid", gap: 16, maxWidth: 360 }}>
  <GlossyBubble side="incoming">I’ll keep the layout and tighten the spacing.</GlossyBubble>
  <div style={{ display: "flex", justifyContent: "flex-end" }}>
    <GlossyBubble side="outgoing">Can you send a mobile version with it?</GlossyBubble>
  </div>
</div>
```

`side` defaults to `incoming` (silver); `outgoing` uses the original green surface and mirrored tail. `tail` defaults to `true`; set `tail={false}` for the original untailed capsule. Each bubble reserves the original 7.724px tail height. Arrange messages in your own flex/grid rows. `--glossy-bubble-max-width` limits wrapping (100% by default; the source's preview uses 94%). Ordinary `div` props, styles, refs, selectable text and interactive children work normally. ResizeObserver redraws the actual outline when content, fonts or host width change.

The local preview shows the three conversations from the supplied screenshot. Its Show tails control compares the tailed and plain capsules. The installation includes the complete geometry helper and all nine SVG layers.

## Avatar

Preview: `detail.html?t=glass-avatar`. Category: **Avatar**. Registry: `r/glass-avatar.json`.

```tsx
import { GlassAvatar } from "@/components/ui/glass-avatar"

<div style={{ display: "flex", alignItems: "center", gap: 20 }}>
  <GlassAvatar src="/maya.webp" name="Maya" size={52} />
  <span aria-hidden="true">↔</span>
  <GlassAvatar kind="bot" src="/kuta.webp" name="Kuta" size={52} />
</div>
```

| Prop | Default | Purpose |
| --- | --- | --- |
| `kind` | `person` | `person` or `bot`; bot adds glass, a ring and top slot |
| `size` | `52` | Original nominal size; visible height is size + 4px |
| `src` | Empty | Your image URL, cropped with `xMidYMid slice` |
| `name` | Empty | Accessible name and initial fallback |
| `alt` | Derived from name | Accessible description; empty string marks a decorative avatar |
| `loading` | `false` | Show the quiet loading surface |

At the default size, the original pair measures 51.5337424 × 56px per avatar. The AI slot is a real cutout, with the original inner light and shadow. Avatars below 22px wide omit the slot, following the reference site. Failed and missing images show an initial; changing `src` resets the image state without affecting other instances. Standard `span` props, styles and refs are supported. The local preview uses a replacement demo portrait and a locally drawn robot, with four sizes and fallback samples.

The original palettes activate under an ancestor `.dark` or `[data-theme="dark"]`. Tokens are scoped under `--glossy-bubble-*` and `--glass-avatar-*`, so the host application's theme is unaffected. To style the bubble SVG, override its tokens rather than setting the HTML background.

See [source notes](../components/ui/glossy-chat.SOURCES.md) and [demo asset checksums](../assets/glossy-chat/manifest.json). Demo portrait artwork is excluded from the registry items; supply your own image URLs.
