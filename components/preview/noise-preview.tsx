import { useId, useState } from "react"
import { Noise } from "../ui/noise"
import { CustomizeCard, CustomizeCardHeader, CustomizeCardTitle, CustomizeCardContent } from "../ui/customize-card"
import { TextureOpacityControl } from "./texture-controls"
import cardStyles from "../ui/customize-card.css"
import previewStyles from "./noise-preview.css"

function LittleGardenIllustration() {
  const id = useId()
  const skyId = `${id}-sky`
  const glowId = `${id}-glow`
  const titleId = `${id}-title`

  return <svg className="noise-preview-illustration" viewBox="0 0 640 390" preserveAspectRatio="xMidYMid slice" role="img" aria-labelledby={titleId}>
    <title id={titleId}>A little bunny holding a flower, with a duckling in a peaceful garden</title>
    <defs>
      <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="var(--noise-art-sky-top)" />
        <stop offset="1" stopColor="var(--noise-art-sky-bottom)" />
      </linearGradient>
      <radialGradient id={glowId}>
        <stop stopColor="var(--noise-art-glow)" stopOpacity=".55" />
        <stop offset="1" stopColor="var(--noise-art-glow)" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="640" height="390" fill={`url(#${skyId})`} />
    <circle cx="423" cy="101" r="130" fill={`url(#${glowId})`} />
    <circle cx="432" cy="87" r="29" fill="var(--noise-art-sun)" />
    <g fill="var(--noise-art-cloud)" opacity=".85">
      <path d="M91 112c-3-10 8-18 17-14 1-20 31-25 39-5 15-7 30 3 29 15 15-2 20 16 7 19h-81c-15 0-20-11-11-15Z" />
      <path d="M466 143c-1-9 9-15 17-11 7-15 28-15 35 2 12-4 22 2 23 13 13-1 15 14 3 15h-70c-13 0-17-15-8-19Z" />
    </g>
    <path d="M0 274c95-50 164-22 232 1 97 31 129-29 221-35 78-5 129 26 187 40v110H0Z" fill="var(--noise-art-hill-back)" />
    <path d="M0 322c91-40 175-14 258-18 147-7 203-41 382-1v87H0Z" fill="var(--noise-art-hill-front)" />
    <g fill="none" stroke="var(--noise-art-foliage)" strokeWidth="3" strokeLinecap="round">
      <path d="M136 315c9-46 1-72-15-94m16 63c10-15 19-22 32-25M505 319c-8-45 2-81 23-111m-23 87c-11-13-20-21-29-25" />
    </g>
    <g fill="var(--noise-art-leaf)">
      <path d="M128 245c-22-2-31-15-26-30 18 0 29 12 26 30Zm7 31c-20-3-27-14-22-27 17 2 25 12 22 27Zm5 7c-2-19 11-31 29-27-1 16-13 29-29 27Z" />
      <path d="M519 235c-1-23 13-35 31-30-1 17-14 31-31 30Zm-9 29c6-21 20-27 34-18-5 16-19 23-34 18Zm-6 26c-22-1-32-12-27-26 16-1 30 10 27 26Z" />
    </g>
    <ellipse cx="327" cy="322" rx="130" ry="14" fill="var(--noise-art-shadow)" opacity=".55" />
    <g stroke="#70685a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="266" cy="115" rx="18" ry="55" transform="rotate(-16 266 115)" fill="#fff9ee" />
      <ellipse cx="314" cy="108" rx="18" ry="58" transform="rotate(12 314 108)" fill="#fff9ee" />
      <ellipse cx="266" cy="109" rx="7" ry="37" transform="rotate(-16 266 109)" fill="#ebc7bb" stroke="none" />
      <ellipse cx="314" cy="102" rx="7" ry="39" transform="rotate(12 314 102)" fill="#ebc7bb" stroke="none" />
      <circle cx="242" cy="276" r="17" fill="#fff9ee" />
      <path d="M252 227c-25 24-26 70-2 85 15 9 73 10 88-3 17-15 9-61-15-82Z" fill="#fff9ee" />
      <ellipse cx="288" cy="185" rx="62" ry="53" fill="#fff9ee" />
      <ellipse cx="268" cy="313" rx="25" ry="11" fill="#fff9ee" />
      <ellipse cx="322" cy="313" rx="25" ry="11" fill="#fff9ee" />
      <path d="M249 246c10 11 23 17 39 16m39-14c-8 12-18 15-27 14" fill="none" />
    </g>
    <ellipse cx="290" cy="283" rx="25" ry="21" fill="#f2e7d6" />
    <g fill="#655d51">
      <ellipse cx="269" cy="182" rx="3.1" ry="4.2" />
      <ellipse cx="309" cy="182" rx="3.1" ry="4.2" />
      <path d="M285 193c0-4 9-4 9 0 0 2-4 5-4 5s-5-3-5-5Z" />
    </g>
    <path d="M290 197v5m0 0c-3 4-7 3-9 1m9-1c3 4 7 3 9 1" fill="none" stroke="#655d51" strokeWidth="1.8" strokeLinecap="round" />
    <ellipse cx="252" cy="195" rx="10" ry="6" fill="#edbfb0" opacity=".75" />
    <ellipse cx="325" cy="195" rx="10" ry="6" fill="#edbfb0" opacity=".75" />
    <path d="M296 271c11-16 15-36 12-58" fill="none" stroke="#79936c" strokeWidth="3" strokeLinecap="round" />
    <path d="M302 249c-15-1-21-10-17-19 12 0 19 8 17 19Zm4-9c-1-13 8-21 18-18 0 11-9 19-18 18Z" fill="#9cb487" />
    <g fill="#f7d899" stroke="#d4ab68" strokeWidth="1.4">
      <ellipse cx="307" cy="205" rx="7" ry="11" />
      <ellipse cx="317" cy="212" rx="7" ry="11" transform="rotate(65 317 212)" />
      <ellipse cx="313" cy="223" rx="7" ry="11" transform="rotate(145 313 223)" />
      <ellipse cx="300" cy="221" rx="7" ry="11" transform="rotate(215 300 221)" />
      <ellipse cx="297" cy="209" rx="7" ry="11" transform="rotate(290 297 209)" />
    </g>
    <circle cx="307" cy="214" r="7" fill="#bb8550" />
    <g stroke="#88754b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M402 313v8m15-8v8m-20 1h9m6 0h9" fill="none" />
      <path d="M432 278c-1 18-13 36-35 34-21-2-31-19-26-35 9 7 17 7 23 5" fill="#f3d887" />
      <circle cx="419" cy="272" r="21" fill="#f3d887" />
      <path d="m436 271 17 5-18 7" fill="#dca264" />
      <path d="M388 290c5 9 14 10 21 3" fill="none" />
      <path d="M412 250c0-7 3-10 6-11m-1 11c4-7 8-8 11-7" fill="none" />
    </g>
    <circle cx="424" cy="270" r="2.5" fill="#695b40" />
    <ellipse cx="429" cy="282" rx="5" ry="3" fill="#e7b08b" />
    <g stroke="var(--noise-art-foliage)" strokeWidth="2" strokeLinecap="round" fill="none">
      <path d="M188 334c1-8-1-12-5-16m5 16c2-7 5-11 9-12m274 9c0-7 3-12 6-15m-6 15c-2-5-6-8-10-8M98 350l-3-7m6 7 3-8m433 12 1-8m5 8 3-6" />
    </g>
    <g fill="#e9cba4"><circle cx="174" cy="274" r="3" /><circle cx="477" cy="345" r="3" /><circle cx="349" cy="345" r="2" /></g>
    <g fill="var(--noise-art-sparkle)">
      <path d="m199 137 3 7 7 3-7 3-3 7-3-7-7-3 7-3Zm170-55 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" />
      <circle cx="380" cy="152" r="2" /><circle cx="218" cy="86" r="2" />
    </g>
  </svg>
}

export default function NoisePreview({ compact = false }: { compact?: boolean }) {
  const [alpha, setAlpha] = useState(15)
  const [paused, setPaused] = useState(false)

  if (compact) return <div className="demo compact noise-demo">
    <style>{previewStyles}</style>
    <div className="noise-preview-art">
      <LittleGardenIllustration />
      <Noise patternAlpha={35} paused />
    </div>
  </div>

  return <div className="demo noise-demo">
    <style>{cardStyles + previewStyles}</style>
    <div className="noise-preview-art">
      <LittleGardenIllustration />
      <Noise patternAlpha={alpha} paused={paused} />
    </div>
    <CustomizeCard className="noise-preview-customize" role="region" aria-label="Customize Noise">
      <CustomizeCardHeader><CustomizeCardTitle>Customize</CustomizeCardTitle></CustomizeCardHeader>
      <CustomizeCardContent>
        <div className="noise-preview-controls">
          <TextureOpacityControl label="Grain strength" value={alpha / 255} onValueChange={value => setAlpha(Math.round(value * 255))} step={1 / 255} />
          <div className="noise-preview-playback"><span>Animation</span><button type="button" aria-pressed={!paused} onClick={() => setPaused(value => !value)}>{paused ? "Play" : "Pause"}<span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span></button></div>
        </div>
        <div className="noise-preview-presets"><span>A little grain for a little garden.</span><button type="button" onClick={() => { setAlpha(15); setPaused(false) }}>Reset</button></div>
      </CustomizeCardContent>
    </CustomizeCard>
  </div>
}
