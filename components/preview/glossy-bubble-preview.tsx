import { useState } from "react"
import { GlossyBubble } from "../ui/glossy-bubble"
import { GlassAvatar } from "../ui/glass-avatar"
import avatarStyles from "../ui/glass-avatar.css"
import styles from "./glossy-bubble-preview.css"

const examples = [
  { name: "Maya", title: "Connect with people", src: "assets/avatars/avatar-2.webp", bot: false, messages: [
    { own: false, text: "I’ll keep the layout and tighten the spacing." },
    { own: true, text: "Can you send a mobile version with it?" },
    { own: false, text: "Yes — both sizes will be ready for our review." },
  ] },
  { name: "Make apps", title: "Make apps", src: "assets/glossy-chat/avatar-robot.svg", bot: true, messages: [
    { own: true, text: "Group deliveries by time and flag low stock." },
    { own: false, text: "I’ll put delivery windows and stock warnings beside each order." },
  ] },
  { name: "Kuta", title: "AI teammates", src: "assets/glossy-chat/avatar-robot.svg", bot: true, messages: [
    { own: false, text: "Yes, on Tuesday — Ben forwarded it. Two changes. Grace put them into this week; Tom owns them." },
    { own: true, text: "What should I focus on before Friday?" },
  ] },
]

export default function GlossyBubblePreview({ compact = false }: { compact?: boolean }) {
  const [tail, setTail] = useState(true)
  return <div className={`glossy-bubble-demo${compact ? " compact" : ""}`}>
    <style>{styles}{avatarStyles.replace(/@import[^;]+;/g, "")}</style>
    <div className="glossy-bubble-examples">
      {examples.map(example => <section className="glossy-bubble-example" key={example.name} aria-label={example.title}>
        <div className="glossy-bubble-example-header"><GlassAvatar src={example.src} name={example.name} kind={example.bot ? "bot" : "person"} size={24} /><span>{example.name}<small>Interface example</small></span></div>
        <div className="glossy-bubble-example-messages">{example.messages.map((message, index) => <div className="glossy-bubble-example-line" data-own={message.own} key={index}><GlossyBubble side={message.own ? "outgoing" : "incoming"} tail={tail}>{message.text}</GlossyBubble></div>)}</div>
        <p className="glossy-bubble-example-footer">{example.title}</p>
      </section>)}
    </div>
    {!compact && <label className="glossy-bubble-demo-control"><input type="checkbox" checked={tail} onChange={event => setTail(event.target.checked)} />Show tails</label>}
  </div>
}
