import type { PixelCatProps, PixelCatSkin } from "../ui/pixel-cat"

export const demoDefaults = {
  skin: "classic" as PixelCatSkin,
  scale: 2,
  speed: 10,
  followDistance: 28,
  idleThreshold: 4000,
  followCursor: true,
  sleepEnabled: true,
  bubbleEnabled: true,
  bubblePlacement: "auto" as NonNullable<PixelCatProps["bubblePlacement"]>,
  bubbleScale: .7,
  bubbleText: "Just checking on you.\nA little break sounds nice.\nAny snacks around here?",
  grabbable: true,
  laserPointer: false,
  meow: false,
  volume: .35,
  paused: false,
}
export type PixelCatDemoSettings = typeof demoDefaults

export function demoCode(settings: PixelCatDemoSettings) {
  const thoughts = settings.bubbleText.split("\n").map(text => text.trim()).filter(Boolean)
  return `import { PixelCat } from "@/components/ui/pixel-cat"\n\n<PixelCat\n  skin=${JSON.stringify(settings.skin)}\n  scale={${settings.scale}}\n  speed={${settings.speed}}\n  followDistance={${settings.followDistance}}\n  idleThreshold={${settings.idleThreshold}}\n  followCursor={${settings.followCursor}}\n  sleepEnabled={${settings.sleepEnabled}}\n  bubbleEnabled={${settings.bubbleEnabled}}\n  bubblePlacement=${JSON.stringify(settings.bubblePlacement)}\n  bubbleScale={${settings.bubbleScale}}\n  bubbleText={${JSON.stringify(thoughts)}}\n  grabbable={${settings.grabbable}}\n  laserPointer={${settings.laserPointer}}\n  paused={${settings.paused}}\n  meow={${settings.meow}}${settings.meow ? `\n  volume={${settings.volume}}\n  soundBasePath="/cat-sounds"` : ""}\n  pettable\n  treats\n  freerunChance={0}\n  bubbleDisplayFrames={40}\n  bubbleCooldown={60}\n  persistPosition={false}\n  seasonal={false}\n  reducedMotion="rest"\n/>`
}
