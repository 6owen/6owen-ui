import { useState } from "react"
import { Field } from "@base-ui/react/field"
import { cn } from "../lib/utils"
import { BorderCard, BorderCardContent, BorderCardFooter, BorderCardButton } from "../ui/border-card"

export default function BorderCardPreview({ compact = false }: { compact?: boolean }) {
  const [feedback, setFeedback] = useState("")
  const [previewed, setPreviewed] = useState(false)

  return <div className={cn("demo border-card-demo", compact && "compact")}>
    <style>{`
      .border-card-demo { display: flex; min-height: 400px; flex-direction: column; justify-content: center; align-items: center; gap: 24px; padding: 36px 24px; }
      .border-card-demo > .border-card { max-width: 364px; }
      .border-card-demo .border-card-feedback { display: block; width: 100%; height: 108px; resize: none; border: 0; padding: 0; background: transparent; color: var(--border-card-text); font: inherit; font-size: 14px; line-height: 1.5; outline: none; }
      .border-card-demo .border-card-feedback::placeholder { color: var(--border-card-muted); opacity: .75; }
      .border-card-demo .border-card-feedback:focus-visible { outline: 1px solid var(--border-card-focus); outline-offset: 5px; border-radius: 3px; }
      .border-card-demo .border-card-preview-status { font-size: 12px; color: var(--border-card-muted); }
      .border-card-demo .border-card-usage { width: 100%; max-width: 480px; margin: 0; padding: 14px; border-radius: 10px; background: #8881; font-size: 11px; white-space: pre-wrap; overflow-wrap: anywhere; }
      .border-card-demo.compact { min-height: 260px; padding: 22px; }
      .compact .border-card-feedback { height: 100px; }
      .compact .border-card-button { width: 84px; }
      @media(max-width:540px) { .border-card-demo { padding: 24px 16px; } }
    `}</style>
    <BorderCard topDetail>
      <form onSubmit={event => { event.preventDefault(); if (feedback.trim()) setPreviewed(true) }}>
        <BorderCardContent>
          <Field.Root>
            <Field.Label className="sr-only">Feedback</Field.Label>
            <Field.Control render={<textarea />} className="border-card-feedback" name="feedback" placeholder="Feedback" required readOnly={compact} tabIndex={compact ? -1 : undefined} value={feedback} onChange={event => { setFeedback(event.target.value); setPreviewed(false) }} />
          </Field.Root>
        </BorderCardContent>
        <BorderCardFooter>
          {previewed && <span role="status" className="border-card-preview-status">Preview complete</span>}
          <BorderCardButton type="submit" className="ml-auto" tabIndex={compact ? -1 : undefined}>Submit</BorderCardButton>
        </BorderCardFooter>
      </form>
    </BorderCard>
    {!compact && <pre className="border-card-usage"><code>{`<BorderCard topDetail>
  <BorderCardContent>…</BorderCardContent>
  <BorderCardFooter>…</BorderCardFooter>
</BorderCard>`}</code></pre>}
  </div>
}
