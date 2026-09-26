import { cn } from "../lib/utils"
import {
  CrommaCard, CrommaCardHeader, CrommaCardTitle, CrommaCardDescription,
  CrommaCardContent, CrommaCardFooter,
} from "../ui/cromma-card"

function LittleFlower() {
  return <svg viewBox="0 0 80 80" fill="none" role="img" aria-label="一朵微笑的小花">
    <path d="M40 43v28m0-9c-13 0-18-7-17-13 11-1 17 4 17 13Zm0-6c12 0 18-7 17-13-11-1-17 4-17 13Z" stroke="#8c9f7b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="#c4d1b4" />
    <path d="M40 14c8-12 20-4 16 7 14-1 18 13 5 19 8 11-2 22-13 14-4 14-19 13-21 0-12 7-22-5-13-15-13-7-7-20 6-19-2-13 13-18 20-6Z" fill="#f2dfb9" stroke="#cfb88e" strokeWidth="1.5" />
    <circle cx="37" cy="34" r="12" fill="#fff9e9" />
    <circle cx="33" cy="33" r="1.4" fill="#897650" /><circle cx="41" cy="33" r="1.4" fill="#897650" />
    <path d="M34 38q3 3 6 0" stroke="#897650" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
}

export default function CrommaCardPreview({ compact = false }: { compact?: boolean }) {
  return <div className={cn("demo cromma-card-demo", compact && "compact")}>
    <style>{`
      .cromma-card-demo { display: flex; min-height: 400px; align-items: center; justify-content: center; padding: 44px 24px; }
      .cromma-card-demo > .cromma-card { max-width: 300px; }
      .cromma-card-note { display: flex; align-items: center; gap: 16px; padding-block: 8px; }
      .cromma-card-note svg { width: 64px; height: 64px; flex-shrink: 0; }
      .cromma-card-note p { margin: 0; font-size: 13px; line-height: 1.8; }
      .cromma-card-note span { display: block; color: var(--cromma-card-muted); font-size: 12px; }
      .cromma-card-demo .cromma-card-footer { justify-content: space-between; }
      .cromma-card-demo.compact { min-height: 260px; padding: 28px; }
      @media(max-width:540px) { .cromma-card-demo { padding: 36px 20px; } }
    `}</style>
    <CrommaCard>
      <CrommaCardHeader>
        <CrommaCardTitle>周末的小计划</CrommaCardTitle>
        <CrommaCardDescription>留一点时间，给喜欢的事情。</CrommaCardDescription>
      </CrommaCardHeader>
      <CrommaCardContent>
        <div className="cromma-card-note">
          <LittleFlower />
          <p>去公园走走<span>带上相机，收集今天的颜色。</span></p>
        </div>
      </CrommaCardContent>
      <CrommaCardFooter><span>3 个小灵感</span><span>更新于今天</span></CrommaCardFooter>
    </CrommaCard>
  </div>
}
