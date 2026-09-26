import { cn } from "../lib/utils"
import {
  TextureCard, TextureCardHeader, TextureCardTitle, TextureCardDescription,
  TextureCardContent, TextureCardFooter, TextureSeparator,
} from "../ui/texture-card"

export default function TextureCardPreview({ compact = false }: { compact?: boolean }) {
  return <div className={cn("demo texture-card-demo", compact && "compact")}>
    <style>{`
      .texture-card-demo { display: flex; min-height: 440px; align-items: center; justify-content: center; padding: 36px 24px; }
      .texture-card-demo > .texture-card { max-width: 350px; }
      .texture-card-demo .texture-card-header { align-items: center; text-align: center; }
      .texture-card-demo-icon { display: flex; align-items: center; justify-content: center; width: 48px; height: 48px; margin-bottom: 6px; border-radius: 50%; background: var(--texture-card-icon-bg); color: var(--texture-card-icon-fg); }
      .texture-card-demo-icon svg { width: 26px; height: 26px; }
      .texture-card-demo .texture-card-content { padding-block: 24px; }
      .texture-card-demo .texture-card-content p { margin: 0; font-size: 13px; line-height: 1.9; }
      .texture-card-demo .texture-card-content p:first-child { margin-bottom: 6px; color: var(--texture-card-title); font-size: 14px; font-weight: 500; }
      .texture-card-demo .texture-card-footer { border-radius: 0 0 calc(var(--texture-card-radius) - 5px) calc(var(--texture-card-radius) - 5px); background: var(--texture-card-footer-surface); font-size: 12px; }
      .texture-card-demo.compact { min-height: 260px; padding: 20px; }
      .compact .texture-card-header { padding-block: 14px; }
      .compact .texture-card-demo-icon, .compact .texture-card-description { display: none; }
      .compact .texture-card-content { padding-block: 16px; }
      .compact .texture-card-title { font-size: 15px; }
      .compact .texture-card-content p:last-child { display: none; }
      .compact .texture-card-content p:first-child { margin: 0; }
      @media(max-width:540px) { .texture-card-demo { padding: 28px 16px; } }
    `}</style>
    <TextureCard>
      <TextureCardHeader>
        <div className="texture-card-demo-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" /><path d="M20 3v4m-2-2h4" /></svg>
        </div>
        <TextureCardTitle>灵感收集册</TextureCardTitle>
        <TextureCardDescription>收集日常里，一闪而过的好点子。</TextureCardDescription>
      </TextureCardHeader>
      <TextureSeparator />
      <TextureCardContent>
        <p>给想象力留一点空间。</p>
        <p>一段旋律、一束午后的光，或是一个还没开始的小项目。</p>
      </TextureCardContent>
      <TextureSeparator />
      <TextureCardFooter><span>12 个灵感</span><span>更新于今天</span></TextureCardFooter>
    </TextureCard>
  </div>
}
