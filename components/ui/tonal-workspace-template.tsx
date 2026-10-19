"use client"

import { useId, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from "react"
import { Grid2X2Icon, MessageSquareIcon, ClockIcon, LibraryIcon, SettingsIcon, HelpCircleIcon, SearchIcon, PlusIcon, ArrowLeftIcon, ArrowRightIcon, PanelLeftIcon, PanelRightIcon, FolderIcon, FileTextIcon, ArrowUpIcon, MoreHorizontalIcon, XIcon, UsersIcon, CheckIcon, SunIcon, MoonIcon, MonitorIcon, ChevronDownIcon, StarIcon, ArchiveIcon, ListIcon, LeafIcon, RotateCcwIcon } from "lucide-react"
import { cn } from "../lib/utils"
import { BoaiAgentShell, BoaiAgentSidebar, BoaiAgentContent, BoaiAgentDetail, boaiAgentConversations, type BoaiAgentShellProps, type BoaiAgentTemplateProps, type BoaiAgentPage, type BoaiAgentConversation, type BoaiAgentMessage } from "./boai-agent-template"
import { TonalTheme, WorkspaceSelect, tonalModeOptions, useTonalToast, type TonalThemeProps } from "./tonal-workspace-theme-provider"
import { type TonalAppearance, type TonalPalette } from "./tonal-workspace-theme"
import { TonalDashboard, type TonalDashboardView } from "./tonal-workspace-dashboard"
import { Button } from "./shadcn/button"
import { Input } from "./shadcn/input"
import { Textarea } from "./shadcn/textarea"
import { Badge } from "./shadcn/badge"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./shadcn/card"
import { Avatar, AvatarFallback } from "./shadcn/avatar"
import { Switch } from "./shadcn/switch"
import { FieldGroup, Field, FieldLabel, FieldDescription } from "./shadcn/field"
import { InputGroup, InputGroupInput, InputGroupTextarea, InputGroupAddon, InputGroupButton } from "./shadcn/input-group"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./shadcn/tabs"
import { Tooltip, TooltipTrigger, TooltipContent } from "./shadcn/tooltip"
import { ScrollArea } from "./shadcn/scroll-area"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator } from "./shadcn/dropdown-menu"
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription } from "./shadcn/empty"
import { MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem, MessageScrollerButton } from "./shadcn/message-scroller"
import { Message, MessageAvatar, MessageContent, MessageHeader } from "./shadcn/message"
import { Bubble, BubbleContent } from "./shadcn/bubble"
import { Attachment, AttachmentMedia, AttachmentContent, AttachmentTitle, AttachmentDescription } from "./shadcn/attachment"
import "./tonal-workspace-template.css"

export { TonalTheme, TonalDialog, TonalTabs } from "./tonal-workspace-theme-provider"
export type { TonalThemeProps, TonalTabItem } from "./tonal-workspace-theme-provider"
export { Button as TonalButton } from "./shadcn/button"
export { Input as TonalInput } from "./shadcn/input"
export { Textarea as TonalTextarea } from "./shadcn/textarea"
export { Select as TonalSelect, SelectTrigger, SelectValue, SelectContent, SelectGroup, SelectItem } from "./shadcn/select"
export { Card as TonalCard } from "./shadcn/card"
export { Badge as TonalBadge } from "./shadcn/badge"
export { Switch as TonalSwitch } from "./shadcn/switch"
export { BoaiAgentSidebar as TonalWorkspaceSidebar, BoaiAgentContent as TonalWorkspaceContent, BoaiAgentDetail as TonalWorkspaceDetail } from "./boai-agent-template"
export { getTonalTokens, getTonalThemeCss, tonalPresets } from "./tonal-workspace-theme"
export type { TonalAppearance, TonalPalette, TonalTokens } from "./tonal-workspace-theme"

const icons = { grid: Grid2X2Icon, star: StarIcon, archive: ArchiveIcon, settings: SettingsIcon, search: SearchIcon, plus: PlusIcon, arrow: ArrowRightIcon, close: XIcon, check: CheckIcon, list: ListIcon, sun: SunIcon, moon: MoonIcon, monitor: MonitorIcon, chevron: ChevronDownIcon, menu: MoreHorizontalIcon, folder: FolderIcon, leaf: LeafIcon, restore: RotateCcwIcon } as const
export function TonalIcon({ name, ...props }: ComponentProps<typeof Grid2X2Icon> & { name: keyof typeof icons }) { const Icon = icons[name]; return <Icon aria-hidden="true" {...props}/> }
/** Bridge color roles into the shared BoAI layout; dimensions stay in BoAI CSS. */
const workspaceTokens: Record<string, string> = {
  background: "bg-app", foreground: "text", card: "bg-surface", muted: "bg-control",
  "muted-foreground": "text-secondary", border: "border-subtle", primary: "action",
  "primary-foreground": "on-action", accent: "bg-hover", selection: "bg-selected",
  ring: "focus-ring", destructive: "danger-text", "destructive-foreground": "danger-3",
  success: "success-text", warning: "warning-text", "status-background": "bg-accent-soft",
  "surface-app": "bg-app", "surface-list": "bg-subtle", "surface-content": "bg-surface",
  "surface-detail": "bg-subtle", "surface-composer": "bg-surface", "surface-user-message": "bg-control",
  shadow: "shadow", "frame-border": "border-subtle", "rail-foreground": "text-secondary", "sidebar-label": "text-secondary",
  "soft-thumb": "on-action",
}
const workspaceStyle = {
  ...Object.fromEntries(Object.entries(workspaceTokens).map(([name, token]) => [`--boai-agent-${name}`, `var(--tonal-${token})`])),
  ...Object.fromEntries(["highlight", "highlight-bottom", "edge-top", "edge-bottom", "hairline", "shade", "hover", "surface-tint", "surface-highlight", "outer-highlight", "emphasis-top", "emphasis-highlight", "emphasis-edge"].map(name => [`--boai-agent-soft-${name}`, "transparent"])),
  "--boai-agent-radius-control": "7px",
  "--boai-agent-radius-card": "10px",
  "--boai-agent-radius-composer": "16px",
  "--boai-agent-shadow-small": "0 1px 2px var(--tonal-shadow)",
  "--boai-agent-shadow-control": "inset 0 0 0 1px var(--tonal-border-control)",
  "--boai-agent-shadow-emphasis": "none",
  "--boai-agent-shadow-field": "none",
  "--boai-agent-shadow-card": "0 1px 2px var(--tonal-shadow)",
  "--boai-agent-shadow-divider": "inset 0 1px var(--tonal-border-subtle)",
  "--boai-agent-shadow-divider-vertical": "inset 1px 0 var(--tonal-border-subtle)",
  "--boai-agent-shadow-popover": "0 8px 24px var(--tonal-shadow)",
  "--boai-agent-shadow-composer": "0 0 0 1px var(--tonal-border-control), 0 3px 12px var(--tonal-shadow)",
  colorScheme: "inherit",
} as CSSProperties

export interface TonalWorkspaceShellProps extends Omit<BoaiAgentShellProps, "theme"> { palette?: TonalPalette; theme?: TonalAppearance; portalContainer?: HTMLElement | null }
export function TonalWorkspaceShell({ palette = "vscode", theme = "auto", portalContainer, style, className, ...props }: TonalWorkspaceShellProps) {
  return <TonalTheme palette={palette} theme={theme} portalContainer={portalContainer} className="tonal-workspace"><BoaiAgentShell {...props} theme={theme} className={cn("tonal-workspace-skin", className)} style={{ ...workspaceStyle, ...style }}/></TonalTheme>
}
export interface TonalWorkspaceTemplateProps extends Omit<BoaiAgentTemplateProps, "theme" | "appearanceSettings" | "dashboard" | "dashboardSidebar"> {
  palette?: TonalPalette
  theme?: TonalAppearance
  defaultTheme?: TonalAppearance
  onThemeChange?: (theme: TonalAppearance) => void
  portalContainer?: HTMLElement | null
}
export function TonalWorkspaceTemplate({ palette = "vscode", theme, defaultTheme = "auto", onThemeChange, portalContainer, ...props }: TonalWorkspaceTemplateProps) {
  const [localTheme, setLocalTheme] = useState(defaultTheme)
  const activeTheme = theme ?? localTheme
  const changeTheme = (next: TonalAppearance) => { if (theme === undefined) setLocalTheme(next); onThemeChange?.(next) }
  return <TonalTheme palette={palette} theme={activeTheme} portalContainer={portalContainer} className="tonal-workspace"><Workspace {...props} theme={activeTheme} onThemeChange={changeTheme}/></TonalTheme>
}

const pageNames: Record<BoaiAgentPage, string> = { dashboard: "Dashboard", conversations: "会话", schedules: "日程", library: "资料库", settings: "设置" }
function IconButton({ label, children, ...props }: ComponentProps<typeof Button> & { label: string }) {
  return <Tooltip><TooltipTrigger asChild><Button type="button" variant="ghost" size="icon-sm" aria-label={label} {...props}>{children}</Button></TooltipTrigger><TooltipContent>{label}</TooltipContent></Tooltip>
}
function Workspace({ brandName = "Tonal", conversations = boaiAgentConversations, initialConversationId, initialPage = "conversations", initialDetailsOpen = false, theme, onThemeChange, onMessageSend, onPageChange, className, style, ...props }: Omit<TonalWorkspaceTemplateProps, "palette" | "defaultTheme" | "portalContainer"> & { theme: TonalAppearance; onThemeChange: (theme: TonalAppearance) => void }) {
  const [page, setPage] = useState<BoaiAgentPage>(initialPage)
  const [dashboardView, setDashboardView] = useState<TonalDashboardView>("overview")
  const [activeId, setActiveId] = useState(initialConversationId ?? conversations[0]?.id ?? "")
  const [query, setQuery] = useState("")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [detailsOpen, setDetailsOpen] = useState(initialDetailsOpen)
  const [detailTab, setDetailTab] = useState("overview")
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const [records, setRecords] = useState<Record<string, readonly BoaiAgentMessage[]>>({})
  const [extraConversations, setExtraConversations] = useState<BoaiAgentConversation[]>([])
  const [workspaceName, setWorkspaceName] = useState("本地工作空间")
  const [notifications, setNotifications] = useState(true)
  const [scheduled, setScheduled] = useState(true)
  const [model, setModel] = useState("BoAI")
  const [attachments, setAttachments] = useState<string[]>([])
  const [history, setHistory] = useState<BoaiAgentPage[]>([initialPage])
  const [historyIndex, setHistoryIndex] = useState(0)
  const filesInput = useRef<HTMLInputElement>(null)
  const id = useId()
  const notify = useTonalToast()
  const allConversations = [...conversations, ...extraConversations]
  const active = allConversations.find(item => item.id === activeId) ?? allConversations[0]
  const draft = active ? drafts[active.id] ?? "" : ""
  const messages = active ? records[active.id] ?? active.messages ?? [] : []
  const filtered = allConversations.filter(item => `${item.name} ${item.description}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()))
  const setDraft = (value: string) => { if (active) setDrafts(items => ({ ...items, [active.id]: value })) }
  const navigate = (next: BoaiAgentPage) => { if (next !== page) { setPage(next); onPageChange?.(next); setHistory([...history.slice(0, historyIndex + 1), next]); setHistoryIndex(historyIndex + 1) } }
  const stepHistory = (step: number) => { const next = historyIndex + step; if (history[next]) { setHistoryIndex(next); setPage(history[next]); onPageChange?.(history[next]) } }
  const showDetails = (tab = "overview") => { setDetailTab(tab); setDetailsOpen(true) }
  const newConversation = () => { const item: BoaiAgentConversation = { id: `conversation-${Date.now()}-${extraConversations.length}`, name: "新会话", description: "从一个想法开始", avatar: "新", kind: "conversation", messages: [] }; setExtraConversations(items => [...items, item]); setActiveId(item.id); setQuery(""); navigate("conversations") }
  const send = () => {
    const content = draft.trim()
    if (!content || !active) return
    const stamp = new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })
    const key = `${Date.now()}-${messages.length}`
    setRecords(items => ({ ...items, [active.id]: [...messages, { id: `${key}-user`, role: "user", content, time: stamp }, { id: `${key}-assistant`, role: "assistant", content: "收到，我们继续。", time: stamp }] }))
    setDraft(""); onMessageSend?.(content, active)
  }
  const rail = <>
    <div className="boai-agent-rail-group">{([{ page: "dashboard", icon: Grid2X2Icon }, { page: "conversations", icon: MessageSquareIcon }, { page: "schedules", icon: ClockIcon }, { page: "library", icon: LibraryIcon }] as const).map(item => <IconButton key={item.page} label={pageNames[item.page]} size="icon" variant={page === item.page ? "secondary" : "ghost"} className="boai-agent-rail-item" aria-current={page === item.page ? "page" : undefined} onClick={() => navigate(item.page)}><item.icon/></IconButton>)}</div>
    <div className="boai-agent-rail-group"><IconButton label="工作空间帮助" size="icon" className="boai-agent-rail-item" onClick={() => showDetails()}><HelpCircleIcon/></IconButton><IconButton label="设置" size="icon" variant={page === "settings" ? "secondary" : "ghost"} className="boai-agent-rail-item" aria-current={page === "settings" ? "page" : undefined} onClick={() => navigate("settings")}><SettingsIcon/></IconButton></div>
  </>
  const toolbar = <>
    <IconButton label="后退" disabled={historyIndex === 0} onClick={() => stepHistory(-1)}><ArrowLeftIcon/></IconButton><IconButton label="前进" disabled={historyIndex >= history.length - 1} onClick={() => stepHistory(1)}><ArrowRightIcon/></IconButton>
    <IconButton label={sidebarOpen ? "收起侧边栏" : "展开侧边栏"} aria-pressed={sidebarOpen} onClick={() => setSidebarOpen(!sidebarOpen)}><PanelLeftIcon/></IconButton><span className="boai-agent-toolbar-brand">{brandName}</span><IconButton label={detailsOpen ? "关闭详情" : "打开详情"} className="boai-agent-toolbar-end" aria-pressed={detailsOpen} onClick={() => setDetailsOpen(!detailsOpen)}><PanelRightIcon/></IconButton>
  </>
  const sidebar = sidebarOpen && <BoaiAgentSidebar>
    <div className="boai-agent-list-heading"><h2>{pageNames[page]}</h2>{page === "conversations" && <div><IconButton size="icon-xs" label="查看成员" onClick={() => showDetails()}><UsersIcon/></IconButton><IconButton size="icon-xs" label="新建会话" onClick={newConversation}><PlusIcon/></IconButton></div>}</div>
    {page === "dashboard" ? <nav className="tonal-page-subnav" aria-label="Dashboard 分区">{([{ value: "overview", label: "概览" }, { value: "components", label: "控件" }, { value: "colors", label: "颜色 Token" }] as const).map(item => <Button key={item.value} variant={dashboardView === item.value ? "secondary" : "ghost"} className="justify-start" aria-current={dashboardView === item.value ? "page" : undefined} onClick={() => setDashboardView(item.value)}>{item.label}</Button>)}</nav> : page === "conversations" ? <>
      <InputGroup><InputGroupAddon><SearchIcon/></InputGroupAddon><InputGroupInput aria-label="搜索会话名称" placeholder="搜索会话名称" value={query} onChange={event => setQuery(event.target.value)}/></InputGroup>
      <ScrollArea className="tonal-conversations-scroll"><div className="flex flex-col gap-1 py-2">{filtered.map(item => <Button key={item.id} variant={active?.id === item.id ? "secondary" : "ghost"} className="h-auto w-full justify-start px-2 py-2" aria-pressed={active?.id === item.id} onClick={() => setActiveId(item.id)}><Avatar className="size-8"><AvatarFallback>{item.avatar ?? item.name.slice(0, 1)}</AvatarFallback></Avatar><span className="tonal-conversation-copy"><strong>{item.name}</strong><small>{item.description}</small></span></Button>)}{!filtered.length && <p className="tonal-empty-search">没有找到匹配的会话</p>}</div></ScrollArea>
    </> : <nav className="tonal-page-subnav" aria-label={`${pageNames[page]}分区`}>{(page === "settings" ? ["通用", "外观", "通知"] : page === "library" ? ["全部资料", "工作空间文档"] : ["自动化", "运行记录"]).map((label, index) => <Button key={label} variant="ghost" className="justify-start" onClick={event => { if (page === "settings") (event.currentTarget.getRootNode() as Document | ShadowRoot).getElementById(`${id}-settings-${index}`)?.scrollIntoView({ block: "nearest" }); else if (index > 0) showDetails(page === "library" ? "files" : "overview") }}>{label}</Button>)}</nav>}
  </BoaiAgentSidebar>
  const fileCards = <div className="tonal-files">{["工作空间说明.md", "界面布局.md", ...attachments].map((name, index) => <Attachment state="done" key={`${name}-${index}`}><AttachmentMedia variant="icon"><FileTextIcon/></AttachmentMedia><AttachmentContent><AttachmentTitle>{name}</AttachmentTitle><AttachmentDescription>{index < 2 ? "Markdown 文档" : "本地附件"}</AttachmentDescription></AttachmentContent></Attachment>)}</div>
  const detail = detailsOpen && <BoaiAgentDetail aria-label="工作空间详情"><ScrollArea className="h-full"><div className="tonal-detail-content"><TabsContent value="overview"><div className="flex flex-col gap-5"><div className="flex items-center gap-3"><Avatar><AvatarFallback>{active?.avatar ?? "T"}</AvatarFallback></Avatar><div><h3>{active?.name ?? "工作空间"}</h3><p>{active?.description}</p></div></div><Card><CardHeader><CardTitle role="heading" aria-level={3}>工作空间</CardTitle></CardHeader><CardContent><dl className="tonal-facts"><div><dt>名称</dt><dd>{workspaceName}</dd></div><div><dt>显示模式</dt><dd>{tonalModeOptions.find(item => item.value === theme)?.label}</dd></div><div><dt>本地记录</dt><dd>{messages.length} 条</dd></div></dl></CardContent></Card><Button variant="outline" onClick={() => navigate("settings")}><SettingsIcon data-icon="inline-start"/>打开设置</Button></div></TabsContent><TabsContent value="files"><h3>资料</h3>{fileCards}</TabsContent></div></ScrollArea></BoaiAgentDetail>
  const chat = <BoaiAgentContent className="tonal-chat">
    <header className="tonal-chat-heading"><div><h2>{active?.name ?? "新会话"}</h2><p>{active?.description}</p></div><div className="flex items-center gap-1"><IconButton label="查看会话资料" onClick={() => showDetails("files")}><FolderIcon/></IconButton><DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon-sm" aria-label="会话操作"><MoreHorizontalIcon/></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuGroup><DropdownMenuItem onSelect={() => showDetails()}>查看详情</DropdownMenuItem><DropdownMenuItem onSelect={() => showDetails("files")}>查看会话资料</DropdownMenuItem></DropdownMenuGroup><DropdownMenuSeparator/><DropdownMenuGroup><DropdownMenuItem variant="destructive" onSelect={() => { if (active) setRecords(items => ({ ...items, [active.id]: [] })); notify("会话记录已清空", "info") }}>清空演示记录</DropdownMenuItem></DropdownMenuGroup></DropdownMenuContent></DropdownMenu></div></header>
    <div className="tonal-message-area"><MessageScrollerProvider key={active?.id ?? "empty"} autoScroll><MessageScroller><MessageScrollerViewport aria-label="会话消息"><MessageScrollerContent className="px-6 py-5">{messages.length ? messages.map(message => <MessageScrollerItem key={message.id} messageId={message.id} scrollAnchor={message.role === "user"}><Message align={message.role === "user" ? "end" : "start"}><MessageAvatar><Avatar><AvatarFallback>{message.role === "assistant" ? active?.avatar ?? "T" : "我"}</AvatarFallback></Avatar></MessageAvatar><MessageContent><MessageHeader>{message.role === "assistant" ? active?.name : "你"}</MessageHeader><Bubble variant={message.role === "user" ? "secondary" : "outline"} align={message.role === "user" ? "end" : "start"}><BubbleContent>{message.content}</BubbleContent></Bubble></MessageContent></Message></MessageScrollerItem>) : <MessageScrollerItem messageId="empty"><Empty><EmptyHeader><EmptyMedia><Avatar><AvatarFallback>{active?.avatar ?? "T"}</AvatarFallback></Avatar></EmptyMedia><EmptyTitle>与{active?.name ?? brandName}聊一聊</EmptyTitle><EmptyDescription>从日常交流到具体工作，都可以直接提出。</EmptyDescription></EmptyHeader></Empty></MessageScrollerItem>}</MessageScrollerContent></MessageScrollerViewport><MessageScrollerButton/></MessageScroller></MessageScrollerProvider></div>
    <div className="tonal-composer-wrap"><form onSubmit={event => { event.preventDefault(); send() }}><InputGroup><InputGroupTextarea aria-label="消息" rows={2} placeholder="说说你想完成什么…" value={draft} onChange={event => setDraft(event.target.value)} onKeyDown={event => { if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing && event.keyCode !== 229) { event.preventDefault(); send() } }}/><InputGroupAddon align="block-end"><InputGroupButton size="icon-sm" aria-label="添加本地附件" onClick={() => filesInput.current?.click()}><FolderIcon/></InputGroupButton><WorkspaceSelect label="选择模型" value={model} onValueChange={setModel} items={[{ value: "BoAI", label: "BoAI" }, { value: "本地模型", label: "本地模型" }]}/><InputGroupButton type="submit" variant="default" size="icon-sm" className="ml-auto" aria-label="发送消息" disabled={!draft.trim() || !active}><ArrowUpIcon/></InputGroupButton></InputGroupAddon></InputGroup></form><div className="tonal-composer-hint"><span>Enter 发送，Shift + Enter 换行</span><Button variant="ghost" size="xs" onClick={() => showDetails()}>{messages.length} 条本地记录</Button></div><Input ref={filesInput} type="file" multiple hidden onChange={event => { const names = Array.from(event.target.files ?? [], file => file.name); setAttachments(items => [...items, ...names]); if (names.length) { showDetails("files"); notify("附件已添加") } event.target.value = "" }}/></div>
  </BoaiAgentContent>
  const settings = <ScrollArea className="tonal-page-scroll"><div className="tonal-page"><header><h2>设置</h2></header><div className="tonal-dashboard-stack">
    <Card id={`${id}-settings-0`}><CardHeader><CardTitle role="heading" aria-level={3}>通用</CardTitle></CardHeader><CardContent><FieldGroup><Field><FieldLabel htmlFor={`${id}-name`}>工作空间名称</FieldLabel><Input id={`${id}-name`} value={workspaceName} onChange={event => setWorkspaceName(event.target.value)}/></Field><Field><FieldLabel htmlFor={`${id}-model`}>默认模型</FieldLabel><WorkspaceSelect id={`${id}-model`} label="默认模型" value={model} onValueChange={setModel} items={[{ value: "BoAI", label: "BoAI" }, { value: "本地模型", label: "本地模型" }]}/></Field></FieldGroup></CardContent></Card>
    <Card id={`${id}-settings-1`}><CardHeader><CardTitle role="heading" aria-level={3}>外观</CardTitle></CardHeader><CardContent><FieldGroup><Field orientation="horizontal"><FieldLabel>颜色主题</FieldLabel><Badge variant="secondary">VS Code</Badge></Field><Field orientation="horizontal"><FieldLabel htmlFor={`${id}-mode`}>显示模式</FieldLabel><WorkspaceSelect id={`${id}-mode`} label="显示模式" value={theme} onValueChange={value => onThemeChange(value as TonalAppearance)} items={tonalModeOptions}/></Field></FieldGroup></CardContent></Card>
    <Card id={`${id}-settings-2`}><CardHeader><CardTitle role="heading" aria-level={3}>通知</CardTitle></CardHeader><CardContent><Field orientation="horizontal"><FieldLabel htmlFor={`${id}-notifications`}>完成提醒</FieldLabel><Switch id={`${id}-notifications`} checked={notifications} onCheckedChange={setNotifications}/></Field></CardContent><CardFooter><Button variant="outline" onClick={() => notify("设置已保存")}><CheckIcon data-icon="inline-start"/>保存设置</Button></CardFooter></Card>
  </div></div></ScrollArea>
  const library = <ScrollArea className="tonal-page-scroll"><div className="tonal-page"><header><h2>资料库</h2></header><div className="tonal-dashboard-stack">{["工作空间说明", "界面布局", ...attachments].map((name, index) => <Card key={`${name}-${index}`}><CardHeader><CardTitle role="heading" aria-level={3}>{name}</CardTitle><CardDescription>{index === 0 ? "页面结构与工作空间资料。" : index === 1 ? "控件与颜色使用规范。" : "本地附件"}</CardDescription></CardHeader><CardFooter><Button variant="outline" size="sm" onClick={() => showDetails("files")}>查看资料</Button></CardFooter></Card>)}</div></div></ScrollArea>
  const schedules = <ScrollArea className="tonal-page-scroll"><div className="tonal-page"><header><h2>日程</h2></header><Card><CardHeader><CardTitle role="heading" aria-level={3}>每日资料整理</CardTitle><CardDescription>每天 09:00 整理工作空间资料</CardDescription></CardHeader><CardContent><Field orientation="horizontal"><FieldLabel htmlFor={`${id}-schedule`}>{scheduled ? "已启用" : "已暂停"}</FieldLabel><Switch id={`${id}-schedule`} aria-label="每日资料整理" checked={scheduled} onCheckedChange={setScheduled}/></Field></CardContent><CardFooter><Button variant="outline" size="sm" onClick={() => showDetails()}>查看详情</Button></CardFooter></Card></div></ScrollArea>
  return <Tabs value={detailTab} onValueChange={setDetailTab} className="w-full"><BoaiAgentShell {...props} theme={theme} aria-label={`${brandName} 工作空间模板`} className={cn("tonal-workspace-skin", className)} style={{ ...workspaceStyle, ...style }} rail={rail} toolbar={toolbar} sidebar={sidebar} detail={detail} detailToolbar={<><TabsList variant="line" aria-label="详情标签页"><TabsTrigger value="overview">工作空间</TabsTrigger><TabsTrigger value="files">资料</TabsTrigger></TabsList><IconButton label="关闭详情" size="icon-xs" onClick={() => setDetailsOpen(false)}><XIcon/></IconButton></>}>
    <div className="boai-agent-content" hidden={page !== "dashboard"}><TonalDashboard view={dashboardView} theme={theme} onThemeChange={onThemeChange}/></div>
    {page === "conversations" ? chat : page === "settings" ? settings : page === "library" ? library : page === "schedules" ? schedules : null}
  </BoaiAgentShell></Tabs>
}
