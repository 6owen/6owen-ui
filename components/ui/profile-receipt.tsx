"use client"

import * as React from "react"
import { Button } from "@base-ui/react/button"
import { cn } from "../lib/utils"
import "./profile-receipt.css"

export interface ProfileReceiptProps extends React.ComponentPropsWithoutRef<"article"> {
  heading?: React.ReactNode
  date?: React.ReactNode
  image?: { src: string; alt: string }
  bio?: React.ReactNode
  items?: { label: string; value: React.ReactNode }[]
  links?: { label: string; handle?: string; href: string }[]
  email?: string
}

/** Original perforated profile receipt, extracted from the original reference portfolio. */
export const ProfileReceipt = React.forwardRef<HTMLElement, ProfileReceiptProps>(function ProfileReceipt(
  { heading = "About me", date, image, bio, items = [], links = [], email, children, className, ...props }, ref,
) {
  const [copyStatus, setCopyStatus] = React.useState("")
  async function copyEmail() {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable")
      await navigator.clipboard.writeText(email!)
      setCopyStatus("Copied")
    } catch { setCopyStatus("Could not copy") }
  }
  return <article ref={ref} className={cn("profile-receipt", className)} {...props}>
    <div className="profile-receipt-teeth" aria-hidden="true" />
    <div className="profile-receipt-body">
      <header><strong>{heading}</strong>{date && <span>{date}</span>}</header>
      <hr />
      {(image || bio) && <><section className="profile-receipt-intro">
        {image && <img src={image.src} alt={image.alt} width={248} height={172} draggable={false} />}
        {bio && <p>{bio}</p>}
      </section><hr /></>}
      {items.length > 0 && <><dl>{items.map(({ label, value }, index) => <div key={index}>
        <dt>{label}</dt><span aria-hidden="true" /><dd>{value}</dd>
      </div>)}</dl><hr /></>}
      {children}
      {(links.length > 0 || email) && <footer>{links.map(({ label, handle, href }) => <a key={href} href={href} target="_blank" rel="noreferrer">
        <span aria-hidden="true">→ </span><u>{label}</u>{handle && ` (${handle})`}
      </a>)}{email && <><Button onClick={copyEmail}><span aria-hidden="true">→ </span><u>Email</u> (click to copy)</Button>
        <span className="profile-receipt-status" role="status">{copyStatus}</span></>}
      </footer>}
    </div>
    <div className="profile-receipt-teeth profile-receipt-teeth-bottom" aria-hidden="true" />
  </article>
})
