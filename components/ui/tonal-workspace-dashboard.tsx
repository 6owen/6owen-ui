"use client"

import { useId, useState } from "react"
import { CheckIcon, CopyIcon, MoreHorizontalIcon, EyeIcon, ArchiveIcon, RotateCcwIcon } from "lucide-react"
import { getTonalThemeCss, type TonalAppearance } from "./tonal-workspace-theme"
import { TonalDialog, WorkspaceSelect, tonalModeOptions, useTonalToast } from "./tonal-workspace-theme-provider"
import { Button } from "./shadcn/button"
import { Badge } from "./shadcn/badge"
import { Card, CardHeader, CardTitle, CardAction, CardContent } from "./shadcn/card"
import { Input } from "./shadcn/input"
import { Textarea } from "./shadcn/textarea"
import { Switch } from "./shadcn/switch"
import { Checkbox } from "./shadcn/checkbox"
import { FieldGroup, Field, FieldLabel } from "./shadcn/field"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./shadcn/tabs"
import { DialogFooter } from "./shadcn/dialog"
import { ScrollArea } from "./shadcn/scroll-area"
import { Separator } from "./shadcn/separator"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator } from "./shadcn/dropdown-menu"

const dashboardTokens = [
  { label: "工作区", token: "bg-app" }, { label: "内容表面", token: "bg-surface" },
  { label: "输入控件", token: "bg-control" }, { label: "悬停", token: "bg-hover" },
  { label: "选中", token: "bg-selected" }, { label: "主要操作", token: "action" },
  { label: "细边框", token: "border-subtle" }, { label: "控件边框", token: "border-control" },
  { label: "正文", token: "text" }, { label: "辅助文字", token: "text-secondary" },
  { label: "强调文字", token: "text-accent" }, { label: "焦点", token: "focus-ring" },
] as const
export type TonalDashboardView = "overview" | "components" | "colors"

export function TonalDashboard({ view, theme, onThemeChange }: { view: TonalDashboardView; theme: TonalAppearance; onThemeChange: (theme: TonalAppearance) => void }) {
  const [exportOpen, setExportOpen] = useState(false)
  const [enabled, setEnabled] = useState(true)
  const notify = useTonalToast()
  const id = useId()
  const copyTheme = async () => {
    try { await navigator.clipboard.writeText(getTonalThemeCss()); notify("主题 CSS 已复制") }
    catch { setExportOpen(true) }
  }
  return <ScrollArea className="tonal-dashboard-scroll"><section className="tonal-dashboard" aria-label="Dashboard">
    <header className="tonal-dashboard-heading">
      <div><h2>Dashboard</h2><p>VS Code Modern</p></div>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" onClick={copyTheme}><CopyIcon data-icon="inline-start"/>复制主题</Button>
        <DropdownMenu><DropdownMenuTrigger asChild><Button size="icon-sm" variant="ghost" aria-label="主题操作"><MoreHorizontalIcon/></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuGroup><DropdownMenuItem onSelect={() => setExportOpen(true)}><EyeIcon/>查看主题 CSS</DropdownMenuItem><DropdownMenuItem onSelect={copyTheme}><CopyIcon/>复制主题 CSS</DropdownMenuItem></DropdownMenuGroup><DropdownMenuSeparator/><DropdownMenuGroup><DropdownMenuItem onSelect={() => { onThemeChange("auto"); notify("已跟随界面主题", "info") }}><RotateCcwIcon/>跟随界面主题</DropdownMenuItem></DropdownMenuGroup></DropdownMenuContent></DropdownMenu>
      </div>
    </header>
    <div hidden={view !== "overview"} className="tonal-dashboard-stack">
      <Card><CardHeader><CardTitle role="heading" aria-level={3}>外观</CardTitle><CardAction><Badge variant="secondary">VS Code</Badge></CardAction></CardHeader><CardContent className="flex flex-col gap-6">
        <Field orientation="horizontal"><FieldLabel htmlFor={`${id}-mode`}>显示模式</FieldLabel><WorkspaceSelect id={`${id}-mode`} label="Dashboard 显示模式" value={theme} items={tonalModeOptions} onValueChange={value => onThemeChange(value as TonalAppearance)}/></Field>
        <div className="tonal-dashboard-token-grid">{dashboardTokens.filter(item => ["bg-app", "bg-surface", "action", "text"].includes(item.token)).map(item => <TokenSample key={item.token} {...item}/>)}</div>
      </CardContent></Card>
      <Card><CardHeader><CardTitle role="heading" aria-level={3}>常用控件</CardTitle><CardAction><Badge variant="outline">已就绪</Badge></CardAction></CardHeader><CardContent className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-2"><Button onClick={() => notify("更改已保存")}><CheckIcon data-icon="inline-start"/>保存更改</Button><Button variant="outline" onClick={() => setExportOpen(true)}>查看主题 CSS</Button><Button variant="secondary" onClick={() => notify("预览已更新", "info")}>预览</Button></div>
        <Field orientation="horizontal"><FieldLabel htmlFor={`${id}-notifications`}>完成提醒</FieldLabel><Switch id={`${id}-notifications`} checked={enabled} onCheckedChange={setEnabled}/></Field>
      </CardContent></Card>
    </div>
    <div hidden={view !== "components"}><ComponentExamples/></div>
    <div hidden={view !== "colors"} className="tonal-dashboard-stack">
      <Card><CardHeader><CardTitle role="heading" aria-level={3}>语义 Token</CardTitle></CardHeader><CardContent><div className="tonal-dashboard-token-grid">{dashboardTokens.map(item => <TokenSample key={item.token} {...item}/>)}</div></CardContent></Card>
      <Card><CardHeader><CardTitle role="heading" aria-level={3}>颜色色阶</CardTitle><CardAction><Badge variant="outline">12 级</Badge></CardAction></CardHeader><CardContent className="flex flex-col gap-5">{[{ name: "neutral", label: "中性色" }, { name: "accent", label: "强调色" }, { name: "success", label: "成功" }, { name: "warning", label: "警告" }, { name: "danger", label: "危险" }].map(scale => <div key={scale.name}><h4>{scale.label}</h4><div className="tonal-dashboard-scale">{Array.from({ length: 12 }, (_, index) => <div key={index} title={`--tonal-${scale.name}-${index + 1}`}><span style={{ background: `var(--tonal-${scale.name}-${index + 1})` }}/>{index + 1}</div>)}</div></div>)}</CardContent></Card>
    </div>
    <TonalDialog open={exportOpen} onOpenChange={setExportOpen} title="主题 CSS"><Textarea className="min-h-56" aria-label="主题 CSS" readOnly value={getTonalThemeCss()} onFocus={event => event.target.select()}/></TonalDialog>
  </section></ScrollArea>
}
function TokenSample({ label, token }: { label: string; token: string }) {
  return <div className="tonal-dashboard-token"><span className="tonal-dashboard-chip" style={{ background: `var(--tonal-${token})` }}/><div><strong>{label}</strong><code>--tonal-{token}</code></div></div>
}

function ComponentExamples() {
  const [enabled, setEnabled] = useState(true)
  const [collection, setCollection] = useState("design")
  const [tab, setTab] = useState("details")
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("设计工作空间")
  const [notes, setNotes] = useState("整理工作空间的控件与颜色规范。")
  const [draftNotes, setDraftNotes] = useState(notes)
  const [archived, setArchived] = useState(false)
  const [taskDone, setTaskDone] = useState(false)
  const notify = useTonalToast()
  const id = useId()
  return <div className="tonal-dashboard-stack">
    <Card><CardHeader><CardTitle role="heading" aria-level={3}>操作</CardTitle></CardHeader><CardContent className="flex flex-wrap items-center gap-2">
      <Button onClick={() => notify("更改已保存")}><CheckIcon data-icon="inline-start"/>保存更改</Button><Button variant="outline" onClick={() => { setDraftNotes(notes); setOpen(true) }}>打开弹窗</Button><Button variant="secondary" onClick={() => notify("已收藏")}>收藏</Button><Button variant="ghost" onClick={() => notify("操作已取消", "info")}>取消</Button>
      <DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline">更多操作<MoreHorizontalIcon data-icon="inline-end"/></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuGroup><DropdownMenuItem onSelect={() => { setArchived(!archived); notify(archived ? "已恢复" : "已归档") }}><ArchiveIcon/>{archived ? "恢复" : "归档"}</DropdownMenuItem><DropdownMenuItem onSelect={() => { setName("设计工作空间"); setCollection("design"); notify("表单已重置", "info") }}><RotateCcwIcon/>重置表单</DropdownMenuItem></DropdownMenuGroup></DropdownMenuContent></DropdownMenu><Button disabled>不可用</Button>
    </CardContent></Card>
    <Card><CardHeader><CardTitle role="heading" aria-level={3}>输入控件</CardTitle></CardHeader><CardContent><FieldGroup>
      <Field><FieldLabel htmlFor={`${id}-name`}>工作空间名称</FieldLabel><Input id={`${id}-name`} value={name} onChange={event => setName(event.target.value)}/></Field>
      <Field><FieldLabel htmlFor={`${id}-collection`}>分类</FieldLabel><WorkspaceSelect id={`${id}-collection`} label="分类" value={collection} items={[{ value: "design", label: "设计" }, { value: "product", label: "产品" }, { value: "research", label: "研究" }]} onValueChange={setCollection}/></Field>
      <Field><FieldLabel htmlFor={`${id}-notes`}>备注</FieldLabel><Textarea id={`${id}-notes`} value={notes} onChange={event => setNotes(event.target.value)}/></Field>
      <Field><FieldLabel htmlFor={`${id}-reference`}>只读编号</FieldLabel><Input id={`${id}-reference`} value="STUDIO-001" readOnly/></Field>
    </FieldGroup></CardContent></Card>
    <Card><CardHeader><CardTitle role="heading" aria-level={3}>状态与标签页</CardTitle></CardHeader><CardContent className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2"><Badge variant="secondary">待开始</Badge><Badge>进行中</Badge><Badge variant="outline">已完成</Badge><Badge variant="destructive">受阻</Badge>{archived && <Badge variant="secondary">已归档</Badge>}</div>
      <Field orientation="horizontal"><FieldLabel htmlFor={`${id}-updates`}>邮件通知</FieldLabel><Switch id={`${id}-updates`} checked={enabled} onCheckedChange={setEnabled}/></Field>
      <Tabs value={tab} onValueChange={setTab}><TabsList aria-label="信息标签页"><TabsTrigger value="details">详情</TabsTrigger><TabsTrigger value="tasks">任务</TabsTrigger><TabsTrigger value="files">文件</TabsTrigger></TabsList><TabsContent value="details">{name}</TabsContent><TabsContent value="tasks"><Field orientation="horizontal"><Checkbox id={`${id}-task`} checked={taskDone} onCheckedChange={value => setTaskDone(value === true)}/><FieldLabel htmlFor={`${id}-task`}>整理组件规范</FieldLabel></Field></TabsContent><TabsContent value="files">暂无附件</TabsContent></Tabs>
    </CardContent></Card>
    <Card><CardHeader><CardTitle role="heading" aria-level={3}>通知</CardTitle></CardHeader><CardContent className="flex flex-wrap gap-2">{[{ label: "成功通知", kind: "success" }, { label: "提示通知", kind: "info" }, { label: "警告通知", kind: "warning" }, { label: "错误通知", kind: "error" }].map(item => <Button key={item.kind} variant="outline" onClick={() => notify(item.label, item.kind as "success" | "info" | "warning" | "error")}>{item.label}</Button>)}</CardContent></Card>
    <Card><CardHeader><CardTitle role="heading" aria-level={3}>滚动区域</CardTitle></CardHeader><CardContent><ScrollArea className="h-48 rounded-md border"><div className="flex flex-col p-4">{Array.from({ length: 12 }, (_, index) => <div key={index}><p className="py-3">组件示例 {index + 1}</p>{index < 11 && <Separator/>}</div>)}</div></ScrollArea></CardContent></Card>
    <TonalDialog open={open} onOpenChange={setOpen} title="编辑备注"><Field><FieldLabel htmlFor={`${id}-dialog-notes`}>备注</FieldLabel><Textarea id={`${id}-dialog-notes`} autoFocus value={draftNotes} onChange={event => setDraftNotes(event.target.value)}/></Field><DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>取消</Button><Button onClick={() => { setNotes(draftNotes); setOpen(false); notify("备注已保存") }}>保存备注</Button></DialogFooter></TonalDialog>
  </div>
}
