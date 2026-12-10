/* Local browser behaviors for the captured Rex markup. */
(() => {
  const assetRoot = new URL(".", document.currentScript.src)
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)")
  let openMenuButton = null
  let docsIndex
  const query = selector => document.querySelector(selector)

  function toggleMenu(button, open) {
    const menu = document.getElementById(button.getAttribute("aria-controls"))
    if (!menu) return
    button.classList.toggle("open", open)
    button.setAttribute("aria-expanded", String(open))
    button.setAttribute("aria-label", open ? "Close menu" : "Open menu")
    menu.classList.toggle("open", open)
    menu.toggleAttribute("inert", !open)
    button.closest("header")?.querySelector(".menu-logo")?.classList.toggle("open", open)
    openMenuButton = open ? button : null
    if (open) menu.focus({ preventScroll: true })
  }

  function activateClient(button) {
    const tabs = [...button.closest('[role="tablist"]').querySelectorAll('[role="tab"]')]
    const selected = tabs.indexOf(button)
    tabs.forEach((tab, index) => {
      tab.setAttribute("aria-selected", String(index === selected))
      tab.tabIndex = index === selected ? 0 : -1
    })
    document.querySelectorAll("#client-shots .client-shot").forEach((shot, index) => {
      shot.classList.toggle("shown", index === selected)
      shot.setAttribute("aria-hidden", String(index !== selected))
    })
  }

  function displaySearch(search) {
    const input = search.querySelector("input")
    search.showModal()
    input?.focus()
    if (search.dataset.prepared) return
    search.dataset.prepared = "true"
    const results = document.createElement("div")
    results.className = "flex flex-col gap-1 overflow-y-auto px-4 pb-4"
    input?.parentElement?.after(results)
    async function update() {
      if (!input) return
      const term = input.value.trim().toLowerCase()
      results.replaceChildren()
      if (!term) return
      docsIndex ??= fetch(new URL("docs-index.json", assetRoot)).then(response => response.json())
      const rows = await docsIndex
      if (term !== input.value.trim().toLowerCase()) return
      for (const row of rows.filter(item => item.title.toLowerCase().includes(term)).slice(0, 12)) {
        const link = document.createElement("a")
        link.className = "rounded-panel px-3 py-2 hover:bg-wash text-ink"
        link.href = row.href
        link.textContent = row.title
        results.append(link)
      }
      if (!results.childElementCount) results.textContent = "No matching pages."
    }
    input?.addEventListener("input", () => update().catch(() => { results.textContent = "Search is unavailable." }))
  }

  function activatePanel(tab) {
    const tablist = tab.closest('[role="tablist"]')
    if (!tablist || !tab.getAttribute("aria-controls")) return
    for (const item of tablist.querySelectorAll('[role="tab"]')) {
      const active = item === tab
      const panel = document.getElementById(item.getAttribute("aria-controls"))
      item.setAttribute("aria-selected", String(active))
      item.classList.toggle("bg-wash", active)
      item.classList.toggle("text-ink", active)
      item.classList.toggle("text-soft", !active)
      if (panel) panel.hidden = !active
    }
  }

  document.addEventListener("click", event => {
    const button = event.target.closest?.("button")
    if (button?.matches(".menu-toggle")) {
      toggleMenu(button, button.getAttribute("aria-expanded") !== "true")
      return
    }
    if (event.target.matches?.("dialog[open]")) {
      event.target.close()
      return
    }
    if (!button) return
    if (button.matches("[data-close], [aria-label='Close search'], [aria-label='Close']")) {
      button.closest("dialog")?.close()
      return
    }
    const dialogId = button.getAttribute("aria-controls")
    const dialog = dialogId && document.getElementById(dialogId)
    if (dialog instanceof HTMLDialogElement) {
      dialog.showModal()
      return
    }
    if (button.matches("button.trigger") && button.parentElement.querySelector("dialog.search")) {
      displaySearch(button.parentElement.querySelector("dialog.search"))
      return
    }
    if (button.matches(".primitive-head")) {
      const expanded = button.getAttribute("aria-expanded") === "true"
      for (const other of button.closest(".primitives").querySelectorAll(".primitive-head")) {
        const active = other === button && !expanded
        other.setAttribute("aria-expanded", String(active))
        other.closest("li").classList.toggle("open", active)
      }
      return
    }
    if (button.matches('[role="tab"][aria-controls="client-shots"]')) {
      activateClient(button)
      return
    }
    if (button.matches('[role="tab"][aria-controls]')) activatePanel(button)
    if (button.matches('[aria-label="Copy command"]')) {
      const text = button.parentElement.parentElement.querySelector("pre")?.innerText
      if (text && navigator.clipboard) navigator.clipboard.writeText(text).then(() => {
        button.setAttribute("aria-label", "Copied")
        setTimeout(() => button.setAttribute("aria-label", "Copy command"), 1500)
      }).catch(() => {})
    }
  })

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && openMenuButton) {
      const button = openMenuButton
      toggleMenu(button, false)
      button.focus()
      return
    }
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      const search = query("dialog.search")
      if (search && !search.open) {
        event.preventDefault()
        displaySearch(search)
      }
    }
    if (event.target.matches?.('[role="tab"][aria-controls="client-shots"]') && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
      const tabs = [...event.target.closest('[role="tablist"]').querySelectorAll('[role="tab"]')]
      const direction = event.key === "ArrowLeft" ? -1 : 1
      const tab = tabs[(tabs.indexOf(event.target) + direction + tabs.length) % tabs.length]
      event.preventDefault()
      activateClient(tab)
      tab.focus()
    }
  })

  document.addEventListener("submit", event => {
    const form = event.target
    if (!form.matches("[data-rex-local-form]")) return
    event.preventDefault()
    const message = form.querySelector('[role="status"]') ?? document.createElement("p")
    message.className = "text-small text-muted"
    message.setAttribute("role", "status")
    message.textContent = "Preview only. Your address was not sent."
    if (!message.parentElement) form.after(message)
    form.reset()
  })

  const platform = new URLSearchParams(location.search).get("platform")
  if (platform && ["mac", "ios", "windows", "server"].includes(platform)) {
    for (const item of document.querySelectorAll("li.release[id]")) item.hidden = !item.id.startsWith(platform + "-")
    for (const item of document.querySelectorAll('nav[aria-label="Platforms"] a')) {
      const selected = new URL(item.href).searchParams.get("platform") === platform
      if (selected) item.setAttribute("aria-current", "page")
      else item.removeAttribute("aria-current")
    }
  }

  const nav = query("header.rex-nav.float")
  if (nav) {
    const hero = query(".masthead")
    function syncHeader() {
      const visible = Boolean(openMenuButton) || (hero ? hero.getBoundingClientRect().bottom < 110 : scrollY > 100)
      nav.classList.toggle("shown", visible)
      nav.toggleAttribute("inert", !visible)
    }
    window.addEventListener("scroll", syncHeader, { passive: true })
    window.addEventListener("resize", syncHeader)
    syncHeader()
  }
  const art = query(".hero-art")
  art?.setAttribute("data-mounted", "")

  if (!reducedMotion.matches && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        const video = target.parentElement.querySelector("video.rex-snapshot-video")
        if (video && !isIntersecting) {
          video.pause()
          continue
        }
        if (video) {
          video.play().catch(() => {})
          continue
        }
        if (!isIntersecting) continue
        const motion = document.createElement("video")
        motion.className = "rex-snapshot-video"
        motion.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;opacity:0"
        motion.muted = true
        motion.loop = true
        motion.playsInline = true
        motion.setAttribute("aria-hidden", "true")
        motion.addEventListener("playing", () => { motion.style.opacity = "1" }, { once: true })
        motion.src = matchMedia("(max-width: 640px)").matches && target.dataset.rexVideoNarrow
          ? target.dataset.rexVideoNarrow
          : target.dataset.rexVideo
        target.after(motion)
        motion.play().catch(() => {})
      }
    }, { rootMargin: "100px" })
    document.querySelectorAll("picture[data-rex-video]").forEach(picture => observer.observe(picture))
  }
})()
