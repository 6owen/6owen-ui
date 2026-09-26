import { useMemo, useState } from "react"
import {
  AssistantRuntimeProvider, ThreadPrimitive, useLocalRuntime, useAuiState,
  CompositeAttachmentAdapter, SimpleImageAttachmentAdapter, SimpleTextAttachmentAdapter,
  type ChatModelAdapter,
} from "@assistant-ui/react"
import { CrommaComposer } from "../ui/cromma-composer"

function DemoStatus() {
  const running = useAuiState(s => s.thread.isRunning)
  const messages = useAuiState(s => s.thread.messages)
  const response = [...messages].reverse().find(message => message.role === "assistant")
  return <p className="composer-demo-status" role="status">{running ? "正在演示发送，可点击停止。" : response?.content.flatMap(part => part.type === "text" ? [part.text] : []).join("") || "本地交互演示 · 支持图片和文本附件 · 不连接 AI 服务"}</p>
}

export default function CrommaComposerPreview({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState("personal")
  const adapter = useMemo<ChatModelAdapter>(() => ({
    async run({ abortSignal }) {
      await new Promise<void>((resolve, reject) => {
        if (abortSignal.aborted) return reject(abortSignal.reason)
        const onAbort = () => { clearTimeout(timer); reject(abortSignal.reason) }
        const timer = setTimeout(() => { abortSignal.removeEventListener("abort", onAbort); resolve() }, 1400)
        abortSignal.addEventListener("abort", onAbort, { once: true })
      })
      return { content: [{ type: "text", text: `本地演示已接收${mode === "personal" ? "个人" : "团队"}制作请求。可以继续输入。` }] }
    },
  }), [mode])
  const attachments = useMemo(() => new CompositeAttachmentAdapter([new SimpleImageAttachmentAdapter(), new SimpleTextAttachmentAdapter()]), [])
  const runtime = useLocalRuntime(adapter, { adapters: { attachments } })
  return <AssistantRuntimeProvider runtime={runtime}>
    <ThreadPrimitive.Root className={compact ? "composer-demo composer-demo-compact" : "composer-demo"}>
      {!compact && <h2 className="composer-demo-heading">您的生活和事业围绕哪方面展开？</h2>}
      <CrommaComposer mode={mode} onModeChange={setMode} />
      {!compact && <DemoStatus />}
    </ThreadPrimitive.Root>
    <style>{`.composer-demo{padding:48px 32px 36px;max-width:660px;margin:auto;width:100%;box-sizing:border-box}.composer-demo-heading{font-size:clamp(18px,3vw,24px);font-weight:400;line-height:1.5;text-align:center;color:inherit;opacity:.62;margin:0 0 30px}.composer-demo-status{font-size:12px;line-height:1.6;text-align:center;opacity:.5;margin:32px 0 0}.composer-demo-compact{padding:20px 12px}.composer-demo-compact .cromma-composer-surface{border-radius:32px}.composer-demo-compact .cromma-composer-input{font-size:13px}@media(max-width:540px){.composer-demo{padding:32px 16px}.composer-demo-compact{padding:20px 12px}.composer-demo-heading{font-size:18px}}`}</style>
  </AssistantRuntimeProvider>
}
