"use client"

import { useEffect, useId, useRef, useState, type ComponentPropsWithRef, type CSSProperties, type ReactNode } from "react"
import "./boai-agent-template.css"

/**
 * BoAI Agent's shared Soft skin and desktop layout, extracted without its
 * Electron bridge, stores, business data or AI services. Source of truth:
 * src/shared/appearance/index.ts, renderer/styles/{colors,legacy,group-chat}.css
 * and renderer/components/ui/skin.css in boai/boai-agent.
 * All styling and theme tokens are scoped to .boai-agent-template.
 */
export type BoaiAgentTheme = "auto" | "light" | "dark"
export type BoaiAgentPage = "dashboard" | "conversations" | "schedules" | "library" | "settings"

const classes = (...values: (string | undefined | false)[]) => values.filter(Boolean).join(" ")

export type BoaiAgentIconName = "dashboard" | "chat" | "clock" | "library" | "settings" | "help" | "search" | "plus" | "chevron" | "left" | "right" | "sidebar" | "detail" | "folder" | "file" | "send" | "more" | "close" | "check" | "users" | "sun" | "sparkles"

/** Small, locally drawn line icons; no icon font or external asset is required. */
export function BoaiAgentIcon({ name, ...props }: ComponentPropsWithRef<"svg"> & { name: BoaiAgentIconName }) {
  const paths: Record<BoaiAgentIconName, ReactNode> = {
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    chat: <><path d="m3 10 9-7 9 7" /><path d="M5 9v12h14V9M10 21v-8h4v8" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 3" /></>,
    library: <><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M12 4v16M15 8h3M15 12h3" /></>,
    settings: <><path d="m10 3-.6 2.2-2 .9-2-.7L3.5 9l1.7 1.5v3L3.5 15l1.9 3.6 2-.7 2 .9L10 21h4l.6-2.2 2-.9 2 .7 1.9-3.6-1.7-1.5v-3L20.5 9l-1.9-3.6-2 .7-2-.9L14 3Z" /><circle cx="12" cy="12" r="3" /></>,
    help: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4M12 17h.01" /></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    chevron: <path d="m9 5 7 7-7 7" />,
    left: <path d="m10 5-7 7 7 7M3 12h18" />,
    right: <path d="m14 5 7 7-7 7M3 12h18" />,
    sidebar: <><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M9 4v16m4-12 4 4-4 4M11 12h6" /></>,
    detail: <><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M15 4v16m-4-12-4 4 4 4M7 12h6" /></>,
    folder: <><path d="M3 7V5h6l2 2h10v14H3Z" /><path d="M8 7V4h4l2 3M12 10v7m-3-3 3 3 3-3" /></>,
    file: <><path d="M5 3h9l5 5v13H5Z" /><path d="M14 3v5h5M9 12h6M9 16h6" /></>,
    send: <path d="M12 20V4m-7 7 7-7 7 7" />,
    more: <><circle cx="5" cy="12" r=".8" /><circle cx="12" cy="12" r=".8" /><circle cx="19" cy="12" r=".8" /></>,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    check: <path d="m5 12 4 4L19 6" />,
    users: <><circle cx="9" cy="7" r="3" /><path d="M3 20v-3a6 6 0 0 1 12 0v3M17 4a3 3 0 0 1 0 6M18 14a4 4 0 0 1 3 4v2" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2m-17-7 1.5 1.5M17.5 17.5 19 19m0-14-1.5 1.5M6.5 17.5 5 19" /></>,
    sparkles: <><path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4Z" /><path d="m20 2 .6 1.4L22 4l-1.4.6L20 6l-.6-1.4L18 4l1.4-.6Z" /></>,
  }
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>
}

export interface BoaiAgentButtonProps extends ComponentPropsWithRef<"button"> {
  variant?: "primary" | "secondary" | "ink" | "outline" | "ghost" | "destructive"
  size?: "xs" | "sm" | "default" | "lg" | "icon" | "icon-sm" | "icon-xs"
  round?: boolean
}
export function BoaiAgentButton({ className, variant = "secondary", size = "default", round = false, type = "button", ...props }: BoaiAgentButtonProps) {
  return <button {...props} type={type} className={classes("boai-agent-button", className)} data-variant={variant} data-size={size} data-round={round || undefined} />
}

export function BoaiAgentCard({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div {...props} className={classes("boai-agent-card", className)} />
}
export function BoaiAgentInput({ className, ...props }: ComponentPropsWithRef<"input">) {
  return <input {...props} className={classes("boai-agent-input", className)} />
}
export function BoaiAgentTextarea({ className, ...props }: ComponentPropsWithRef<"textarea">) {
  return <textarea {...props} className={classes("boai-agent-input boai-agent-textarea", className)} />
}
/** Native select behavior with the source's outlined Soft button skin. */
export function BoaiAgentSelect({ className, children, ...props }: ComponentPropsWithRef<"select">) {
  return <span className={classes("boai-agent-select", className)}><select {...props}>{children}</select><BoaiAgentIcon name="chevron" /></span>
}
export function BoaiAgentToggle({ className, ...props }: Omit<ComponentPropsWithRef<"input">, "type">) {
  return <span className={classes("boai-agent-toggle", className)}><input {...props} type="checkbox" role="switch" /><span aria-hidden="true" /></span>
}
export function BoaiAgentSeparator({ className, orientation = "horizontal", ...props }: ComponentPropsWithRef<"div"> & { orientation?: "horizontal" | "vertical" }) {
  return <div {...props} role="separator" aria-orientation={orientation} data-orientation={orientation} className={classes("boai-agent-separator", className)} />
}

export interface BoaiAgentTabItem { value: string; label: ReactNode; content?: ReactNode; disabled?: boolean }
export interface BoaiAgentTabsProps extends Omit<ComponentPropsWithRef<"div">, "onChange"> {
  items: readonly BoaiAgentTabItem[]
  value: string
  onValueChange: (value: string) => void
  variant?: "soft" | "line" | "window"
  label?: string
}
/** Controlled tabs with arrow/Home/End navigation and linked tab panels. */
export function BoaiAgentTabs({ items, value, onValueChange, variant = "soft", label = "标签页", className, ...props }: BoaiAgentTabsProps) {
  const id = useId()
  const hasPanels = items.some(item => item.content !== undefined)
  return <div {...props} className={classes("boai-agent-tabs", className)} data-variant={variant}>
    <div className="boai-agent-tabs-list" role="tablist" aria-label={label} onKeyDown={event => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return
      const enabled = items.filter(item => !item.disabled)
      if (!enabled.length) return
      event.preventDefault()
      const index = enabled.findIndex(item => item.value === value)
      const next = event.key === "Home" ? enabled[0] : event.key === "End" ? enabled.at(-1)! : enabled[(index + (event.key === "ArrowRight" ? 1 : -1) + enabled.length) % enabled.length]
      onValueChange(next.value)
      const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")
      buttons[items.findIndex(item => item.value === next.value)]?.focus()
    }}>
      {items.map((item, index) => <button type="button" key={item.value} id={`${id}-tab-${index}`} role="tab" aria-selected={value === item.value} aria-controls={hasPanels ? `${id}-panel-${index}` : undefined} tabIndex={value === item.value ? 0 : -1} disabled={item.disabled} className="boai-agent-tabs-trigger" onClick={() => onValueChange(item.value)}>{item.label}</button>)}
    </div>
    {hasPanels && items.map((item, index) => <div key={item.value} id={`${id}-panel-${index}`} role="tabpanel" aria-labelledby={`${id}-tab-${index}`} tabIndex={0} hidden={value !== item.value} className="boai-agent-tabs-panel">{item.content}</div>)}
  </div>
}

export interface BoaiAgentShellProps extends ComponentPropsWithRef<"section"> {
  /** auto follows an ancestor .dark / [data-theme=dark]; defaults to light. */
  theme?: BoaiAgentTheme
  rail?: ReactNode
  toolbar?: ReactNode
  sidebar?: ReactNode
  detail?: ReactNode
  /** The right column's tabs align with the detail body in the global toolbar. */
  detailToolbar?: ReactNode
  sidebarWidth?: number | string
  detailWidth?: number | string
  /** Opt in to web overlays on small containers; desktop geometry stays fixed by default. */
  responsive?: boolean
}
/** Reusable desktop frame. Slots accept your own content and shared primitives. */
export function BoaiAgentShell({ theme = "auto", rail, toolbar, sidebar, detail, detailToolbar, sidebarWidth = 312, detailWidth = 360, responsive = false, className, style, children, ...props }: BoaiAgentShellProps) {
  const length = (value: string | number) => typeof value === "number" ? `${value}px` : value
  return <section {...props} data-boai-theme={theme} data-boai-responsive={responsive || undefined} className={classes("boai-agent-template", className)} style={{ "--boai-agent-list-width": length(sidebarWidth), "--boai-agent-detail-width": length(detailWidth), ...style } as CSSProperties}>
    <div className="boai-agent-toolbar"><div className="boai-agent-toolbar-main">{toolbar}</div>{detail && detailToolbar && <div className="boai-agent-toolbar-detail">{detailToolbar}</div>}</div>
    <div className="boai-agent-body">
      {rail && <nav className="boai-agent-rail" aria-label="工作空间导航">{rail}</nav>}
      <div className="boai-agent-frame">
        {sidebar}
        <div className="boai-agent-content-main">{children}</div>
        {detail}
      </div>
    </div>
  </section>
}
export function BoaiAgentSidebar({ className, ...props }: ComponentPropsWithRef<"aside">) {
  return <aside {...props} className={classes("boai-agent-sidebar", className)} />
}
export function BoaiAgentContent({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div {...props} className={classes("boai-agent-content", className)} />
}
export function BoaiAgentDetail({ className, ...props }: ComponentPropsWithRef<"aside">) {
  return <aside {...props} className={classes("boai-agent-detail", className)} />
}

export interface BoaiAgentMessage { id: string; role: "assistant" | "user"; content: string; time?: string }
export interface BoaiAgentConversation {
  id: string
  name: string
  description: string
  avatar?: string
  kind?: "core" | "conversation"
  messages?: readonly BoaiAgentMessage[]
}
export const boaiAgentConversations: readonly BoaiAgentConversation[] = [
  { id: "researcher", name: "研究员", description: "查找资料、梳理事实", avatar: "研", kind: "core", messages: [] },
  { id: "writer", name: "写手", description: "整理思路、撰写内容", avatar: "写", kind: "core", messages: [] },
  { id: "planning", name: "产品规划", description: "下一步，从一个清楚的想法开始。", avatar: "产", kind: "conversation", messages: [
    { id: "planning-1", role: "user", content: "帮我整理一下工作空间的页面布局。", time: "09:40" },
    { id: "planning-2", role: "assistant", content: "可以把工作空间分成三个区域：左侧会话列表、中间工作内容，以及按需打开的右侧详情。\n\n页面和控件共用同一套 Soft 样式，切换明亮或深色时也保持一致。", time: "09:41" },
  ] },
]

export interface BoaiAgentTemplateProps extends Omit<BoaiAgentShellProps, "rail" | "toolbar" | "sidebar" | "detail" | "detailToolbar" | "children"> {
  brandName?: string
  conversations?: readonly BoaiAgentConversation[]
  initialConversationId?: string
  initialPage?: BoaiAgentPage
  initialDetailsOpen?: boolean
  /** Optional dashboard page and its sidebar navigation. */
  dashboard?: ReactNode
  dashboardSidebar?: ReactNode
  /** Replace the appearance controls while retaining the shared settings layout. */
  appearanceSettings?: ReactNode
  /** Optional integration hook. The included conversation remains a local demo. */
  onMessageSend?: (message: string, conversation: BoaiAgentConversation) => void
  onPageChange?: (page: BoaiAgentPage) => void
}

const pageNames: Record<BoaiAgentPage, string> = { dashboard: "Dashboard", conversations: "会话", schedules: "日程", library: "资料库", settings: "设置" }

/**
 * Ready-to-use local workspace demonstrating the extracted layout and skin.
 * Navigation, filtering, messages, detail tabs and settings are editable;
 * replace this convenience component with Shell slots for production content.
 */
export function BoaiAgentTemplate({ brandName = "BoAI", conversations = boaiAgentConversations, initialConversationId, initialPage = "conversations", initialDetailsOpen = false, theme = "auto", appearanceSettings, dashboard, dashboardSidebar, onMessageSend, onPageChange, ...props }: BoaiAgentTemplateProps) {
  const [page, setPage] = useState<BoaiAgentPage>(initialPage)
  const [activeId, setActiveId] = useState(initialConversationId ?? conversations[0]?.id ?? "")
  const [query, setQuery] = useState("")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [detailsOpen, setDetailsOpen] = useState(initialDetailsOpen)
  const [detailTab, setDetailTab] = useState("overview")
  const [localTheme, setLocalTheme] = useState(theme)
  const [draftsById, setDraftsById] = useState<Record<string, string>>({})
  const [messagesById, setMessagesById] = useState<Record<string, readonly BoaiAgentMessage[]>>({})
  const [extraConversations, setExtraConversations] = useState<BoaiAgentConversation[]>([])
  const [menuOpen, setMenuOpen] = useState(false)
  const [workspaceName, setWorkspaceName] = useState("本地工作空间")
  const [notifications, setNotifications] = useState(true)
  const [scheduled, setScheduled] = useState(true)
  const [model, setModel] = useState("BoAI")
  const [attachments, setAttachments] = useState<string[]>([])
  const [history, setHistory] = useState<BoaiAgentPage[]>([initialPage])
  const [historyIndex, setHistoryIndex] = useState(0)
  const messageListRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const id = useId()
  const allConversations = [...conversations, ...extraConversations]
  const active = allConversations.find(item => item.id === activeId) ?? allConversations[0]
  const draft = active ? draftsById[active.id] ?? "" : ""
  const setDraft = (value: string) => { if (active) setDraftsById(items => ({ ...items, [active.id]: value })) }
  const messages = active ? messagesById[active.id] ?? active.messages ?? [] : []
  const filtered = allConversations.filter(item => `${item.name} ${item.description}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()))

  useEffect(() => { setLocalTheme(theme) }, [theme])
  useEffect(() => { messageListRef.current?.scrollTo?.({ top: messageListRef.current.scrollHeight }) }, [messages.length, activeId])

  const navigate = (next: BoaiAgentPage) => {
    if (next === page) return
    setPage(next); onPageChange?.(next); setMenuOpen(false)
    const nextHistory = [...history.slice(0, historyIndex + 1), next]
    setHistory(nextHistory); setHistoryIndex(nextHistory.length - 1)
  }
  const stepHistory = (step: number) => {
    const index = historyIndex + step
    if (!history[index]) return
    setHistoryIndex(index); setPage(history[index]); onPageChange?.(history[index])
  }
  const newConversation = () => {
    const item: BoaiAgentConversation = { id: `conversation-${Date.now()}-${extraConversations.length}`, name: "新会话", description: "从一个想法开始", avatar: "新", kind: "conversation", messages: [] }
    setExtraConversations(items => [...items, item]); setActiveId(item.id); setQuery(""); navigate("conversations")
  }
  const send = () => {
    const content = draft.trim()
    if (!content || !active) return
    const stamp = new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })
    const key = `${Date.now()}-${messages.length}`
    setMessagesById(items => ({ ...items, [active.id]: [...messages, { id: `${key}-user`, role: "user", content, time: stamp }, { id: `${key}-assistant`, role: "assistant", content: "已添加到本地演示会话。你可以继续输入、切换页面，或在右侧查看工作空间详情。", time: stamp }] }))
    setDraft(""); onMessageSend?.(content, active)
  }
  const showDetails = (tab = "overview") => { setDetailTab(tab); setDetailsOpen(true) }

  const overview = <div className="boai-agent-detail-section">
    <div className="boai-agent-detail-heading"><span className="boai-agent-avatar" data-tone="green">{active?.avatar ?? "B"}</span><div><h3>{active?.name ?? brandName}</h3><p>{active?.description ?? "统一的工作空间"}</p></div></div>
    <h4>工作空间</h4><BoaiAgentCard className="boai-agent-facts"><div><span>名称</span><strong>{workspaceName}</strong></div><div><span>显示模式</span><strong>{{ auto: "跟随界面", light: "明亮", dark: "深色" }[localTheme]}</strong></div><div><span>本地记录</span><strong>{messages.length} 条</strong></div></BoaiAgentCard>
    <h4>页面布局</h4><p>导航栏、会话列表和内容区共享一套样式。详情区按需打开，保持当前工作内容可见。</p>
    <BoaiAgentButton variant="outline" onClick={() => navigate("settings")}><BoaiAgentIcon name="settings" />打开设置</BoaiAgentButton>
  </div>
  const files = <div className="boai-agent-detail-section"><h3>资料</h3><p>工作空间中的本地演示资料。</p>{["工作空间说明.md", "界面布局.md", ...attachments].map((name, index) => <BoaiAgentCard className="boai-agent-file" key={`${name}-${index}`}><BoaiAgentIcon name="file" /><div><strong>{name}</strong><small>{index < 2 ? "Markdown 文档" : "本次演示的本地附件"}</small></div></BoaiAgentCard>)}</div>

  const rail = <>
    <div className="boai-agent-rail-group">{dashboard && <BoaiAgentButton variant="ghost" size="icon" className="boai-agent-rail-item" aria-label="Dashboard" title="Dashboard" aria-current={page === "dashboard" ? "page" : undefined} onClick={() => navigate("dashboard")}><BoaiAgentIcon name="dashboard"/></BoaiAgentButton>}{(["conversations", "schedules", "library"] as const).map(name => <BoaiAgentButton key={name} variant="ghost" size="icon" className="boai-agent-rail-item" aria-label={pageNames[name]} title={pageNames[name]} aria-current={page === name ? "page" : undefined} onClick={() => navigate(name)}><BoaiAgentIcon name={name === "conversations" ? "chat" : name === "schedules" ? "clock" : "library"} /></BoaiAgentButton>)}</div>
    <div className="boai-agent-rail-group"><BoaiAgentButton variant="ghost" size="icon" className="boai-agent-rail-item" aria-label="工作空间帮助" title="工作空间帮助" onClick={() => showDetails("overview")}><BoaiAgentIcon name="help" /></BoaiAgentButton><BoaiAgentButton variant="ghost" size="icon" className="boai-agent-rail-item" aria-label="设置" title="设置" aria-current={page === "settings" ? "page" : undefined} onClick={() => navigate("settings")}><BoaiAgentIcon name="settings" /></BoaiAgentButton></div>
  </>
  const toolbar = <>
    <BoaiAgentButton variant="ghost" size="icon-sm" aria-label="后退" disabled={historyIndex === 0} onClick={() => stepHistory(-1)}><BoaiAgentIcon name="left" /></BoaiAgentButton>
    <BoaiAgentButton variant="ghost" size="icon-sm" aria-label="前进" disabled={historyIndex >= history.length - 1} onClick={() => stepHistory(1)}><BoaiAgentIcon name="right" /></BoaiAgentButton>
    <BoaiAgentButton variant="ghost" size="icon-sm" aria-label={sidebarOpen ? "收起侧边栏" : "展开侧边栏"} aria-pressed={sidebarOpen} onClick={() => setSidebarOpen(open => !open)}><BoaiAgentIcon name="sidebar" /></BoaiAgentButton>
    <span className="boai-agent-toolbar-brand">{brandName}</span>
    <BoaiAgentButton variant="ghost" size="icon-sm" className="boai-agent-toolbar-end" aria-label={detailsOpen ? "关闭详情" : "打开详情"} aria-pressed={detailsOpen} onClick={() => setDetailsOpen(open => !open)}><BoaiAgentIcon name="detail" /></BoaiAgentButton>
  </>
  const sidebar = sidebarOpen && <BoaiAgentSidebar>
    <div className="boai-agent-list-heading"><h2>{pageNames[page]}</h2><div>{page === "conversations" && <><BoaiAgentButton variant="ghost" size="icon-xs" aria-label="查看成员" onClick={() => showDetails()}><BoaiAgentIcon name="users" /></BoaiAgentButton><BoaiAgentButton variant="ghost" size="icon-xs" aria-label="新建会话" onClick={newConversation}><BoaiAgentIcon name="plus" /></BoaiAgentButton></>}</div></div>
    {page === "dashboard" ? dashboardSidebar : page === "conversations" ? <>
      <div className="boai-agent-search"><BoaiAgentIcon name="search" /><BoaiAgentInput aria-label="搜索会话名称" placeholder="搜索会话名称" value={query} onChange={event => setQuery(event.target.value)} /></div>
      <div className="boai-agent-conversations">
        {filtered.filter(item => item.kind === "core").map((item, index) => <div key={item.id} className="boai-agent-core-group"><button type="button" className="boai-agent-conversation boai-agent-core-row" aria-pressed={active?.id === item.id} onClick={() => setActiveId(item.id)}><span className="boai-agent-avatar" data-tone={index % 2 ? "amber" : "green"}>{item.avatar ?? item.name.slice(0, 1)}</span><span className="boai-agent-conversation-copy"><strong>{item.name}</strong></span><BoaiAgentIcon name="chevron" className="boai-agent-core-chevron" /></button><button type="button" className="boai-agent-history-item" aria-current={active?.id === item.id ? "page" : undefined} onClick={() => setActiveId(item.id)}>{item.description}</button></div>)}
        {!!filtered.some(item => item.kind !== "core") && <div className="boai-agent-section-label">会话</div>}
        {filtered.filter(item => item.kind !== "core").map(item => <button type="button" key={item.id} className="boai-agent-conversation" aria-pressed={active?.id === item.id} onClick={() => setActiveId(item.id)}><span className="boai-agent-avatar">{item.avatar ?? item.name.slice(0, 1)}</span><span className="boai-agent-conversation-copy"><strong>{item.name}</strong><small>{item.description}</small></span></button>)}
        {!filtered.length && <p className="boai-agent-no-results">没有找到匹配的会话</p>}
      </div>
    </> : <div className="boai-agent-page-subnav">{(page === "settings" ? ["通用", "外观", "通知"] : page === "library" ? ["全部资料", "工作空间文档"] : ["自动化", "运行记录"]).map((name, index) => <button key={name} type="button" aria-current={index === 0 ? "page" : undefined} onClick={event => { if (page === "settings") (event.currentTarget.getRootNode() as Document | ShadowRoot).getElementById(`${id}-settings-${index}`)?.scrollIntoView({ block: "nearest" }); else if (index > 0) showDetails(page === "library" ? "files" : "overview") }}>{name}</button>)}</div>}
  </BoaiAgentSidebar>

  const chat = <BoaiAgentContent className="boai-agent-chat">
    <header className="boai-agent-chat-header"><div><h2>{active?.name ?? "新会话"}</h2><p>{active?.description ?? "从一个想法开始"}</p></div><div className="boai-agent-chat-header-actions"><BoaiAgentButton variant="ghost" size="icon-sm" aria-label="查看会话资料" onClick={() => showDetails("files")}><BoaiAgentIcon name="folder" /></BoaiAgentButton><div className="boai-agent-menu-anchor"><BoaiAgentButton variant="ghost" size="icon-sm" aria-label="会话操作" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}><BoaiAgentIcon name="more" /></BoaiAgentButton>{menuOpen && <div className="boai-agent-menu"><BoaiAgentButton variant="ghost" onClick={() => { showDetails(); setMenuOpen(false) }}>查看详情</BoaiAgentButton><BoaiAgentButton variant="ghost" onClick={() => { if (active) setMessagesById(items => ({ ...items, [active.id]: [] })); setMenuOpen(false) }}>清空演示记录</BoaiAgentButton></div>}</div></div></header>
    <div className="boai-agent-messages" ref={messageListRef} aria-live="polite" aria-relevant="additions">
      {messages.length ? messages.map(message => <div key={message.id} className="boai-agent-message" data-role={message.role}><span className="boai-agent-avatar" data-tone={message.role === "assistant" ? "green" : undefined}>{message.role === "assistant" ? active?.avatar ?? "B" : "我"}</span><div className="boai-agent-message-main"><div className="boai-agent-message-meta"><strong>{message.role === "assistant" ? active?.name : "你"}</strong>{message.time && <time>{message.time}</time>}</div><BoaiAgentCard className="boai-agent-message-card">{message.content}</BoaiAgentCard></div></div>) : <div className="boai-agent-chat-start"><span className="boai-agent-avatar" data-tone="green">{active?.avatar ?? "B"}</span><h3>与{active?.name ?? brandName}聊一聊</h3><p>从日常交流到具体工作，都可以直接提出。</p></div>}
    </div>
    <div className="boai-agent-composer-wrap"><form className="boai-agent-composer" onSubmit={event => { event.preventDefault(); send() }}><textarea aria-label="消息" rows={2} placeholder="说说你想完成什么，也可以简单打个招呼…" value={draft} onChange={event => setDraft(event.target.value)} onKeyDown={event => { if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing && event.keyCode !== 229) { event.preventDefault(); send() } }} /><div className="boai-agent-composer-footer"><div><BoaiAgentButton variant="secondary" size="icon-sm" round aria-label="添加本地附件" onClick={() => fileInputRef.current?.click()}><BoaiAgentIcon name="folder" /></BoaiAgentButton><BoaiAgentSelect aria-label="选择模型" value={model} onChange={event => setModel(event.target.value)}><option>BoAI</option><option>本地模型</option></BoaiAgentSelect></div><BoaiAgentButton variant="primary" size="icon-sm" round type="submit" aria-label="发送消息" disabled={!draft.trim() || !active}><BoaiAgentIcon name="send" /></BoaiAgentButton></div></form><div className="boai-agent-composer-hint"><span>Enter 发送，Shift + Enter 换行</span><button type="button" onClick={() => showDetails()}>{messages.length} 条本地记录<BoaiAgentIcon name="chevron" /></button></div><input ref={fileInputRef} type="file" multiple hidden onChange={event => { const names = Array.from(event.target.files ?? [], file => file.name); setAttachments(items => [...items, ...names]); if (names.length) showDetails("files"); event.target.value = "" }} /></div>
  </BoaiAgentContent>

  const settings = <BoaiAgentContent className="boai-agent-page">
    <header className="boai-agent-page-heading"><h2>设置</h2><p>让工作空间更适合你的日常习惯。</p></header>
    <div className="boai-agent-settings-section" id={`${id}-settings-0`}>
      <h3>通用</h3>
      <BoaiAgentCard className="boai-agent-settings-card">
        <div className="boai-agent-setting-row">
          <label htmlFor={`${id}-name`}><strong>工作空间名称</strong><span>在详情区显示的名称。</span></label>
          <BoaiAgentInput id={`${id}-name`} value={workspaceName} onChange={event => setWorkspaceName(event.target.value)} />
        </div>
        <div className="boai-agent-setting-row">
          <label htmlFor={`${id}-model`}><strong>默认模型</strong><span>新会话使用的模型。</span></label>
          <BoaiAgentSelect id={`${id}-model`} value={model} onChange={event => setModel(event.target.value)}><option>BoAI</option><option>本地模型</option></BoaiAgentSelect>
        </div>
      </BoaiAgentCard>
    </div>
    <div className="boai-agent-settings-section" id={`${id}-settings-1`}>
      <h3>外观</h3>
      <BoaiAgentCard className="boai-agent-settings-card">
        {appearanceSettings ?? <>
        <div className="boai-agent-setting-row">
          <label htmlFor={`${id}-theme`}><strong>显示模式</strong><span>所有页面和控件共用同一套主题。</span></label>
          <BoaiAgentSelect id={`${id}-theme`} value={localTheme} onChange={event => setLocalTheme(event.target.value as BoaiAgentTheme)}><option value="auto">跟随界面</option><option value="light">明亮</option><option value="dark">深色</option></BoaiAgentSelect>
        </div>
        <div className="boai-agent-setting-row">
          <div><strong>控件预览</strong><span>统一的表面、边缘与高光。</span></div>
          <div className="boai-agent-control-samples">
            <BoaiAgentButton size="sm">次要操作</BoaiAgentButton>
            <BoaiAgentButton variant="primary" size="sm" onClick={() => showDetails()}>主要操作</BoaiAgentButton>
            <BoaiAgentButton variant="outline" size="sm" aria-label="切换明暗主题" onClick={() => setLocalTheme(localTheme === "dark" ? "light" : "dark")}><BoaiAgentIcon name="sun" /></BoaiAgentButton>
          </div>
        </div>
        </>}
      </BoaiAgentCard>
    </div>
    <div className="boai-agent-settings-section" id={`${id}-settings-2`}>
      <h3>通知</h3>
      <BoaiAgentCard className="boai-agent-settings-card">
        <div className="boai-agent-setting-row">
          <label htmlFor={`${id}-notifications`}><strong>完成提醒</strong><span>工作完成后显示通知。</span></label>
          <BoaiAgentToggle id={`${id}-notifications`} checked={notifications} onChange={event => setNotifications(event.target.checked)} />
        </div>
      </BoaiAgentCard>
    </div>
  </BoaiAgentContent>
  const library = <BoaiAgentContent className="boai-agent-page"><header className="boai-agent-page-heading"><h2>资料库</h2><p>把常用资料放在一个清楚的地方。</p></header><div className="boai-agent-library-grid">{["工作空间说明", "界面布局", ...attachments].map((name, index) => <BoaiAgentCard key={`${name}-${index}`} className="boai-agent-library-card"><BoaiAgentIcon name="file" /><h3>{name}</h3><p>{index === 0 ? "页面结构、成员与本地资料。" : index === 1 ? "统一的组件样式和布局规则。" : "本次演示中添加的本地附件。"}</p><BoaiAgentButton variant="outline" size="sm" onClick={() => showDetails("files")}>查看资料<BoaiAgentIcon name="chevron" /></BoaiAgentButton></BoaiAgentCard>)}</div></BoaiAgentContent>
  const schedules = <BoaiAgentContent className="boai-agent-page"><header className="boai-agent-page-heading"><h2>日程</h2><p>给需要重复的工作安排一个固定时间。</p></header><BoaiAgentCard className="boai-agent-settings-card"><div className="boai-agent-setting-row"><label htmlFor={`${id}-scheduled`}><strong>每日资料整理</strong><span>每天 09:00 整理工作空间资料</span></label><BoaiAgentToggle id={`${id}-scheduled`} checked={scheduled} onChange={event => setScheduled(event.target.checked)} /></div><div className="boai-agent-setting-row"><div><strong>{scheduled ? "已启用" : "已暂停"}</strong><span>日程是本地界面演示。</span></div><BoaiAgentButton variant="outline" size="sm" onClick={() => showDetails()}>查看详情</BoaiAgentButton></div></BoaiAgentCard></BoaiAgentContent>

  return <BoaiAgentShell {...props} theme={localTheme} aria-label={`${brandName} 工作空间模板`} rail={rail} toolbar={toolbar} sidebar={sidebar} detail={detailsOpen && <BoaiAgentDetail aria-label="工作空间详情">{detailTab === "files" ? files : overview}</BoaiAgentDetail>} detailToolbar={<><BoaiAgentTabs items={[{ value: "overview", label: "工作空间" }, { value: "files", label: "资料" }]} value={detailTab} onValueChange={setDetailTab} variant="window" label="详情标签页" /><BoaiAgentButton variant="ghost" size="icon-xs" aria-label="关闭详情" onClick={() => setDetailsOpen(false)}><BoaiAgentIcon name="close" /></BoaiAgentButton></>}>
    {dashboard && <div className="boai-agent-content" hidden={page !== "dashboard"}>{dashboard}</div>}
    {page !== "dashboard" && (page === "conversations" ? chat : page === "settings" ? settings : page === "library" ? library : schedules)}
  </BoaiAgentShell>
}
