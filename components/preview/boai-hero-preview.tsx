import { useId, useState } from "react"
import { cn } from "../lib/utils"
import { BoaiHero, boaiHeroContent } from "../ui/boai-hero"
import { BoaiHeroHeader } from "../ui/boai-hero-header"
import { CustomizeCard, CustomizeCardHeader, CustomizeCardTitle, CustomizeCardContent } from "../ui/customize-card"
import { PreviewSelect } from "./preview-select"
import cardStyles from "../ui/customize-card.css"
import previewStyles from "./boai-hero-preview.css"

export default function BoaiHeroPreview({ compact = false }: { compact?: boolean }) {
  const localeId = useId()
  const [locale, setLocale] = useState<keyof typeof boaiHeroContent>("en")
  const [paused, setPaused] = useState(false)
  const content = boaiHeroContent[locale]

  return <div className={cn("demo boai-hero-demo", compact && "compact")}>
    <style>{previewStyles + (compact ? "" : cardStyles)}</style>
    <div className="boai-hero-frame">
      <BoaiHeroHeader downloadHref={null} disableNavigation locale={locale} onLocaleChange={setLocale} onClick={event => event.stopPropagation()} />
      <BoaiHero {...content} headingAs="h2" paused={paused} lang={locale === "zh" ? "zh-CN" : "en"}
        primaryAction={{ ...content.primaryAction, target: "_blank", rel: "noreferrer" }}
        secondaryAction={{ ...content.secondaryAction, target: "_blank", rel: "noreferrer" }}
      />
    </div>
    {!compact && <CustomizeCard className="boai-hero-customize">
      <CustomizeCardHeader><CustomizeCardTitle>Customize</CustomizeCardTitle></CustomizeCardHeader>
      <CustomizeCardContent className="boai-hero-controls">
        <label htmlFor={localeId} className="boai-hero-control"><span>Language</span><PreviewSelect id={localeId} aria-label="Hero language" value={locale} onValueChange={value => setLocale(value as keyof typeof boaiHeroContent)} options={[{ value: "en", label: "English" }, { value: "zh", label: "中文" }]} /></label>
        <label className="boai-hero-control"><span>Pause animation</span><input type="checkbox" role="switch" aria-label="Pause hero animation" checked={paused} onChange={event => setPaused(event.target.checked)} /></label>
      </CustomizeCardContent>
    </CustomizeCard>}
  </div>
}
