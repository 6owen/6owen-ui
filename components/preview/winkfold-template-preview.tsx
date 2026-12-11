import { useEffect, useRef, useState, type CSSProperties } from "react";

export default function WinkfoldTemplatePreview({ compact = false }: { compact?: boolean }) {
  const container = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);
  useEffect(() => {
    const element = container.current;
    if (!compact || !element) return;
    const fit = () => setScale(Math.max(0.1, element.clientWidth / 1440));
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    fit();
    return () => observer.disconnect();
  }, [compact]);
  return <div ref={container} className="winkfold-template-preview" data-compact={compact}
    inert={compact || undefined} aria-hidden={compact || undefined}
    style={{ "--winkfold-preview-scale": scale } as CSSProperties}>
    <iframe title="Winkfold Landing Template" src="/assets/components/winkfold-template.html"
      loading="lazy" allow="clipboard-write" tabIndex={compact ? -1 : undefined} />
  </div>;
}
