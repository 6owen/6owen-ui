// Shared header, footer, and frame rulers, grouped by language.
import type { DeckChrome } from "../components/deck-content"

const chrome: Record<"en" | "zh", DeckChrome> = {
  en: {
    header: `
<header class="deck-site-header deck-full-width" data-nav="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
    ></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
    ></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
    ></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
    ></span
    ></div
  ><a class="deck-site-brand" href="/"
    ><img src="/assets/components/deckclip-media/deck-icon-128-a9aa63f1d.webp" alt="" width="24" height="24"
    ><span>ZedLike</span
    ></a
  ><button
    type="button"
    class="deck-site-button deck-site-menu-button"
    aria-label="Menu"
    aria-expanded="false"
    aria-controls="site-nav"
    data-sheet="true"
    ><span class="deck-site-burger"
    ></span
    ></button
  ><nav class="deck-site-links" id="site-nav" aria-label="Menu"
    ><div class="deck-site-menu" data-menu="true"
      ><button type="button" class="deck-site-menu-trigger" aria-expanded="false" aria-controls="nav-product">Product<svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true"
          ><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" stroke-width="1.2"
          ></path
          ></svg
        ></button
      ><span class="deck-site-group">Product</span
      ><div class="deck-site-menu-panel" id="nav-product"
        ><a href="#speed">Speed<span class="deck-site-hint">Find any copy in seconds</span
          ></a
        ><a href="#smart">Intelligence<span class="deck-site-hint">Understands what you copy</span
          ></a
        ><a href="#program">CLI<span class="deck-site-hint">Built for terminals and AI tools</span
          ></a
        ><a href="#plugins">Plugins<span class="deck-site-hint">Rework text with script plugins</span
          ></a
        ><a href="#privacy">Privacy<span class="deck-site-hint">Everything stays on your Mac</span
          ></a
        ></div
      ></div
    ><a href="/docs">Docs</a
    ><a href="/use-cases">Use cases</a
    ><a href="/compare">Compare</a
    ><a href="/changelog">Changelog</a
    ><div class="deck-site-menu" data-menu="true"
      ><button
        type="button"
        class="deck-site-menu-trigger"
        aria-expanded="false"
        aria-controls="nav-resources">Resources<svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true"
          ><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" stroke-width="1.2"
          ></path
          ></svg
        ></button
      ><span class="deck-site-group">Resources</span
      ><div class="deck-site-menu-panel" id="nav-resources"
        ><a href="/newsroom">Newsroom</a
        ><a href="/press">Press kit</a
        ><a href="/plugins">Script plugins</a
        ><a href="/support">Help</a
        ><a href="/feedback">Feedback</a
        ><a href="/security">Security</a
        ><a href="/about">About</a
        ><a href="/support-development">Support development</a
        ></div
      ></div
    ><span class="deck-site-sheet-git"
      ><a class="deck-site-button deck-site-github" href="/assets/components/zedlike-template.html"
        ><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"
          ><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
          ></path
          ></svg>GitHub<span class="deck-site-count"
          ><span
            class="deck-icon-symbol"
            data-sym="star-fill"
            aria-hidden="true"
            style="width:11.625300000000001px;height:11.062800000000001px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/star-fill-613d4190d.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/star-fill-613d4190d.png&quot;)"
          ></span
          ><span class="deck-count-label">1,505</span
          ></span
        ></a
      ></span
    ></nav
  ><div class="deck-site-nav-right"
    ><a class="deck-site-button deck-site-github" href="/assets/components/zedlike-template.html"
      ><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"
        ><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
        ></path
        ></svg>GitHub<span class="deck-site-count"
        ><span
          class="deck-icon-symbol"
          data-sym="star-fill"
          aria-hidden="true"
          style="width:11.625300000000001px;height:11.062800000000001px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/star-fill-613d4190d.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/star-fill-613d4190d.png&quot;)"
        ></span
        ><span class="deck-count-label">1,505</span
        ></span
      ></a
    ><a class="deck-site-button deck-site-primary" href="/download?start#install" rel="nofollow">Download<kbd class="deck-site-key">D</kbd
      ></a
    ></div
  ></header>
    `.trim(),
    footer: `
<footer class="deck-site-footer"
  ><div class="deck-site-footer-top"
    ><div class="deck-site-footer-brand"
      ><a class="deck-site-footer-logo" href="/"
        ><img
          src="/assets/components/deckclip-media/deck-icon-128-a9aa63f1d.webp"
          alt=""
          width="28"
          height="28"
          loading="lazy"
          decoding="async"
        ><span>ZedLike</span
        ></a
      ><p>Native, privacy-first clipboard manager for macOS.</p
      ><p class="deck-site-footer-meta"
        ><span>v1.4.7</span
        ><span>macOS 14 or later</span
        ></p
      ><span class="deck-site-footer-git-brand"
        ><a class="deck-site-button deck-site-github" href="/assets/components/zedlike-template.html"
          ><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"
            ><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
            ></path
            ></svg>ZedLike<span class="deck-site-count"
            ><span
              class="deck-icon-symbol"
              data-sym="star-fill"
              aria-hidden="true"
              style="width:11.625300000000001px;height:11.062800000000001px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/star-fill-613d4190d.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/star-fill-613d4190d.png&quot;)"
            ></span
            ><span class="deck-count-label">1,505</span
            ></span
          ></a
        ></span
      ></div
    ><div class="deck-site-footer-col"
      ><h2>ZedLike</h2
      ><a href="/download">Download</a
      ><a href="/changelog">Changelog</a
      ><a href="/docs">Docs</a
      ><a href="/plugins">Script plugins</a
      ><a href="/security">Security</a
      ><a href="/assets/components/zedlike-template.html">GitHub<span aria-hidden="true"> ↗</span
        ></a
      ></div
    ><div class="deck-site-footer-col"
      ><h2>Resources</h2
      ><a href="/newsroom">Newsroom</a
      ><a href="/press">Press kit</a
      ><a href="/use-cases">Use cases</a
      ><a href="/compare">Compare</a
      ></div
    ><div class="deck-site-footer-col"
      ><h2>Community</h2
      ><a href="/about">About</a
      ><a href="/support">Help</a
      ><a href="/feedback">Feedback</a
      ><a href="/survey">Survey</a
      ><a href="/support-development">Support development</a
      ></div
    ><div class="deck-site-footer-col"
      ><h2>Legal</h2
      ><a href="/privacy">Privacy</a
      ><a href="/terms">Terms</a
      ><a href="/eula">EULA</a
      ><a href="/license">License</a
      ><a href="/cla">CLA</a
      ></div
    ></div
  ><div data-deck-footer-wordmark=""
  ></div
  ><div class="deck-site-footer-bottom"
    ><span>© 2026 Yuze Pan</span
    ><span class="deck-site-footer-small"
      ><a href="/license">License</a
      ><a href="/privacy">Privacy</a
      ><a href="/terms">Terms</a
      ><a href="/zh-cn" hreflang="zh-CN">中文</a
      ></span
    ><span class="deck-site-footer-git"
      ><a class="deck-site-button deck-site-github" href="/assets/components/zedlike-template.html"
        ><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"
          ><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
          ></path
          ></svg>ZedLike<span class="deck-site-count"
          ><span
            class="deck-icon-symbol"
            data-sym="star-fill"
            aria-hidden="true"
            style="width:11.625300000000001px;height:11.062800000000001px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/star-fill-613d4190d.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/star-fill-613d4190d.png&quot;)"
          ></span
          ><span class="deck-count-label">1,505</span
          ></span
        ></a
      ></span
    ></div
  ></footer>
    `.trim(),
    rulers: `
<div class="deck-ruler deck-ruler-left" aria-hidden="true"></div
><div class="deck-ruler deck-ruler-right" aria-hidden="true"></div>
    `.trim(),
  },
  zh: {
    header: `
<header class="deck-site-header deck-full-width" data-nav="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
    ></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
    ></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
    ></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
    ></span
    ></div
  ><a class="deck-site-brand" href="/zh-cn"
    ><img src="/assets/components/deckclip-media/deck-icon-128-a9aa63f1d.webp" alt="" width="24" height="24"
    ><span>ZedLike</span
    ></a
  ><button
    type="button"
    class="deck-site-button deck-site-menu-button"
    aria-label="菜单"
    aria-expanded="false"
    aria-controls="site-nav"
    data-sheet="true"
    ><span class="deck-site-burger"
    ></span
    ></button
  ><nav class="deck-site-links" id="site-nav" aria-label="菜单"
    ><div class="deck-site-menu" data-menu="true"
      ><button type="button" class="deck-site-menu-trigger" aria-expanded="false" aria-controls="nav-product">产品<svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true"
          ><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" stroke-width="1.2"
          ></path
          ></svg
        ></button
      ><span class="deck-site-group">产品</span
      ><div class="deck-site-menu-panel" id="nav-product"
        ><a href="#speed">速度<span class="deck-site-hint">快速找回历史记录</span
          ></a
        ><a href="#smart">智能<span class="deck-site-hint">理解你复制的内容</span
          ></a
        ><a href="#program">命令行<span class="deck-site-hint">接入终端与 AI 工具</span
          ></a
        ><a href="#plugins">插件<span class="deck-site-hint">用脚本插件处理文本</span
          ></a
        ><a href="#privacy">隐私<span class="deck-site-hint">数据只留在你的 Mac</span
          ></a
        ></div
      ></div
    ><a href="/zh-cn/docs">文档</a
    ><a href="/zh-cn/use-cases">使用场景</a
    ><a href="/zh-cn/compare">对比</a
    ><a href="/zh-cn/changelog">更新日志</a
    ><div class="deck-site-menu" data-menu="true"
      ><button
        type="button"
        class="deck-site-menu-trigger"
        aria-expanded="false"
        aria-controls="nav-resources">资源<svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true"
          ><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" stroke-width="1.2"
          ></path
          ></svg
        ></button
      ><span class="deck-site-group">资源</span
      ><div class="deck-site-menu-panel" id="nav-resources"
        ><a href="/zh-cn/newsroom">新闻中心</a
        ><a href="/zh-cn/press">媒体资料</a
        ><a href="/zh-cn/plugins">脚本插件</a
        ><a href="/zh-cn/support">帮助</a
        ><a href="/zh-cn/feedback">反馈</a
        ><a href="/zh-cn/security">安全</a
        ><a href="/zh-cn/about">关于</a
        ><a href="/zh-cn/support-development">支持开发</a
        ></div
      ></div
    ><span class="deck-site-sheet-git"
      ><a class="deck-site-button deck-site-github" href="/assets/components/zedlike-template.html"
        ><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"
          ><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
          ></path
          ></svg>GitHub<span class="deck-site-count"
          ><span
            class="deck-icon-symbol"
            data-sym="star-fill"
            aria-hidden="true"
            style="width:11.625300000000001px;height:11.062800000000001px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/star-fill-613d4190d.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/star-fill-613d4190d.png&quot;)"
          ></span
          ><span class="deck-count-label">1,505</span
          ></span
        ></a
      ></span
    ></nav
  ><div class="deck-site-nav-right"
    ><a class="deck-site-button deck-site-github" href="/assets/components/zedlike-template.html"
      ><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"
        ><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
        ></path
        ></svg>GitHub<span class="deck-site-count"
        ><span
          class="deck-icon-symbol"
          data-sym="star-fill"
          aria-hidden="true"
          style="width:11.625300000000001px;height:11.062800000000001px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/star-fill-613d4190d.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/star-fill-613d4190d.png&quot;)"
        ></span
        ><span class="deck-count-label">1,505</span
        ></span
      ></a
    ><a class="deck-site-button deck-site-primary" href="/zh-cn/download?start#install" rel="nofollow">下载<kbd class="deck-site-key">D</kbd
      ></a
    ></div
  ></header>
    `.trim(),
    footer: `
<footer class="deck-site-footer"
  ><div class="deck-site-footer-top"
    ><div class="deck-site-footer-brand"
      ><a class="deck-site-footer-logo" href="/zh-cn"
        ><img
          src="/assets/components/deckclip-media/deck-icon-128-a9aa63f1d.webp"
          alt=""
          width="28"
          height="28"
          loading="lazy"
          decoding="async"
        ><span>ZedLike</span
        ></a
      ><p>注重隐私的原生 macOS 剪贴板管理器。</p
      ><p class="deck-site-footer-meta"
        ><span>v1.4.7</span
        ><span>macOS 14 及以上</span
        ></p
      ><span class="deck-site-footer-git-brand"
        ><a class="deck-site-button deck-site-github" href="/assets/components/zedlike-template.html"
          ><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"
            ><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
            ></path
            ></svg>ZedLike<span class="deck-site-count"
            ><span
              class="deck-icon-symbol"
              data-sym="star-fill"
              aria-hidden="true"
              style="width:11.625300000000001px;height:11.062800000000001px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/star-fill-613d4190d.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/star-fill-613d4190d.png&quot;)"
            ></span
            ><span class="deck-count-label">1,505</span
            ></span
          ></a
        ></span
      ></div
    ><div class="deck-site-footer-col"
      ><h2>ZedLike</h2
      ><a href="/zh-cn/download">下载</a
      ><a href="/zh-cn/changelog">更新日志</a
      ><a href="/zh-cn/docs">文档</a
      ><a href="/zh-cn/plugins">脚本插件</a
      ><a href="/zh-cn/security">安全</a
      ><a href="/assets/components/zedlike-template.html">GitHub<span aria-hidden="true"> ↗</span
        ></a
      ></div
    ><div class="deck-site-footer-col"
      ><h2>资源</h2
      ><a href="/zh-cn/newsroom">新闻中心</a
      ><a href="/zh-cn/press">媒体资料</a
      ><a href="/zh-cn/use-cases">使用场景</a
      ><a href="/zh-cn/compare">对比</a
      ></div
    ><div class="deck-site-footer-col"
      ><h2>社区</h2
      ><a href="/zh-cn/about">关于</a
      ><a href="/zh-cn/support">帮助</a
      ><a href="/zh-cn/feedback">反馈</a
      ><a href="/zh-cn/survey">用户调查</a
      ><a href="/zh-cn/support-development">支持开发</a
      ></div
    ><div class="deck-site-footer-col"
      ><h2>法律</h2
      ><a href="/zh-cn/privacy">隐私政策</a
      ><a href="/zh-cn/terms">服务条款</a
      ><a href="/zh-cn/eula">最终用户许可协议</a
      ><a href="/zh-cn/license">许可协议</a
      ><a href="/zh-cn/cla">贡献者许可协议</a
      ></div
    ></div
  ><div data-deck-footer-wordmark=""
  ></div
  ><div class="deck-site-footer-bottom"
    ><span>© 2026 潘禹泽</span
    ><span class="deck-site-footer-small"
      ><a href="/zh-cn/license">许可协议</a
      ><a href="/zh-cn/privacy">隐私政策</a
      ><a href="/zh-cn/terms">服务条款</a
      ><a href="/" hreflang="en">English</a
      ></span
    ><span class="deck-site-footer-git"
      ><a class="deck-site-button deck-site-github" href="/assets/components/zedlike-template.html"
        ><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"
          ><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
          ></path
          ></svg>ZedLike<span class="deck-site-count"
          ><span
            class="deck-icon-symbol"
            data-sym="star-fill"
            aria-hidden="true"
            style="width:11.625300000000001px;height:11.062800000000001px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/star-fill-613d4190d.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/star-fill-613d4190d.png&quot;)"
          ></span
          ><span class="deck-count-label">1,505</span
          ></span
        ></a
      ></span
    ></div
  ></footer>
    `.trim(),
    rulers: `
<div class="deck-ruler deck-ruler-left" aria-hidden="true"></div
><div class="deck-ruler deck-ruler-right" aria-hidden="true"></div>
    `.trim(),
  },
}

export default chrome
