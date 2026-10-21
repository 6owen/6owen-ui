"use client"

import { type CSSProperties, type HTMLAttributes } from "react"
import { glassPhoneAssets as art } from "./glass-phone-assets"
import "./glass-phone-mockup.css"

export interface GlassPhoneWidget {
  src: string
  alt: string
  title?: string
  subtitle?: string
}

export interface GlassPhoneThread {
  title: string
  message: string
  time: string
  iconSrc?: string
  unread?: boolean
}

export interface GlassPhoneProfile {
  id: string
  name: string
  avatarSrc?: string
  widgets: readonly GlassPhoneWidget[]
  threads: readonly GlassPhoneThread[]
}

export interface GlassPhoneMockupProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  profile?: GlassPhoneProfile
  brand?: string
  /** Width of the phone in CSS pixels. */
  phoneWidth?: number
}

export const glassPhoneProfile: GlassPhoneProfile = {
  id: "alex",
  name: "Alex",
  avatarSrc: art.portrait,
  widgets: [
    { src: art.village, alt: "Colorful coastal village", title: "Coastal notes", subtitle: "Liguria, Italy" },
    { src: art.focus, alt: "Focus timer showing 67 minutes" },
    { src: art.music, alt: "Sunday music mix" },
    { src: art.architecture, alt: "Modern geometric building", title: "Design finds", subtitle: "New collection" },
    { src: art.ocean, alt: "Ocean waves", title: "Blue hour", subtitle: "Take a breath" },
    { src: art.weather, alt: "Evening weather forecast" },
  ],
  threads: [
    { title: "Weekend away", message: "Let's take the coastal train.", time: "2m", iconSrc: art.village, unread: true },
    { title: "Studio notes", message: "The new layout looks great.", time: "18m", iconSrc: art.architecture },
    { title: "Sunday playlist", message: "Added a few favorites for you.", time: "1h", iconSrc: art.music },
    { title: "Evening walk", message: "Meet by the water at six?", time: "3h", iconSrc: art.ocean },
    { title: "A little progress", message: "You made time to focus today.", time: "5h", iconSrc: art.focus },
  ],
}

function BrandMark({ brand }: { brand: string }) {
  return <span className="glass-phone-mark">{brand}</span>
}

function Phone({ profile, brand }: { profile: GlassPhoneProfile; brand: string }) {
  return <span className="glass-phone-device" aria-hidden="true">
    <span className="glass-phone-screen">
      <span className="glass-phone-head"><BrandMark brand={brand} />
        <span className="glass-phone-avatar">{profile.avatarSrc && <img src={profile.avatarSrc} alt="" draggable={false} />}</span>
      </span>
      <span className="glass-phone-body">
        <span className="glass-phone-widgets">{profile.widgets.map((widget, index) =>
          <span className="glass-phone-widget" key={`${widget.src}-${index}`}>
            <img src={widget.src} alt="" draggable={false} />
            {widget.title && <span className="glass-phone-widget-copy"><b>{widget.title}</b>{widget.subtitle && <span>{widget.subtitle}</span>}</span>}
          </span>)}</span>
        <span className="glass-phone-threads">{profile.threads.map((thread, index) =>
          <span className={`glass-phone-thread${thread.unread ? " is-unread" : ""}`} key={`${thread.title}-${index}`}>
            <span className="glass-phone-thread-icon">{thread.iconSrc && <img src={thread.iconSrc} alt="" draggable={false} />}</span>
            <span className="glass-phone-thread-copy"><b>{thread.title}</b><span>{thread.message}</span></span>
            <span className="glass-phone-thread-time">{thread.unread && <i />}{thread.time}</span>
          </span>)}</span>
      </span>
    </span>
    <span className="glass-phone-rim" />
    <span className="glass-phone-island" />
  </span>
}

/** A self-contained, single-phone glass mockup inspired by wabi.ai. */
export function GlassPhoneMockup({
  profile = glassPhoneProfile, brand = "atlas", phoneWidth = 320,
  className = "", style, ...props
}: GlassPhoneMockupProps) {
  const width = Number.isFinite(phoneWidth) ? Math.min(440, Math.max(110, phoneWidth)) : 320

  return <div {...props} className={`glass-phone-mockup ${className}`.trim()}
    style={{ ...style, "--glass-phone-width": `${width}px` } as CSSProperties}
    role="img" aria-label={`${profile.name}'s glass phone home screen`}>
    <Phone profile={profile} brand={brand} />
  </div>
}

export default GlassPhoneMockup
