import { useEffect, useRef, useState, type CSSProperties } from "react"
import { BoaiAgentTemplate, type BoaiAgentConversation } from "../ui/boai-agent-template"

/** Local sample content only; nothing in this preview calls an AI or app service. */
const previewConversations: readonly BoaiAgentConversation[] = [
  { id: "researcher", name: "研究员", description: "查找资料、梳理事实", avatar: "研", kind: "core" },
  { id: "writer", name: "写手", description: "整理思路、撰写内容", avatar: "写", kind: "core" },
  { id: "workspace", name: "工作空间规划", description: "页面与控件，保持一个清楚的风格。", avatar: "工", messages: [
    { id: "workspace-1", role: "user", content: "帮我梳理一下工作空间的布局。", time: "09:40" },
    { id: "workspace-2", role: "assistant", content: "左侧放会话列表，中间承载当前工作，右侧按需查看资料和详情。\n\n按钮、输入框、标签页与卡片共用同一套 Soft 样式，切换明亮和深色时也保持一致。", time: "09:41" },
  ] },
  { id: "notes", name: "阅读笔记", description: "整理想法，留下值得回看的内容。", avatar: "读", messages: [] },
]

export default function BoaiAgentTemplatePreview({ compact = false }: { compact?: boolean }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(.35)
  useEffect(() => {
    if (!compact || !frameRef.current) return
    const frame = frameRef.current
    const measure = () => setScale(Math.max(.1, Math.min(frame.getBoundingClientRect().width / 1080, 260 / 640)))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(frame)
    return () => observer.disconnect()
  }, [compact])

  return <div ref={frameRef} className="boai-agent-template-preview" data-compact={compact} inert={compact || undefined} aria-hidden={compact || undefined} style={{ "--boai-agent-preview-scale": scale } as CSSProperties}>
    {compact ? <div className="boai-agent-template-preview-canvas"><BoaiAgentTemplate conversations={previewConversations} initialConversationId="workspace" sidebarWidth={232} detailWidth={300} responsive /></div> : <BoaiAgentTemplate conversations={previewConversations} initialConversationId="workspace" sidebarWidth={232} detailWidth={300} responsive />}
  </div>
}
