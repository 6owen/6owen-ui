import { HeroFilmTrack } from "../ui/hero-film-track"

export default function HeroFilmTrackPreview({ compact = false }: { compact?: boolean }) {
  return (
    <div style={{ display: "grid", alignItems: "center", minHeight: compact ? 260 : 320, background: "#282828" }}>
      <div style={{ zoom: compact ? 0.48 : 0.85 }}>
        <HeroFilmTrack />
      </div>
    </div>
  )
}
