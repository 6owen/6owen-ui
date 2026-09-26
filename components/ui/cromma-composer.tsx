"use client"

import { useRef, useState, type ComponentProps } from "react"
import { AuiIf, AttachmentPrimitive, ComposerPrimitive, useAuiState } from "@assistant-ui/react"
import { Menu } from "@base-ui/react/menu"
import { CrommaButton } from "./cromma-button"
import { cn } from "../lib/utils"
import "./cromma-composer.css"

type ComposerMode = { value: string; label: string }
const defaultModes: readonly ComposerMode[] = [
  { value: "personal", label: "为我制作" },
  { value: "team", label: "为团队制作" },
]

type CrommaComposerProps = Omit<ComponentProps<typeof ComposerPrimitive.Root>, "children" | "className"> & {
  className?: string
  placeholder?: string
  modes?: readonly ComposerMode[]
  mode?: string
  defaultMode?: string
  onModeChange?: (mode: string) => void
}

function PlusIcon() { return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg> }
function ArrowIcon() { return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5m-7 7 7-7 7 7" /></svg> }
function ChevronIcon() { return <svg data-icon="inline-end" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg> }
function CloseIcon() { return <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="m4 4 8 8m0-8-8 8" /></svg> }

function ComposerAttachment() {
  return <AttachmentPrimitive.Root className="cromma-composer-attachment">
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M9 2H4v12h8V5L9 2Zm0 0v3h3" /></svg>
    <span className="cromma-composer-attachment-name"><AttachmentPrimitive.Name /></span>
    <AttachmentPrimitive.Remove className="cromma-composer-attachment-remove" aria-label="移除附件"><CloseIcon /></AttachmentPrimitive.Remove>
  </AttachmentPrimitive.Root>
}

/** Use inside an AssistantRuntimeProvider. The host owns the model/runtime and mode behavior. */
function CrommaComposer({ className, placeholder = "我需要一款记录减肥的应用……", modes = defaultModes, mode, defaultMode, onModeChange, ...props }: CrommaComposerProps) {
  const [localMode, setLocalMode] = useState(defaultMode ?? modes[0]?.value ?? "")
  const selectedMode = mode ?? localMode
  const selected = modes.find(option => option.value === selectedMode)
  const portalContainer = useRef<HTMLDivElement>(null)
  const isRunning = useAuiState(s => s.thread.isRunning)

  return <div ref={portalContainer} className={cn("cromma-composer", className)} data-slot="cromma-composer">
    <ComposerPrimitive.AttachmentDropzone className="cromma-composer-dropzone">
      <ComposerPrimitive.Root className="cromma-composer-surface relative isolate flex flex-col gap-2 px-4 pt-4 pb-3 sm:gap-3" {...props}>
        <AuiIf condition={s => s.composer.attachments.length > 0}>
          <div className="flex flex-wrap gap-2" aria-label="已添加的附件">
            <ComposerPrimitive.Attachments>{() => <ComposerAttachment />}</ComposerPrimitive.Attachments>
          </div>
        </AuiIf>
        <ComposerPrimitive.Input
          className="cromma-composer-input w-full min-h-20 resize-none bg-transparent px-1 leading-relaxed outline-none"
          placeholder={placeholder}
          aria-label="消息"
          rows={3}
          spellCheck={false}
          submitMode="enter"
          unstable_insertNewlineOnTouchEnter
          unstable_focusOnThreadSwitched={false}
          unstable_focusOnRunStart={false}
          unstable_focusOnScrollToBottom={false}
        />
        <div className="flex items-center justify-between gap-2">
          <ComposerPrimitive.AddAttachment asChild>
            <CrommaButton variant="secondary" size="medium" round aria-label="添加附件" title="添加附件"><PlusIcon /></CrommaButton>
          </ComposerPrimitive.AddAttachment>
          <div className="flex items-center gap-2">
            {modes.length > 0 && <Menu.Root>
              <Menu.Trigger disabled={isRunning} render={<CrommaButton variant="ghost" size="medium" />} aria-label={`制作对象：${selected?.label ?? selectedMode}`}>
                {selected?.label ?? selectedMode}<ChevronIcon />
              </Menu.Trigger>
              <Menu.Portal container={portalContainer}>
                <Menu.Positioner sideOffset={8} align="end" className="cromma-composer-menu-positioner">
                  <Menu.Popup className="cromma-composer-menu">
                    <Menu.RadioGroup value={selectedMode} onValueChange={value => { setLocalMode(value); onModeChange?.(value) }}>
                      {modes.map(option => <Menu.RadioItem key={option.value} value={option.value} closeOnClick className="cromma-composer-menu-item">
                        <span>{option.label}</span><Menu.RadioItemIndicator>✓</Menu.RadioItemIndicator>
                      </Menu.RadioItem>)}
                    </Menu.RadioGroup>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>}
            <AuiIf condition={s => !s.thread.isRunning}>
              <ComposerPrimitive.Send asChild><CrommaButton variant="primary" size="medium" round aria-label="发送" title="发送"><ArrowIcon /></CrommaButton></ComposerPrimitive.Send>
            </AuiIf>
            <AuiIf condition={s => s.thread.isRunning}>
              <ComposerPrimitive.Cancel asChild><CrommaButton variant="primary" size="medium" round aria-label="停止生成" title="停止生成"><svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor"><rect x="4" y="4" width="8" height="8" rx="1" /></svg></CrommaButton></ComposerPrimitive.Cancel>
            </AuiIf>
          </div>
        </div>
      </ComposerPrimitive.Root>
    </ComposerPrimitive.AttachmentDropzone>
  </div>
}

export { CrommaComposer, type CrommaComposerProps, type ComposerMode }
