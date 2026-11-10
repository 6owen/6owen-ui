"use client"

import { useState, type RefObject } from "react"
import { motion, useMotionValueEvent, useReducedMotion, useScroll, type HTMLMotionProps } from "motion/react"
import "./scroll-hide-header.css"

export interface ScrollHideHeaderProps extends Omit<HTMLMotionProps<"header">, "animate" | "initial" | "transition"> {
  /** Omit to track the page; pass the overflow container's ref for an embedded page. */
  containerRef?: RefObject<HTMLElement | null>
  hideAfter?: number
  position?: "fixed" | "sticky"
  disabled?: boolean
}

/** Scroll direction behavior from https://motion.dev/examples/react-scroll-hide-header. */
export function ScrollHideHeader({
  containerRef, hideAfter = 150, position = "fixed", disabled = false,
  className, children, onFocusCapture, onBlurCapture, ...props
}: ScrollHideHeaderProps) {
  const { scrollY } = useScroll({ container: containerRef })
  const reducedMotion = useReducedMotion()
  const [hidden, setHidden] = useState(false)
  const [focused, setFocused] = useState(false)

  useMotionValueEvent(scrollY, "change", current => {
    const previous = scrollY.getPrevious() ?? 0
    if (current === previous) return
    setHidden(current > previous && current > Math.max(0, hideAfter))
  })

  const isHidden = hidden && !focused && !disabled
  return <motion.header
    {...props}
    className={["scroll-hide-header", className].filter(Boolean).join(" ")}
    data-position={position}
    data-hidden={isHidden}
    initial={false}
    animate={{ y: isHidden ? "-100%" : "0%", opacity: isHidden ? 0 : 1 }}
    transition={{ duration: reducedMotion ? 0 : 0.3, ease: "easeInOut" }}
    onFocusCapture={event => { setFocused(true); onFocusCapture?.(event) }}
    onBlurCapture={event => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
        setFocused(false)
        setHidden(false)
      }
      onBlurCapture?.(event)
    }}
  >{children}</motion.header>
}

export default ScrollHideHeader
