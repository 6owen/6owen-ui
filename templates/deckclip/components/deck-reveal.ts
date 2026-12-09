const revealGroups = [
  [".deck-section-heading-head[data-reveal], .deck-site-proof", ":scope > :is(h2, p)"],
  [
    ".deck-highlights-cell[data-reveal]",
    ":scope > :is(h3, p, time), :scope > .deck-highlights-release > span, " +
    ":scope > ul > li, :scope > a > h3, :scope > a > ul > li",
  ],
  [".deck-plugins-featured[data-reveal] .deck-plugins-card", ".deck-plugins-card-name, .deck-plugins-card-description"],
  [".deck-site-closing", ".deck-section-heading-dim > h2, .deck-site-hero-lead"],
] as const

export function revealHomeContent(main: HTMLElement) {
  if (typeof IntersectionObserver !== "function" || typeof Element.prototype.getAnimations !== "function"
    || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

  const pending = new Map<HTMLElement, HTMLElement[]>()
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const group = entry.target as HTMLElement
      const lines = pending.get(group)
      if (!lines) continue

      observer.unobserve(group)
      group.classList.add("is-shown")
      const transitions = lines.flatMap(line => line.getAnimations().map(animation => animation.finished))
      void Promise.allSettled(transitions).then(() => clear(group))
    }
  }, { rootMargin: "0px 0px -24px 0px" })

  function clear(group: HTMLElement) {
    const lines = pending.get(group)
    if (!lines) return
    pending.delete(group)
    observer.unobserve(group)
    group.classList.remove("t-stagger", "is-shown")
    for (const line of lines) {
      line.classList.remove("t-stagger-line", "t-stagger-line--2")
      line.style.removeProperty("--deck-reveal-index")
    }
  }

  for (const [groupSelector, lineSelector] of revealGroups) {
    for (const group of main.querySelectorAll<HTMLElement>(groupSelector)) {
      // Keep content already visible at load or at a deep link in its resting state.
      if (group.getBoundingClientRect().top < window.innerHeight) continue
      const lines = Array.from(group.querySelectorAll<HTMLElement>(lineSelector))
      if (!lines.length) continue
      pending.set(group, lines)
      group.classList.add("t-stagger")
      lines.forEach((line, index) => {
        line.classList.add("t-stagger-line")
        if (index === 1) line.classList.add("t-stagger-line--2")
        if (index > 1) line.style.setProperty("--deck-reveal-index", String(index))
      })
      observer.observe(group)
    }
  }

  function revealFocused(event: FocusEvent) {
    if (!(event.target instanceof Element)) return
    const group = event.target.closest<HTMLElement>(".t-stagger")
    if (group) clear(group)
  }

  function revealLinkedSection() {
    let id: string
    try {
      id = decodeURIComponent(window.location.hash.slice(1))
    } catch {
      return
    }
    const target = document.getElementById(id)
    if (!target || !main.contains(target)) return
    for (const group of pending.keys()) {
      if (target.contains(group) || group.contains(target)) clear(group)
    }
  }

  revealLinkedSection()
  main.addEventListener("focusin", revealFocused)
  window.addEventListener("hashchange", revealLinkedSection)
  return () => {
    observer.disconnect()
    main.removeEventListener("focusin", revealFocused)
    window.removeEventListener("hashchange", revealLinkedSection)
    for (const group of pending.keys()) clear(group)
  }
}
