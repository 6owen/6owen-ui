import { useState } from "react"
import { CrommaBubble } from "../ui/cromma-bubble"
import { CrommaAvatar } from "../ui/cromma-avatar"
import avatarStyles from "../ui/cromma-avatar.css"
import styles from "./cromma-bubble-preview.css"

const examples = [
  { name: "Maya", title: "Connect with people", src: "assets/avatars/avatar-2.webp", bot: false, messages: [
    { own: false, text: "I’ll keep the layout and tighten the spacing." },
    { own: true, text: "Can you send a mobile version with it?" },
    { own: false, text: "Yes — both sizes will be ready for our review." },
  ] },
  { name: "Make apps", title: "Make apps", src: "assets/cromma-network/avatar-robot.svg", bot: true, messages: [
    { own: true, text: "Group deliveries by time and flag low stock." },
    { own: false, text: "I’ll put delivery windows and stock warnings beside each order." },
  ] },
  { name: "Kuta", title: "AI teammates", src: "assets/cromma-network/avatar-robot.svg", bot: true, messages: [
    { own: false, text: "Yes, on Tuesday — Ben forwarded it. Two changes. Grace put them into this week; Tom owns them." },
    { own: true, text: "What should I focus on before Friday?" },
  ] },
]

export default function CrommaBubblePreview({ compact = false }: { compact?: boolean }) {
  const [tail, setTail] = useState(true)
  return <div className={`cromma-bubble-demo${compact ? " compact" : ""}`}>
    <style>{styles}{avatarStyles.replace(/@import[^;]+;/g, "")}</style>
    <div className="cromma-bubble-examples">
      {examples.map(example => <section className="cromma-bubble-example" key={example.name} aria-label={example.title}>
        <div className="cromma-bubble-example-header"><CrommaAvatar src={example.src} name={example.name} kind={example.bot ? "bot" : "person"} size={24} /><span>{example.name}<small>Interface example</small></span></div>
        <div className="cromma-bubble-example-messages">{example.messages.map((message, index) => <div className="cromma-bubble-example-line" data-own={message.own} key={index}><CrommaBubble side={message.own ? "outgoing" : "incoming"} tail={tail}>{message.text}</CrommaBubble></div>)}</div>
        <p className="cromma-bubble-example-footer">{example.title}</p>
      </section>)}
    </div>
    {!compact && <label className="cromma-bubble-demo-control"><input type="checkbox" checked={tail} onChange={event => setTail(event.target.checked)} />Show tails</label>}
  </div>
}
