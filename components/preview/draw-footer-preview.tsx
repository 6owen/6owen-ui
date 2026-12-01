import { DrawFooter } from "../ui/draw-footer"

export default function DrawFooterPreview({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return <DrawFooter style={{ minHeight: 260, display: "grid", alignItems: "center" }} />
  }
  return (
    <div style={{ zoom: 0.85 }}>
      <DrawFooter />
    </div>
  )
}
