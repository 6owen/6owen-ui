"use client"

import type * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { cn } from "../lib/utils"
import "./select.css"

/*
MIT License

Copyright (c) 2023 shadcn

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
// Adapted from the official shadcn/ui base-nova Select registry item.
// https://ui.shadcn.com/docs/components/base/select
// Library additions: scoped CSS, inline icons, and configurable portal container.

const Select = SelectPrimitive.Root

function classes<State>(base: string, className: string | ((state: State) => string | undefined) | undefined) {
  return typeof className === "function" ? (state: State) => cn(base, className(state)) : cn(base, className)
}

function ChevronDown() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
}

function ChevronUp() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
}

function Check() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m20 6-11 11-5-5" /></svg>
}

function SelectGroup({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" className={classes("ui-select-group", className)} {...props} />
}

function SelectValue({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" className={classes("ui-select-value", className)} {...props} />
}

function SelectTrigger({ className, size = "default", children, ...props }: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "default"
}) {
  return <SelectPrimitive.Trigger data-slot="select-trigger" data-size={size} className={classes("ui-select-trigger", className)} {...props}>
    {children}
    <SelectPrimitive.Icon className="ui-select-icon"><ChevronDown /></SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
}

export type SelectContentProps = React.ComponentProps<typeof SelectPrimitive.Popup> &
  Pick<SelectPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger" | "positionMethod" | "collisionPadding"> & {
    /** Mount into a styled root when the trigger lives in a shadow tree or an overlay. */
    container?: SelectPrimitive.Portal.Props["container"]
  }

function SelectContent({ className, children, side = "bottom", sideOffset = 4, align = "center", alignOffset = 0, alignItemWithTrigger = true, positionMethod, collisionPadding = 8, container, ...props }: SelectContentProps) {
  return <SelectPrimitive.Portal container={container}>
    <SelectPrimitive.Positioner side={side} sideOffset={sideOffset} align={align} alignOffset={alignOffset} alignItemWithTrigger={alignItemWithTrigger} positionMethod={positionMethod} collisionPadding={collisionPadding} className="ui-select-positioner">
      <SelectPrimitive.Popup data-slot="select-content" data-align-trigger={alignItemWithTrigger} className={classes("ui-select-content", className)} {...props}>
        <SelectScrollUpButton />
        <SelectPrimitive.List className="ui-select-list">{children}</SelectPrimitive.List>
        <SelectScrollDownButton />
      </SelectPrimitive.Popup>
    </SelectPrimitive.Positioner>
  </SelectPrimitive.Portal>
}

function SelectLabel({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.GroupLabel>) {
  return <SelectPrimitive.GroupLabel data-slot="select-label" className={classes("ui-select-label", className)} {...props} />
}

function SelectItem({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return <SelectPrimitive.Item data-slot="select-item" className={classes("ui-select-item", className)} {...props}>
    <SelectPrimitive.ItemText className="ui-select-item-text">{children}</SelectPrimitive.ItemText>
    <SelectPrimitive.ItemIndicator className="ui-select-item-indicator"><Check /></SelectPrimitive.ItemIndicator>
  </SelectPrimitive.Item>
}

function SelectSeparator({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return <SelectPrimitive.Separator data-slot="select-separator" className={classes("ui-select-separator", className)} {...props} />
}

function SelectScrollUpButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return <SelectPrimitive.ScrollUpArrow data-slot="select-scroll-up-button" className={classes("ui-select-scroll-button ui-select-scroll-up", className)} {...props}><ChevronUp /></SelectPrimitive.ScrollUpArrow>
}

function SelectScrollDownButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return <SelectPrimitive.ScrollDownArrow data-slot="select-scroll-down-button" className={classes("ui-select-scroll-button ui-select-scroll-down", className)} {...props}><ChevronDown /></SelectPrimitive.ScrollDownArrow>
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
