import type { CSSProperties } from "react"
import PixelBlast from "./pixel-blast"

export function DeckPixelBlast({ className, style, cover }: {
  className: string
  style?: CSSProperties
  cover: boolean
}) {
  const { backgroundImage, ...fallbackStyle } = style ?? {}
  const background = { ...fallbackStyle, "--deck-ink-image": backgroundImage } as CSSProperties
  return <PixelBlast
    className={className + " deck-pixel-blast"}
    style={background}
    variant="square"
    color="#2f8cff"
    pixelSize={2}
    patternScale={1.35}
    patternDensity={cover ? 1.9 : 2.15}
    speed={1.1}
    edgeFade={0}
    softness={0}
    glow={0}
    twinkle={0}
    drift={0.28}
    hoverEffect="reveal"
    hoverRadius={85}
    enableRipples={false}
    intro={false}
    variation={cover ? 2 : 3}
  />
}
