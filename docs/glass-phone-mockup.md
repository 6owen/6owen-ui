# Glass Phone Mockup

A single transparent glass phone with a chromatic rim, Dynamic Island, widget grid and fading chat list. The layout was inspired by the `dcard` mockup on [wabi.ai](https://wabi.ai/) (reference checked 22 October 2026), while the default screen uses replacement Unsplash photos, original SVG cards and neutral branding. The preview canvas has no background fill.

Preview: [`detail.html?t=glass-phone-mockup`](https://6owen-ui.netlify.app/detail.html?t=glass-phone-mockup). Install from [`r/glass-phone-mockup.json`](https://6owen-ui.netlify.app/r/glass-phone-mockup.json).

```tsx
import { GlassPhoneMockup, type GlassPhoneProfile } from "@/components/ui/glass-phone-mockup"

const profile: GlassPhoneProfile = {
  id: "sam",
  name: "Sam",
  avatarSrc: "/team/sam.jpg",
  widgets: [{ src: "/widgets/calendar.webp", alt: "Calendar" }],
  threads: [{ title: "Weekend plans", message: "See you there!", time: "2m", unread: true }],
}

export function Demo() {
  return <GlassPhoneMockup profile={profile} brand="your app" phoneWidth={320} />
}
```

| Prop | Default | Purpose |
| --- | --- | --- |
| `profile` | One sample profile | Phone widgets and chat rows |
| `brand` | `atlas` | Text in the phone header |
| `phoneWidth` | `320` | Phone width in CSS pixels, clamped to 110–440 |

Widgets accept `src`, `alt`, and optional `title` and `subtitle` for a photo caption. Chat rows accept an optional `iconSrc` and `unread` flag.

The replacement artwork is embedded in `glass-phone-assets.ts` for standalone installation. Photo sources are listed in [SOURCES.md](../components/ui/glass-phone/SOURCES.md). The glass frame uses CSS, with no WebGL dependency. React is the only runtime dependency. The inner widgets and messages are decorative.
