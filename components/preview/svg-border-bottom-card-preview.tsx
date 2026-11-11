import { SvgBorderBottomCard } from "../ui/svg-border-bottom-card"

export default function SvgBorderBottomCardPreview({ compact = false }: { compact?: boolean }) {
  return <div className={`demo svg-border-bottom-demo ${compact ? "compact" : ""}`}>
    <style>{`
      .demo.svg-border-bottom-demo { padding: 0; min-height: 384px; overflow: hidden; background: #fff; }
      .svg-border-bottom-demo > .svg-border-bottom-card { min-height: 248px; }
      .demo.svg-border-bottom-demo.compact { min-height: 260px; }
      .svg-border-bottom-demo.compact > .svg-border-bottom-card { min-height: 188px; }
    `}</style>
    <SvgBorderBottomCard aria-label="Black card with a repeating white SVG wave along its bottom edge" />
  </div>
}
