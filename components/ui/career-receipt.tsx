import * as React from "react"
import { cn } from "../lib/utils"
import "./career-receipt.css"

export type CareerReceiptRow = {
  type: "work" | "study" | "hatch"
  /** Decimal years: May 2023 is 2023 + 4 / 12. */
  start: number
  end: number
  title?: React.ReactNode
  company?: string
  href?: string
  logo?: string
  description?: React.ReactNode
}
export interface CareerReceiptProps extends React.ComponentPropsWithoutRef<"article"> {
  heading?: React.ReactNode
  summary?: React.ReactNode
  rows: CareerReceiptRow[]
  locale?: string
  pixelsPerYear?: number
}
function formatDate(value: number, locale: string) {
  return new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" })
    .format(new Date(Date.UTC(Math.floor(value), Math.min(11, Math.round((value % 1) * 12)), 1)))
}

/** Original punched, clipped-corner career ticket. Rows run newest to oldest. */
export const CareerReceipt = React.forwardRef<HTMLElement, CareerReceiptProps>(function CareerReceipt(
  { heading = "Career card", summary, rows, locale = "en", pixelsPerYear = 54, className, ...props }, ref,
) {
  const ordered = rows.filter(row => Number.isFinite(row.start) && Number.isFinite(row.end) && row.end > row.start)
    .sort((a, b) => b.end - a.end)
  const top = ordered[0]?.end ?? 0
  const bottom = Math.min(...ordered.map(row => row.start), top)
  const unit = Math.max(1, pixelsPerYear)
  const height = Math.max(0, (top - bottom) * unit)
  const years = Array.from({ length: Math.max(0, Math.floor(top) - Math.ceil(bottom) + 1) }, (_, i) => Math.floor(top) - i)
  return <article ref={ref} className={cn("career-receipt", className)} {...props}>
    <header><h2>{heading}</h2>{summary && <p>{summary}</p>}</header>
    {ordered.length > 0 && <div className="career-receipt-timeline" style={{ height }}>
      <aside aria-hidden="true">{years.map(year => <span key={year} style={{ top: (top - year) * unit }}>{year}<i /></span>)}</aside>
      <div className="career-receipt-rows">{ordered.map((row, index) => <section key={index}
        className={`career-receipt-row career-receipt-${row.type}`}
        style={{ top: (top - row.end) * unit, height: (row.end - row.start) * unit }}
        aria-hidden={row.type === "hatch" ? true : undefined}>
        {row.logo && <img src={row.logo} alt="" draggable={false} />}
        {row.title && <h3>{row.type === "study" && <svg aria-hidden="true" width="16" height="16" viewBox="0 0 256 256" fill="currentColor"><path d="M226.53,56.41l-96-32a8,8,0,0,0-5.06,0l-96,32A8,8,0,0,0,24,64v80a8,8,0,0,0,16,0V75.1L73.59,86.29a64,64,0,0,0,20.65,88.05c-18,7.06-33.56,19.83-44.94,37.29a8,8,0,1,0,13.4,8.74C77.77,197.25,101.57,184,128,184s50.23,13.25,65.3,36.37a8,8,0,0,0,13.4-8.74c-11.38-17.46-27-30.23-44.94-37.29a64,64,0,0,0,20.65-88l44.12-14.7a8,8,0,0,0,0-15.18ZM176,120A48,48,0,1,1,89.35,91.55l36.12,12a8,8,0,0,0,5.06,0l36.12-12A47.89,47.89,0,0,1,176,120Z" /></svg>}{row.title}</h3>}
        {row.type === "work" && <p>{row.href ? <a href={row.href} target="_blank" rel="noreferrer">{row.company}</a> : <span>{row.company}</span>}<span className="career-receipt-slash">/</span>{formatDate(row.start, locale)} – {formatDate(row.end, locale)}</p>}
        {row.description && <p>{row.description}</p>}
      </section>)}</div>
    </div>}
  </article>
})
