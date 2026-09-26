import { cn } from '../lib/utils'
import {
  CustomizeCard, CustomizeCardHeader, CustomizeCardTitle, CustomizeCardContent,
} from '../ui/customize-card'

function LittleGarden() {
  return <svg viewBox="0 0 320 184" role="img" aria-label="A little bunny looking after a potted plant" className="customize-card-art">
    <rect width="320" height="184" rx="8" fill="#edf2e9" />
    <circle cx="260" cy="38" r="17" fill="#f4d994" />
    <path d="M37 47c0-7 10-10 14-4 4-11 23-9 25 2 12-2 18 12 6 14H43c-11 0-14-9-6-12Z" fill="#fffdf6" />
    <path d="M0 153c49-24 80-16 128 0 61 21 126-23 192-9v40H0Z" fill="#dde8d7" />
    <ellipse cx="162" cy="157" rx="89" ry="9" fill="#cbd8c2" opacity=".6" />
    <g stroke="#656952" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M184 143c-4-20 4-45 7-61" fill="none" />
      <path d="M190 110c-19 0-29-11-24-22 17-1 26 8 24 22Z" fill="#a7bd8e" />
      <path d="M190 96c-1-17 9-28 23-28 4 15-7 29-23 28Z" fill="#94ae7e" />
      <path d="M183 133h35l-5 24h-25Z" fill="#dbaa87" />
      <rect x="180" y="127" width="41" height="9" rx="3" fill="#e6bc99" />
      <path d="M110 101c-15-13-20-43-10-48 11-6 20 21 22 40M128 92c-1-23 7-42 17-37 10 5 0 31-7 43" fill="#fffdf7" />
      <path d="M95 126c-7 7-9 17-3 22 6 4 13-1 16-7" fill="#fffdf7" />
      <path d="M106 146c-10-9-11-24-5-37 7-17 31-22 46-9 12 10 17 35 6 46" fill="#fffdf7" />
      <path d="M105 149c0-11 6-17 14-18 14-4 32 1 35 18" fill="#fffdf7" />
      <ellipse cx="114" cy="151" rx="13" ry="7" fill="#fffdf7" />
      <ellipse cx="145" cy="151" rx="13" ry="7" fill="#fffdf7" />
      <path d="M147 129c7 0 11 4 18 4" fill="none" />
    </g>
    <path d="m103 64 9 23m28-20-8 20" stroke="#ecc8bd" strokeWidth="4" strokeLinecap="round" />
    <circle cx="119" cy="113" r="2.2" fill="#656952" />
    <circle cx="139" cy="113" r="2.2" fill="#656952" />
    <path d="m126 119 3 2 3-2m-3 2v3" stroke="#656952" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <ellipse cx="111" cy="120" rx="5" ry="3" fill="#efc4b6" />
    <ellipse cx="148" cy="120" rx="5" ry="3" fill="#efc4b6" />
    <path d="m76 99 2 5 5 2-5 2-2 5-2-5-5-2 5-2Zm151-50 2 4 4 2-4 2-2 4-2-4-4-2 4-2Z" fill="#b4c398" />
    <circle cx="245" cy="121" r="2" fill="#b4c398" />
    <circle cx="69" cy="138" r="2" fill="#b4c398" />
  </svg>
}

export default function CustomizeCardPreview({ compact = false }: { compact?: boolean }) {
  return <div className={cn('demo customize-card-demo', compact && 'compact')}>
    <style>{`
      .customize-card-demo { display: flex; align-items: center; justify-content: center; min-height: 400px; padding: 28px 20px; }
      .customize-card-demo > .customize-card { max-width: 360px; }
      .customize-card-art { display: block; width: 100%; height: auto; border-radius: 8px; }
      .customize-card-story { padding: 16px 4px 4px; }
      .customize-card-story h4 { margin: 0; color: var(--customize-card-text); font-size: 16px; font-weight: 600; line-height: 1.4; letter-spacing: -.02em; }
      .customize-card-story p { margin: 6px 0 0; color: var(--customize-card-muted); font-size: 13px; line-height: 1.6; }
      .customize-card-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 18px; color: var(--customize-card-muted); font-size: 11px; }
      .customize-card-demo.compact { min-height: 260px; padding: 16px; }
      .compact .customize-card-art { height: 94px; object-fit: cover; }
      .compact .customize-card-story { padding-top: 10px; }
      .compact .customize-card-story h4 { font-size: 13px; }
      .compact .customize-card-story p, .compact .customize-card-meta { display: none; }
      @media (max-width: 540px) { .customize-card-demo { padding: 20px 12px; } }
    `}</style>
    <CustomizeCard>
      <CustomizeCardHeader>
        <CustomizeCardTitle>Little moments</CustomizeCardTitle>
      </CustomizeCardHeader>
      <CustomizeCardContent>
        <LittleGarden />
        <div className="customize-card-story">
          <h4>Mochi’s little garden</h4>
          <p>A sunny spot, a new leaf, and a little time to slow down.</p>
          <div className="customize-card-meta"><span>12 little memories</span><span>Updated today</span></div>
        </div>
      </CustomizeCardContent>
    </CustomizeCard>
  </div>
}
