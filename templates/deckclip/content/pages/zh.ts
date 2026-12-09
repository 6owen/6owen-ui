// Page markup captured from Deck. Keep links, content, and responsive styling together.
// Simplified Chinese pages

import type { DeckPage } from "../../components/deck-content"

const pages: Record<string, DeckPage> = {
  "/zh-cn": {
    locale: "zh",
    title: "ZedLike — Mac 重度用户的剪贴板管理器",
    description: "注重隐私的原生 macOS 剪贴板管理器。高速、私密，专为效率与 AI 时代打造。",
    main: `
<main
  ><section
    ><div class="deck-site-hero-top deck-grid-texture deck-full-width"
      ><canvas
        class="deck-section-heading-canvas deck-section-heading-tint"
        aria-hidden="true"
        data-deck-ink=""
        style="background-image: url(&quot;/assets/components/deckclip-media/ink-zh-hero.png&quot;); --deck-ink-mobile: url(&quot;/assets/components/deckclip-media/ink-zh-hero-mobile.png&quot;);"
      ></canvas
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
      ><h1 class="deck-site-hero-title"
        ><span class="deck-site-word-spaced">Mac</span
        ><span>重度用户的剪贴板管理器</span
        ></h1
      ><p class="deck-site-hero-lead"
        ><span>高速、私密，</span
        ><span>专为效率与 AI 时代打造。</span
        ></p
      ></div
    ><div class="deck-site-hero-artwork"
      ><img
        class="deck-artwork-backdrop"
        src="/assets/components/deckclip-media/painting-9368d2f57.webp"
        srcset="/assets/components/deckclip-media/painting-1200-b374cd155.webp 1200w, /assets/components/deckclip-media/painting-1800-aa42019f5.webp 1800w, /assets/components/deckclip-media/painting-2400-4cff70a5b.webp 2400w, /assets/components/deckclip-media/painting-9368d2f57.webp 3200w"
        sizes="(max-width: 760px) 150vw, 1200px"
        alt=""
        aria-hidden="true"
        draggable="false"
        style="object-position:50% 70%"
        fetchpriority="high"
      ><div
        class="deck-clipboard-viewport deck-clipboard-unmeasured"
        tabindex="0"
        role="application"
        aria-label="ZedLike"
        ><div
          class="deck-clipboard-scene "
          style="width:1200px;height:660px;transform:translateX(0px) scale(1)"
          ></div
        ></div
      ></div
    ><div class="deck-shortcuts-bar deck-full-width-top"
      ><div class="deck-registration-marks" aria-hidden="true"
        ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
        ></span
        ><span class="deck-registration-mark deck-mark-top deck-mark-left"
        ></span
        ><span class="deck-registration-mark deck-mark-top deck-mark-right"
        ></span
        ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
        ></span
        ></div
      ><ul class="deck-shortcuts-list"
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd>⌘</kbd
            ><kbd>⇧</kbd
            ><kbd>V</kbd
            ></span
          ><span class="deck-shortcuts-label">打开</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd>←</kbd
            ><kbd>→</kbd
            ></span
          ><span class="deck-shortcuts-label">选择</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd>↩</kbd
            ></span
          ><span class="deck-shortcuts-label">粘贴</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd>⇧</kbd
            ><kbd>↩</kbd
            ></span
          ><span class="deck-shortcuts-label">纯文本</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd>空格</kbd
            ></span
          ><span class="deck-shortcuts-label">预览</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd>⌘</kbd
            ><kbd class="deck-shortcuts-wide">1–9</kbd
            ></span
          ><span class="deck-shortcuts-label">快速粘贴</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd>⌥</kbd
            ><kbd>Q</kbd
            ></span
          ><span class="deck-shortcuts-label">队列</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd class="deck-shortcuts-wide">Tab</kbd
            ></span
          ><span class="deck-shortcuts-label">筛选</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd>/</kbd
            ></span
          ><span class="deck-shortcuts-label">规则</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd class="deck-shortcuts-wide">Esc</kbd
            ></span
          ><span class="deck-shortcuts-label">返回</span
          ></li
        ></ul
      ></div
    ><div class="deck-site-product-bar deck-full-width-top"
      ><div class="deck-registration-marks" aria-hidden="true"
        ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
        ></span
        ><span class="deck-registration-mark deck-mark-top deck-mark-left"
        ></span
        ><span class="deck-registration-mark deck-mark-top deck-mark-right"
        ></span
        ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
        ></span
        ></div
      ><img
        src="/assets/components/deckclip-media/deck-icon-128-a9aa63f1d.webp"
        alt=""
        width="56"
        height="56"
        class="deck-site-product-icon"
      ><div class="deck-site-product-text"
        ><p class="deck-site-product-name">ZedLike<span class="deck-site-dim-line" aria-hidden="true"
          ></span
          ><span class="deck-site-version">v1.4.7</span
          ></p
        ><p class="deck-site-product-tagline">注重隐私的原生 macOS 剪贴板管理器。</p
        ></div
      ><div class="deck-site-product-actions"
        ><button
          type="button"
          class="deck-site-button"
          title="brew install --cask yuzeguitarist/deck/deckclip"
          aria-label="通过 Homebrew 安装: brew install --cask yuzeguitarist/deck/deckclip"
          ><span aria-live="polite">通过 Homebrew 安装</span
          ></button
        ><a class="deck-site-button deck-site-primary" href="/zh-cn/download?start#install" rel="nofollow">下载<kbd class="deck-site-key">D</kbd
          ></a
        ></div
      ></div
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
      ></span
      ></div
    ></div
  ><section class="deck-site-proof"
    ><p
      ><span class="deck-site-proof-figure"
        ><span class="deck-count-label"
          ><span aria-hidden="true">1,505</span
          ><span>1,505</span
          ></span
        ></span> <!-- -->个 GitHub Star</p
    ><p>免费使用，个人与商业皆可</p
    ><p>受 <a href="/assets/components/zedlike-template.html">Mac张</a>、<a href="/assets/components/zedlike-template.html">阮一峰《科技爱好者周刊》</a>推荐</p
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
      ></span
      ></div
    ></div
  ><section id="speed" class="deck-site-section"
    ><div class="deck-section-heading-head-box"
      ><canvas
        class="deck-section-heading-canvas deck-section-heading-full"
        aria-hidden="true"
        data-deck-ink=""
        style="background-image: url(&quot;/assets/components/deckclip-media/ink-zh-speed.png&quot;);"
      ></canvas
      ><div class="deck-section-heading-head  deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">快速找回历史记录</h2
        ><p class="deck-section-heading-head-lead">瞬时检索与粘贴，不打断当前工作流。</p
        ></div
      ></div
    ><div class="deck-walkthrough-story"
      ><div class="deck-walkthrough-chapter-row" style="--n:4"
        ><i class="deck-walkthrough-bar" aria-hidden="true"
        ></i
        ><i class="deck-walkthrough-bar" aria-hidden="true"
        ></i
        ><ol class="deck-walkthrough-chapters" role="tablist"
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="true" class="deck-walkthrough-chapter-active"
              ><b>即时搜索</b
              ><span class="deck-walkthrough-chapter-body">在繁杂的历史记录中，迅速定位目标。</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>快捷粘贴</b
              ><span class="deck-walkthrough-chapter-body">常用记录一步直达，省去反复翻找。</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>队列粘贴</b
              ><span class="deck-walkthrough-chapter-body">批量收集多条内容，按顺序依次贴回。</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>规则筛选</b
              ><span class="deck-walkthrough-chapter-body">按应用、类型或时间，精准缩小范围。</span
              ></button
            ></li
          ></ol
        ><div class="deck-walkthrough-chapter-now" aria-hidden="true"
          ><p data-on="true">在繁杂的历史记录中，迅速定位目标。</p
          ><p data-on="false">常用记录一步直达，省去反复翻找。</p
          ><p data-on="false">批量收集多条内容，按顺序依次贴回。</p
          ><p data-on="false">按应用、类型或时间，精准缩小范围。</p
          ></div
        ></div
      ><div class="deck-walkthrough-stage"
        ><img
          class="deck-artwork-backdrop"
          src="/assets/components/deckclip-media/bg-speed-d07d68c3d.webp"
          srcset="/assets/components/deckclip-media/bg-speed-800-e8b32a67a.webp 800w, /assets/components/deckclip-media/bg-speed-1200-3f6414050.webp 1200w, /assets/components/deckclip-media/bg-speed-d07d68c3d.webp 1672w"
          sizes="(max-width: 760px) 100vw, 1280px"
          alt=""
          aria-hidden="true"
          draggable="false"
          style="object-position:50% 60%"
          loading="lazy"
          decoding="async"
        ><div class="deck-walkthrough-fit" style="height:524px"
          ><div
            class="deck-walkthrough-design deck-clipboard-tokens"
            style="width:1120px;height:524px;transform:translateX(0px) scale(1)"
            ></div
          ></div
        ></div
      ></div
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
      ></span
      ></div
    ></div
  ><section id="smart" class="deck-site-section"
    ><div class="deck-section-heading-head-box"
      ><canvas
        class="deck-section-heading-canvas "
        aria-hidden="true"
        data-deck-ink=""
        style="background-image: url(&quot;/assets/components/deckclip-media/ink-zh-smart.png&quot;);"
      ></canvas
      ><div class="deck-section-heading-head  deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">理解你复制的内容</h2
        ><p class="deck-section-heading-head-lead">本地识别内容类型与语义，直接呈现关键信息。</p
        ></div
      ></div
    ><div class="deck-walkthrough-story"
      ><div class="deck-walkthrough-chapter-row" style="--n:5"
        ><i class="deck-walkthrough-bar" aria-hidden="true"
        ></i
        ><i class="deck-walkthrough-bar" aria-hidden="true"
        ></i
        ><ol class="deck-walkthrough-chapters" role="tablist"
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="true" class="deck-walkthrough-chapter-active"
              ><b>JWT 解码</b
              ><span class="deck-walkthrough-chapter-body">直接查看解码后的 Header 与 Payload</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>链接净化</b
              ><span class="deck-walkthrough-chapter-body">自动去除追踪参数，只留干净链接</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>图片文字识别</b
              ><span class="deck-walkthrough-chapter-body">截图中的文字也能直接搜索</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>代码溯源</b
              ><span class="deck-walkthrough-chapter-body">识别编程语言，保留来源文件与行号</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>算式计算</b
              ><span class="deck-walkthrough-chapter-body">表达式自动求值，结果直观显示</span
              ></button
            ></li
          ></ol
        ><div class="deck-walkthrough-chapter-now" aria-hidden="true"
          ><p data-on="true">直接查看解码后的 Header 与 Payload</p
          ><p data-on="false">自动去除追踪参数，只留干净链接</p
          ><p data-on="false">截图中的文字也能直接搜索</p
          ><p data-on="false">识别编程语言，保留来源文件与行号</p
          ><p data-on="false">表达式自动求值，结果直观显示</p
          ></div
        ></div
      ><div class="deck-walkthrough-stage"
        ><img
          class="deck-artwork-backdrop"
          src="/assets/components/deckclip-media/bg-smart-de59c96ef.webp"
          srcset="/assets/components/deckclip-media/bg-smart-800-ee619d456.webp 800w, /assets/components/deckclip-media/bg-smart-1200-439104ef3.webp 1200w, /assets/components/deckclip-media/bg-smart-de59c96ef.webp 1448w"
          sizes="(max-width: 760px) 100vw, 1280px"
          alt=""
          aria-hidden="true"
          draggable="false"
          style="object-position:50% 50%"
          loading="lazy"
          decoding="async"
        ><div class="deck-walkthrough-fit" style="height:600px"
          ><div
            class="deck-walkthrough-design deck-clipboard-tokens"
            style="width:1120px;height:600px;transform:translateX(0px) scale(1)"
            ></div
          ></div
        ></div
      ></div
    ><ul class="deck-highlights-grid3"
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>本地语义搜索</h3
        ><p>记不清原话也能按含义找回，全程本地运行。</p
        ></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>代码来源跳转</h3
        ><p>保留编辑器文件路径与行号，随时一键跳回。</p
        ></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>内置 AI 助手</h3
        ><p>直接提问或改写剪贴板内容，支持云端与本地模型。</p
        ></li
      ></ul
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
      ></span
      ></div
    ></div
  ><section id="program" class="deck-site-section"
    ><div class="deck-section-heading-head-box"
      ><canvas
        class="deck-section-heading-canvas deck-section-heading-full"
        aria-hidden="true"
        data-deck-ink=""
        style="background-image: url(&quot;/assets/components/deckclip-media/ink-zh-program.png&quot;);"
      ></canvas
      ><div class="deck-section-heading-head  deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">接入终端与 AI 工具</h2
        ><p class="deck-section-heading-head-lead">通过命令行与 MCP，让脚本和 AI 直接调用剪贴板。</p
        ></div
      ></div
    ><div class="deck-terminal-story"
      ><div class="deck-walkthrough-chapter-row" style="--n:4"
        ><i class="deck-walkthrough-bar" aria-hidden="true"
        ></i
        ><i class="deck-walkthrough-bar" aria-hidden="true"
        ></i
        ><ol class="deck-walkthrough-chapters" role="tablist"
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="true" class="deck-walkthrough-chapter-active"
              ><b>read</b
              ><span class="deck-walkthrough-chapter-body">读取最新记录，支持 JSON 结构化输出。</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>write</b
              ><span class="deck-walkthrough-chapter-body">将命令输出写入剪贴板并归类标签。</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>ai</b
              ><span class="deck-walkthrough-chapter-body">在终端里直接调用 AI 处理剪贴板文本。</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>mcp</b
              ><span class="deck-walkthrough-chapter-body">让 Claude、Cursor、Codex 直接访问剪贴板。</span
              ></button
            ></li
          ></ol
        ><div class="deck-walkthrough-chapter-now" aria-hidden="true"
          ><p data-on="true">读取最新记录，支持 JSON 结构化输出。</p
          ><p data-on="false">将命令输出写入剪贴板并归类标签。</p
          ><p data-on="false">在终端里直接调用 AI 处理剪贴板文本。</p
          ><p data-on="false">让 Claude、Cursor、Codex 直接访问剪贴板。</p
          ></div
        ></div
      ><div class="deck-walkthrough-stage"
        ><img
          class="deck-artwork-backdrop"
          src="/assets/components/deckclip-media/bg-cli-6778aaeb7.webp"
          srcset="/assets/components/deckclip-media/bg-cli-800-192272f48.webp 800w, /assets/components/deckclip-media/bg-cli-1200-997863269.webp 1200w, /assets/components/deckclip-media/bg-cli-6778aaeb7.webp 1672w"
          sizes="(max-width: 760px) 100vw, 1280px"
          alt=""
          aria-hidden="true"
          draggable="false"
          style="object-position:50% 50%"
          loading="lazy"
          decoding="async"
        ><div class="deck-walkthrough-fit" style="height:720px"
          ><div
            class="deck-walkthrough-design deck-clipboard-tokens"
            style="width:1120px;height:720px;transform:translateX(0px) scale(1)"
            ></div
          ></div
        ></div
      ></div
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
      ></span
      ></div
    ></div
  ><section id="plugins" class="deck-site-section"
    ><div class="deck-section-heading-head-box"
      ><canvas
        class="deck-section-heading-canvas deck-section-heading-full"
        aria-hidden="true"
        data-deck-ink=""
        style="background-image: url(&quot;/assets/components/deckclip-media/ink-zh-plugins.png&quot;);"
      ></canvas
      ><div class="deck-section-heading-head  deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">用脚本插件处理文本</h2
        ><p class="deck-section-heading-head-lead">用小脚本排序、清理、转换复制的文本。</p
        ><div class="deck-plugins-hero-actions"
          ><a class="deck-site-button" href="/zh-cn/plugins">查看全部插件<span
              class="deck-plugins-symbol deck-plugins-sym-forward deck-plugins-chevron"
              aria-hidden="true"
            ></span
            ></a
          ><a class="deck-site-button" href="/assets/components/zedlike-template.html">发布插件</a
          ></div
        ></div
      ></div
    ><ul class="deck-plugins-grid deck-plugins-featured deck-rise" data-reveal=""
      ><li
        ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
          ><span class="deck-plugins-plot" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-corners" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-card-top"
            ><span class="deck-plugins-card-name">十六进制颜色转 RGB</span
            ><span class="deck-plugins-downloads" aria-label="下载：4"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>4</span
            ></span
          ><span class="deck-plugins-card-description">把 #FF8800、#FF880080 这类十六进制颜色转为 rgb() 或 rgba()，其余文字不变</span
          ><span class="deck-plugins-card-author"
            ><span class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small" aria-hidden="true"
            ></span
            ><span class="deck-plugins-ellipsis">ZedLike</span
            ></span
          ></a
        ></li
      ><li
        ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
          ><span class="deck-plugins-plot" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-corners" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-card-top"
            ><span class="deck-plugins-card-name">合并连续空格</span
            ><span class="deck-plugins-downloads" aria-label="下载：2"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>2</span
            ></span
          ><span class="deck-plugins-card-description">将连续的空格和制表符合并成一个空格，换行不变</span
          ><span class="deck-plugins-card-author"
            ><span class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small" aria-hidden="true"
            ></span
            ><span class="deck-plugins-ellipsis">ZedLike</span
            ></span
          ></a
        ></li
      ><li
        ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
          ><span class="deck-plugins-plot" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-corners" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-card-top"
            ><span class="deck-plugins-card-name">表格转 Markdown</span
            ><span class="deck-plugins-downloads" aria-label="下载：1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">把从电子表格复制的表格或 CSV 转为 Markdown 表格，首行作为表头</span
          ><span class="deck-plugins-card-author"
            ><span class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small" aria-hidden="true"
            ></span
            ><span class="deck-plugins-ellipsis">ZedLike</span
            ></span
          ></a
        ></li
      ><li
        ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
          ><span class="deck-plugins-plot" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-corners" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-card-top"
            ><span class="deck-plugins-card-name">单词首字母大写</span
            ><span class="deck-plugins-downloads" aria-label="下载：1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">将每个单词的首字母改为大写，其余字母不变</span
          ><span class="deck-plugins-card-author"
            ><span class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small" aria-hidden="true"
            ></span
            ><span class="deck-plugins-ellipsis">ZedLike</span
            ></span
          ></a
        ></li
      ><li
        ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
          ><span class="deck-plugins-plot" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-corners" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-card-top"
            ><span class="deck-plugins-card-name">反转行顺序</span
            ><span class="deck-plugins-downloads" aria-label="下载：1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">颠倒各行的先后顺序</span
          ><span class="deck-plugins-card-author"
            ><span class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small" aria-hidden="true"
            ></span
            ><span class="deck-plugins-ellipsis">ZedLike</span
            ></span
          ></a
        ></li
      ><li
        ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
          ><span class="deck-plugins-plot" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-corners" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-card-top"
            ><span class="deck-plugins-card-name">各行按字母排序</span
            ><span class="deck-plugins-downloads" aria-label="下载：1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">将各行按 A 到 Z 排序，不区分大小写和变音符号</span
          ><span class="deck-plugins-card-author"
            ><span class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small" aria-hidden="true"
            ></span
            ><span class="deck-plugins-ellipsis">ZedLike</span
            ></span
          ></a
        ></li
      ><li
        ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
          ><span class="deck-plugins-plot" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-corners" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-card-top"
            ><span class="deck-plugins-card-name">合并为一行</span
            ><span class="deck-plugins-downloads" aria-label="下载：1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">将所有行合并为一行，以空格隔开并跳过空行，中文之间不加空格</span
          ><span class="deck-plugins-card-author"
            ><span class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small" aria-hidden="true"
            ></span
            ><span class="deck-plugins-ellipsis">ZedLike</span
            ></span
          ></a
        ></li
      ><li
        ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
          ><span class="deck-plugins-plot" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-corners" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-card-top"
            ><span class="deck-plugins-card-name">换行转 \\n</span
            ><span class="deck-plugins-downloads" aria-label="下载：1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">把每个换行符替换成字面量 \\n，输出为单行文本</span
          ><span class="deck-plugins-card-author"
            ><span class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small" aria-hidden="true"
            ></span
            ><span class="deck-plugins-ellipsis">ZedLike</span
            ></span
          ></a
        ></li
      ><li
        ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
          ><span class="deck-plugins-plot" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-corners" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-card-top"
            ><span class="deck-plugins-card-name">去除 HTML 标签</span
            ><span class="deck-plugins-downloads" aria-label="下载：1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">删除 HTML 标签和注释，只保留文字，&lt;br&gt; 和段落等块级元素处换行</span
          ><span class="deck-plugins-card-author"
            ><span class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small" aria-hidden="true"
            ></span
            ><span class="deck-plugins-ellipsis">ZedLike</span
            ></span
          ></a
        ></li
      ><li
        ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
          ><span class="deck-plugins-plot" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-corners" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-card-top"
            ><span class="deck-plugins-card-name">去除不可见字符</span
            ><span class="deck-plugins-downloads" aria-label="下载：1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">删除零宽字符、软连字符和文字方向标记，并将不换行空格换成普通空格</span
          ><span class="deck-plugins-card-author"
            ><span class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small" aria-hidden="true"
            ></span
            ><span class="deck-plugins-ellipsis">ZedLike</span
            ></span
          ></a
        ></li
      ><li
        ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
          ><span class="deck-plugins-plot" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-corners" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-card-top"
            ><span class="deck-plugins-card-name">去除链接跟踪参数</span
            ><span class="deck-plugins-downloads" aria-label="下载：1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">删除文本中链接的 utm_ 参数和 fbclid、gclid 等点击 ID，其他参数保留</span
          ><span class="deck-plugins-card-author"
            ><span class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small" aria-hidden="true"
            ></span
            ><span class="deck-plugins-ellipsis">ZedLike</span
            ></span
          ></a
        ></li
      ><li
        ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
          ><span class="deck-plugins-plot" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-corners" aria-hidden="true"
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ><i
            ></i
            ></span
          ><span class="deck-plugins-card-top"
            ><span class="deck-plugins-card-name">去除末尾换行</span
            ><span class="deck-plugins-downloads" aria-label="下载：1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">删除文本末尾的换行符，中间的换行保留</span
          ><span class="deck-plugins-card-author"
            ><span class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small" aria-hidden="true"
            ></span
            ><span class="deck-plugins-ellipsis">ZedLike</span
            ></span
          ></a
        ></li
      ></ul
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
      ></span
      ></div
    ></div
  ><section id="privacy" class="deck-site-section"
    ><div class="deck-section-heading-head-box"
      ><canvas
        class="deck-section-heading-canvas deck-section-heading-wire"
        aria-hidden="true"
        data-deck-ink=""
        style="background-image: url(&quot;/assets/components/deckclip-media/ink-zh-privacy.png&quot;);"
      ></canvas
      ><div class="deck-section-heading-head  deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">数据只留在你的 Mac</h2
        ><p class="deck-section-heading-head-lead">默认纯本地存储，不经由云端；AI 仅在主动调用时触发。</p
        ></div
      ></div
    ><ul class="deck-highlights-grid3"
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><span class="deck-highlights-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="lock-shield"
            aria-hidden="true"
            style="width:27.625px;height:30.334200000000003px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/lock-shield-b6325da90.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/lock-shield-b6325da90.png&quot;)"
          ></span
          ></span
        ><h3>本地加密</h3
        ><p>AES-256 加密落盘，支持 Touch ID 解锁。</p
        ></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><span class="deck-highlights-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="arrow-left-arrow-right"
            aria-hidden="true"
            style="width:31.415799999999997px;height:34.6658px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-left-arrow-right-c99c2a0a1.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-left-arrow-right-c99c2a0a1.png&quot;)"
          ></span
          ></span
        ><h3>局域网直传</h3
        ><p>多台 Mac 间端到端加密同步，无中转服务器。</p
        ></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><span class="deck-highlights-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="eye-slash"
            aria-hidden="true"
            style="width:40.625px;height:31.959200000000003px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/eye-slash-64670904b.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/eye-slash-64670904b.png&quot;)"
          ></span
          ></span
        ><h3>默认零上传</h3
        ><p>统计默认关闭，源码公开可供审阅。</p
        ></li
      ></ul
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
      ></span
      ></div
    ></div
  ><section class="deck-site-section"
    ><div class="deck-section-heading-head-box"
      ><div class="deck-section-heading-head  deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">适配不同的工作流</h2
        ></div
      ></div
    ><ul class="deck-highlights-grid4"
      ><li class="deck-highlights-cell deck-highlights-persona deck-rise" data-reveal=""
        ><a href="/zh-cn/use-cases#developers"
          ><span class="deck-highlights-tools" aria-hidden="true"
            ><img
              src="/assets/components/deckclip-media/xcode-ac8332a0c.png"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            ><img
              src="/assets/components/deckclip-media/cursor-be394c333.png"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            ><img
              src="/assets/components/deckclip-media/rex-e02f59f24.png"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            ><img
              src="/assets/components/deckclip-media/claude-ba17524dc.png"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            ></span
          ><h3>开发者</h3
          ><ul
            ><li>正则搜索与代码语言识别</li
            ><li>保留编辑器文件路径与行号</li
            ><li>CLI 与 MCP 接入脚本和 AI</li
            ></ul
          ><span class="deck-highlights-more"
            ><span class="deck-highlights-tail">开发者场景<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
              ></span
              ></span
            ></span
          ></a
        ></li
      ><li class="deck-highlights-cell deck-highlights-persona deck-rise" data-reveal=""
        ><a href="/zh-cn/use-cases#designers"
          ><span class="deck-highlights-tools" aria-hidden="true"
            ><img
              src="/assets/components/deckclip-media/figma-bb348ec96.png"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            ><img
              src="/assets/components/deckclip-media/cleanshot-aa24f9ae8.png"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            ><img
              src="/assets/components/deckclip-media/blender-d23621be2.png"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            ><img
              src="/assets/components/deckclip-media/screenstudio-b117b37d3.png"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            ></span
          ><h3>设计师</h3
          ><ul
            ><li>色值自动显示色块预览</li
            ><li>Figma 图层识别与预览</li
            ><li>图片内文字 OCR 检索</li
            ></ul
          ><span class="deck-highlights-more"
            ><span class="deck-highlights-tail">设计师场景<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
              ></span
              ></span
            ></span
          ></a
        ></li
      ><li class="deck-highlights-cell deck-highlights-persona deck-rise" data-reveal=""
        ><a href="/zh-cn/use-cases#writers"
          ><span class="deck-highlights-tools" aria-hidden="true"
            ><img
              src="/assets/components/deckclip-media/obsidian-1227ce9cc.png"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            ><img
              src="/assets/components/deckclip-media/notes-fffd0a183.png"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            ><img
              src="/assets/components/deckclip-media/mail-9db54d5aa.png"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            ><img
              src="/assets/components/deckclip-media/safari-731799da3.png"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            ></span
          ><h3>写作者</h3
          ><ul
            ><li>常用片段保存为模板</li
            ><li>一键粘贴为纯文本</li
            ><li>队列模式整理引文与资料</li
            ></ul
          ><span class="deck-highlights-more"
            ><span class="deck-highlights-tail">写作场景<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
              ></span
              ></span
            ></span
          ></a
        ></li
      ><li class="deck-highlights-cell deck-highlights-persona deck-rise" data-reveal=""
        ><a href="/zh-cn/use-cases#writers"
          ><span class="deck-highlights-tools" aria-hidden="true"
            ><img
              src="/assets/components/deckclip-media/preview-93e984a33.png"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            ><img
              src="/assets/components/deckclip-media/books-29452469d.png"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            ><img
              src="/assets/components/deckclip-media/lmstudio-74a9d7065.png"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            ><img
              src="/assets/components/deckclip-media/finder-16fb6acdb.png"
              alt=""
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            ></span
          ><h3>科研人员</h3
          ><ul
            ><li>预览直接渲染 LaTeX 公式</li
            ><li>跨月笔记本地语义检索</li
            ><li>所有资料全程留在本地</li
            ></ul
          ><span class="deck-highlights-more"
            ><span class="deck-highlights-tail">科研场景<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
              ></span
              ></span
            ></span
          ></a
        ></li
      ></ul
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
      ></span
      ></div
    ></div
  ><section class="deck-site-section"
    ><div class="deck-section-heading-head-box"
      ><div class="deck-section-heading-head  deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">最近更新</h2
        ></div
      ></div
    ><ol class="deck-highlights-timeline"
      ><li class="deck-highlights-cell deck-highlights-past deck-rise" data-reveal=""
        ><span class="deck-highlights-node" aria-hidden="true"
        ></span
        ><div class="deck-highlights-release"
          ><span class="deck-highlights-version">v1.4.6</span
          ><span class="deck-highlights-codename">Restitūtus</span
          ></div
        ><time datetime="2026-10-21">2026年10月21日</time
        ><ul
          ><li>签名变更：需要重新授权</li
          ><li>⌘⇧V 不再被占用</li
          ></ul
        ><a class="deck-highlights-more" href="/assets/components/zedlike-template.html"
          ><span
            ><span class="deck-highlights-tail">发布说明<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
              ></span
              ></span
            ></span
          ></a
        ><a class="deck-highlights-more" href="/zh-cn/changelog"
          ><span
            ><span class="deck-highlights-tail">全部版本<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
              ></span
              ></span
            ></span
          ></a
        ></li
      ><li class="deck-highlights-cell deck-highlights-latest deck-rise" data-reveal=""
        ><span class="deck-highlights-node" aria-hidden="true"
        ></span
        ><div class="deck-highlights-release"
          ><span class="deck-highlights-version">v1.4.7</span
          ><span class="deck-highlights-codename">Cōnsonāns</span
          ></div
        ><time datetime="2026-12-08">2026年12月8日</time
        ><ul
          ><li>全新的 AI 聊天窗口</li
          ><li>全新的终端界面</li
          ><li>在终端中访问剪贴板历史</li
          ></ul
        ><span class="deck-highlights-actions"
          ><a class="deck-site-button deck-site-primary" href="/zh-cn/download?start#install" rel="nofollow">下载<!-- --> <!-- -->v1.4.7</a
          ><a class="deck-highlights-more" href="/assets/components/zedlike-template.html"
            ><span
              ><span class="deck-highlights-tail">发布说明<span
                  class="deck-icon-symbol"
                  data-sym="arrow-up-right"
                  aria-hidden="true"
                  style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
                ></span
                ></span
              ></span
            ></a
          ></span
        ></li
      ><li class="deck-highlights-cell deck-highlights-next deck-rise" data-reveal=""
        ><span class="deck-highlights-node" aria-hidden="true"
        ></span
        ><div class="deck-highlights-release"
          ><span class="deck-highlights-version">下一个版本</span
          ></div
        ><p>正在开发中。关注 GitHub 仓库或订阅 RSS 获取更新。</p
        ><span class="deck-highlights-links"
          ><a class="deck-highlights-more" href="/assets/components/zedlike-template.html"
            ><span>GitHub <span class="deck-highlights-tail">仓库<span
                  class="deck-icon-symbol"
                  data-sym="arrow-up-right"
                  aria-hidden="true"
                  style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
                ></span
                ></span
              ></span
            ></a
          ><a class="deck-highlights-more" href="/assets/components/zedlike-template.html"
            ><span>订阅 <span class="deck-highlights-tail">RSS<span
                  class="deck-icon-symbol"
                  data-sym="arrow-up-right"
                  aria-hidden="true"
                  style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
                ></span
                ></span
              ></span
            ></a
          ></span
        ></li
      ></ol
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
      ></span
      ></div
    ></div
  ><section class="deck-site-closing deck-grid-texture" data-spot=""
    ><div class="deck-icon-demo-toy"
      ><img
        class="deck-icon-demo-icon"
        src="/assets/components/deckclip-media/deck-icon-512-5e4259b36.webp"
        alt=""
        width="168"
        height="168"
        draggable="false"
        loading="lazy"
        decoding="async"
      ></div
    ><div class="deck-section-heading-dim"
      ><h2 class="deck-section-heading-subtitle">下载 ZedLike</h2
      ></div
    ><p class="deck-site-hero-lead"
      ><span>免费使用，</span
      ><span>支持 macOS 14 及以上（Apple 芯片与 Intel）。</span
      ></p
    ><div class="deck-site-closing-actions"
      ><button
        type="button"
        class="deck-site-button"
        title="brew install --cask yuzeguitarist/deck/deckclip"
        aria-label="通过 Homebrew 安装: brew install --cask yuzeguitarist/deck/deckclip"
        ><span aria-live="polite">通过 Homebrew 安装</span
        ></button
      ><a class="deck-site-button deck-site-primary" href="/zh-cn/download?start#install" rel="nofollow">下载<kbd class="deck-site-key">D</kbd
        ></a
      ></div
    ></section
  ></main>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/about": {
    locale: "zh",
    title: "关于 — ZedLike",
    description: "ZedLike 的产品故事、设计理念与开发价值观——为剪贴板重度用户打造的原生 macOS 工具。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">关于 ZedLike</h1></div></div
    ><p class="deck-section-heading-hero-lead"
      >为剪贴板重度用户打造——原生速度、清晰流程、隐私默认优先。</p
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section class="deck-feature-row-row"
    ><h2>我的故事</h2
    ><div class="deck-feature-row-body deck-feature-row-story"
      ><p
        >ZedLike 由<a href="/assets/components/zedlike-template.html" rel="noopener">潘禹泽</a
        >开发。我始终相信，好的软件应当像系统本身一样自然，在你需要的那一刻出现，在你专注的时候安静退场。</p
      ><p
        >剪贴板是 Mac 上最常用的功能之一。每天经手的文字、图片、链接和代码，都应该好好保存，需要时随手就能找到。</p
      ><p
        >ZedLike 最初只是为自己写的小工具。在一次次真实的使用中，它慢慢长成了今天的样子，也走进了越来越多人每天的工作。</p
      ><p
        >我希望 ZedLike 成为 Mac 上最值得信赖的剪贴板。足够快，足够懂你，也足够尊重你的隐私。这件事我会一直做下去。</p
      ></div
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section
    ><div class="deck-section-heading-head-box"
      ><div class="deck-section-heading-head deck-section-heading-tight deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">我的价值观</h2></div
      ></div
    ><ul class="deck-highlights-grid4"
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>隐私</h3
        ><p
          >隐私是每个人的基本权利。ZedLike 从设计之初就以此为前提：你的数据留在你的设备上，始终由你掌控。</p
        ></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>设计</h3
        ><p
          >我们遵循 macOS 的设计语言，致力于打造真正原生的系统体验，让 ZedLike 用起来就像 Mac 本来的一部分。</p
        ></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>精工</h3
        ><p>我们对细节近乎苛求。从底层架构到每一处交互，都经过反复推敲，力求经得起时间的检验。</p></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>性能</h3><p>速度是剪贴板工具的根本。ZedLike 为速度而生，打开、搜索、粘贴，都在转瞬之间。</p></li
      ></ul
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section class="deck-feature-row-row"
    ><h2>版权与源码</h2
    ><div class="deck-feature-row-body"
      ><p
        >ZedLike 源码采用 PolyForm Strict 1.0.0 及 ZedLike 许可证中的附加条款。官方应用可免费用于工作或其他场景，具体权利由最终用户许可协议规定。</p
      ><p class="deck-feature-row-actions"
        ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
          >在 GitHub 上查看<span
            class="deck-icon-symbol"
            data-sym="arrow-up-right"
            aria-hidden="true"
            style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
          ></span></a
        ><a class="deck-site-button" href="/zh-cn/license">许可协议</a
        ><a class="deck-site-button" href="/zh-cn/eula">最终用户许可协议</a></p
      ></div
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section class="deck-site-closing deck-grid-texture" data-spot=""
    ><div class="deck-icon-demo-toy"
      ><img
        class="deck-icon-demo-icon"
        src="/assets/components/deckclip-media/deck-icon-512-5e4259b36.webp"
        alt=""
        width="168"
        height="168"
        draggable="false"
        loading="lazy"
        decoding="async" /></div
    ><div class="deck-section-heading-dim"><h2 class="deck-section-heading-subtitle">下载 ZedLike</h2></div
    ><p class="deck-site-hero-lead"
      ><span>免费使用，</span><span>支持 macOS 14 及以上（Apple 芯片与 Intel）。</span></p
    ><div class="deck-site-closing-actions"
      ><button
        type="button"
        class="deck-site-button"
        title="brew install --cask yuzeguitarist/deck/deckclip"
        aria-label="通过 Homebrew 安装: brew install --cask yuzeguitarist/deck/deckclip"
        ><span aria-live="polite">通过 Homebrew 安装</span></button
      ><a class="deck-site-button deck-site-primary" href="/zh-cn/download?start#install" rel="nofollow"
        >下载<kbd class="deck-site-key">D</kbd></a
      ></div
    ></section
  ></main
>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/changelog": {
    locale: "zh",
    title: "更新日志 — ZedLike",
    description: "ZedLike 的每一个版本，以及每个版本改了什么。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">更新日志</h1></div></div
    ><p class="deck-subpage-facts"
      ><span
        >v1.4.7<!-- --> · <!-- -->2026年12月8日</span
      ><span>43 个版本</span></p
    ><p class="deck-subpage-small"
      ><a href="/assets/components/zedlike-template.html">在 GitHub 上关注</a
      ><a href="/assets/components/zedlike-template.html">订阅 RSS</a></p
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><div class="deck-changelog-layout"
    ><nav class="deck-changelog-side" aria-label="版本"
      ><span class="deck-changelog-spy"
        ><a class="deck-changelog-version-link" href="#v1.4.7" data-spy="v1.4.7">1.4.7</a
        ><a class="deck-changelog-version-link" href="#v1.4.6" data-spy="v1.4.6">1.4.6</a
        ><a class="deck-changelog-version-link" href="#v1.4.5" data-spy="v1.4.5">1.4.5</a
        ><a class="deck-changelog-version-link" href="#v1.4.4" data-spy="v1.4.4">1.4.4</a
        ><a class="deck-changelog-version-link" href="#v1.4.3" data-spy="v1.4.3">1.4.3</a
        ><a class="deck-changelog-version-link" href="#v1.4.2" data-spy="v1.4.2">1.4.2</a
        ><a class="deck-changelog-version-link" href="#v1.4.1" data-spy="v1.4.1">1.4.1</a
        ><a class="deck-changelog-version-link" href="#v1.4.0" data-spy="v1.4.0">1.4.0</a></span
      ><span class="deck-changelog-others"
        ><a class="deck-changelog-version-link" href="/assets/components/zedlike-template.html">1.3<!-- -->.x</a
        ><a class="deck-changelog-version-link" href="/assets/components/zedlike-template.html">1.2<!-- -->.x</a
        ><a class="deck-changelog-version-link" href="/assets/components/zedlike-template.html">1.1<!-- -->.x</a
        ><a class="deck-changelog-version-link" href="/assets/components/zedlike-template.html">1.0<!-- -->.x</a></span
      ></nav
    ><div class="deck-changelog-main"
      ><p class="deck-changelog-series">1.4.0 – 1.4.7 · 8 个版本</p
      ><article id="v1.4.7" class="deck-changelog-card"
        ><header class="deck-changelog-head"
          ><span class="deck-changelog-title"
            ><span class="deck-changelog-node deck-changelog-latest" aria-hidden="true"></span
            ><h2 class="deck-changelog-version"><a href="#v1.4.7">1.4.7</a></h2
            ><span class="deck-changelog-name">Cōnsonāns</span></span
          ><time datetime="2026-12-08">2026年12月8日</time
          ><span class="deck-changelog-actions"
            ><button
              type="button"
              class="deck-site-button deck-site-primary"
              data-download="/assets/components/zedlike-template.html"
              >下载</button
            ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
              >GitHub<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
              ></span></a></span></header
        ><div class="deck-changelog-notes"
          ><h3>新增</h3
          ><ul
            ><li
              ><strong>全新的 AI 聊天窗口</strong>（<a href="/assets/components/zedlike-template.html"
                >#197</a
              >）<br />按 ⌥⇧Space 打开。窗口经过重新设计，可以自由移动和调整大小，回复可直接粘贴到正在使用的 App。macOS 26 起采用 Liquid Glass。</li
            ><li
              ><strong>全新的终端界面</strong><br />运行 <code>deckclip</code>，即可在终端中与 AI 对话。账户、模型和对话与 ZedLike 共享。输入 @ 可提及剪贴板记录，输入 ! 可运行命令。</li
            ><li
              ><strong>在终端中访问剪贴板历史</strong><br />使用 <code>deckclip</code> 搜索、选择、复制和转换记录，设置标签，以及持续输出新复制的内容。</li
            ><li
              ><strong>在脚本中使用 AI</strong><br /><code>deckclip -p</code> 可输出回复并退出，例如 <code>git diff | deckclip -p "撰写提交信息"</code>。</li
            ><li
              ><strong>使用现有的 AI 订阅</strong><br />除了 ChatGPT，现在还可以连接 Claude、Cursor 和 Gemini 订阅，以及使用 OpenRouter。Claude、ChatGPT 和 Gemini 账户旁的圆环会显示订阅用量。</li
            ><li
              ><strong>附件和文件夹</strong><br />将文件、PDF、Word 文档、图片和文件夹添加到对话。AI 可以搜索和读取文件夹中的文件，但不能更改。</li
            ><li
              ><strong>AI 可以完成更多任务</strong
              ><br />整理标签和标题、设置粘贴队列，以及使用模版库和文本转换，包括一次处理大量记录。</li
            ><li
              ><strong>全新的设置窗口</strong><br />更清晰的布局，并可搜索设置。macOS 26 起采用 Liquid Glass。</li
            ><li><strong>插件商店</strong><br />在 ZedLike 插件商店 浏览、安装和发布脚本插件。</li></ul
          ><h3>改进</h3
          ><ul
            ><li
              ><strong>更少的询问</strong><br />默认情况下，AI 仅在操作无法撤销时询问。你可以在“设置 › AI 助手”中更改。如果对话包含私人内容，打开未知网址前也会询问。</li
            ><li
              ><strong>其他 AI 服务</strong><br />兼容 OpenAI 的服务现在有单独的账户，可与 OpenAI API 同时使用，不再需要更改 OpenAI 的密钥和地址。</li
            ><li
              ><strong>更清晰的界面</strong>（<a href="/assets/components/zedlike-template.html"
                >#200</a
              >）<br />菜单、浮动窗口和卡片在任何背景上都更易于阅读。横版面板中的卡片文字更大。</li
            ><li
              ><strong>更流畅的性能</strong
              ><br />打开面板、切换过滤条件和搜索时更加流畅。搜索中文更快，关闭面板后占用的内存更少。</li
            ><li
              ><strong>较长内容的预览</strong><br />数百万个字符的代码可立即显示。Markdown 预览最多支持 100 万个字符。</li
            ><li><strong>更可靠的剪贴板历史</strong><br />搜索索引损坏时，历史记录不再恢复到较早的备份。</li
            ><li
              ><strong>文本转换</strong><br />格式化 JSON 时保留键的顺序和数字的写法。Base64 解码支持更多格式。按行排序时忽略大小写和重音符号。</li
            ></ul
          ><h3>修复</h3
          ><ul
            ><li
              ><strong>鼠标滚轮</strong>（<a href="/assets/components/zedlike-template.html">#199</a> <a href="/assets/components/zedlike-template.html">#213</a
              >）<br />修复了在横版面板中滚动方向相反，以及每次只滚动很短距离的问题。</li
            ><li
              ><strong>大尺寸截图</strong>（<a href="/assets/components/zedlike-template.html">#206</a
              >）<br />修复了使用 Snapzy 等 App 截图后，图片可能未保存到历史记录的问题。</li
            ><li
              ><strong>Excel 单元格</strong>（<a href="/assets/components/zedlike-template.html"
                >#202</a
              >）<br />修复了从历史记录粘贴单元格时粘贴为图片的问题。更新后复制的单元格会保留原始格式。</li
            ><li
              ><strong>净化链接</strong>（<a href="/assets/components/zedlike-template.html">#210</a
              >）<br />修复了从链接中移除 from 等有效参数的问题。</li
            ><li
              ><strong>光标助手</strong
              ><br />修复了列表未显示在插入点旁边的问题，包括使用多台显示器时，以及在网页和 Electron App 中。列表采用了新的外观。</li
            ><li
              ><strong>粘贴队列</strong
              ><br />修复了浮动窗口未显示自定“依次粘贴”快捷键，以及无法移动的问题。</li
            ><li
              ><strong>Orbit</strong><br />修复了未运行 Orbit 时，ZedLike 仍开放网络端口 53129 的问题。现在仅在 Orbit 运行时开放，且只能从这台 Mac 访问。</li
            ><li
              ><strong>问卷卡片</strong>（<a href="/assets/components/zedlike-template.html">#211</a
              >）<br />修复了移除卡片后，卡片会再次出现的问题。</li
            ><li><strong>Markdown 预览</strong><br />修复了预览部分 Markdown 内容时可能停止响应的问题。</li
            ><li><strong>拖移文本</strong><br />修复了将纯文本拖到“访达”时可能保存为 JSON 文件的问题。</li
            ><li><strong>局域网共享</strong><br />修复了通过 IP 地址连接时可能一直等待的问题。</li
            ><li><strong>去除 Markdown 格式</strong><br />修复了处理较长的文本时可能超时的问题。</li></ul
          ></div
        ></article
      ><article id="v1.4.6" class="deck-changelog-card"
        ><header class="deck-changelog-head"
          ><span class="deck-changelog-title"
            ><span class="deck-changelog-node " aria-hidden="true"></span
            ><h2 class="deck-changelog-version"><a href="#v1.4.6">1.4.6</a></h2
            ><span class="deck-changelog-name">Restitūtus</span></span
          ><time datetime="2026-10-21">2026年10月21日</time
          ><span class="deck-changelog-actions"
            ><button
              type="button"
              class="deck-site-button deck-site-primary"
              data-download="/assets/components/zedlike-template.html"
              >下载</button
            ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
              >GitHub<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
              ></span></a></span></header
        ><div class="deck-changelog-notes"
          ><h3>升级前请先看</h3
          ><ul
            ><li
              ><strong>签名变更：需要重新授权</strong><br />从这个版本开始，ZedLike 使用 Developer ID 签名并通过了 Apple 公证，下载后打开不会再被系统拦截。签名变化后，macOS 会把它当成一个新的 App：<ul
                ><li
                  >请到「系统设置 › 隐私与安全性 › 辅助功能」，选中列表里旧的 ZedLike，点「−」删除，再重新添加并打开开关。</li
                ><li
                  >第一次启动时如果弹出钥匙串访问请求，请输入登录密码并选「始终允许」。拒绝的话，加密的历史记录会暂时无法读取（数据不会丢，重新允许即可）。</li
                ><li>Orbit 同样需要重新授权。</li></ul
              ></li
            ></ul
          ><h3>新增</h3
          ><ul
            ><li
              ><strong>⌘⇧V 不再被占用</strong>（<a href="/assets/components/zedlike-template.html"
                >#186</a
              > <a href="/assets/components/zedlike-template.html">#184</a> <a href="/assets/components/zedlike-template.html">#169</a> <a href="/assets/components/zedlike-template.html">#130</a
              >）<br />队列模式「依次粘贴」的快捷键现在可以在设置的「队列模式」中自定义或清空，清空后即可把 ⌘⇧V 设为显示 / 隐藏 ZedLike。新安装默认用 ⌘⇧V 呼出 ZedLike，队列粘贴改为 ⌃⌘V；已有用户保留原来的设置。</li
            ><li
              ><strong>翻译全面更新</strong
              ><br />所有界面文案在德语、英语、法语、日语、韩语和繁体中文中均已完整翻译，并按 Apple 的用词和文案风格重新润色：更简洁、更自然，界面不再因为过长的译文而拥挤。繁体中文改用台湾用语。</li
            ><li
              ><strong>适配 macOS 27</strong><br />使用 Xcode 27 / macOS 27 SDK 构建，修复了新 SDK 下的编译问题。</li
            ></ul
          ><h3>修复</h3
          ><ul
            ><li
              ><strong>iPhone 复制的内容现在会记录到 ZedLike</strong>（<a
                href="/assets/components/zedlike-template.html"
                >#173</a
              >）<br />macOS 会把所有从 iPhone / iPad 接力来的剪贴板内容标记为「不计入历史」，导致 ZedLike 一直跳过它们。现在接力内容会正常记录；带有密码等隐私标记的内容仍会跳过。</li
            ><li
              ><strong>通用剪贴板稳定性</strong><br />当 macOS 仍在拉取其他设备的通用剪贴板内容时，ZedLike 会识别这类远端剪贴板状态并跳过同步读取，避免在 iPhone VPN 接管本地网络等场景下导致面板或输入卡死。</li
            ><li
              ><strong>更安全的粘贴快捷路径</strong
              ><br />面板粘贴、链接预览粘贴和打字式粘贴现在会避开尚未解析完成的远端剪贴板内容，不再阻塞界面。</li
            ><li
              ><strong>历史顺序被打乱</strong>（<a href="/assets/components/zedlike-template.html"
                >#196</a
              >）<br />按 ⌃E 跳到列表末尾或在搜索中跳转后，旧记录可能被当成最新一页显示，与新复制的内容混在一起。</li
            ><li
              ><strong>问卷卡片反复出现</strong>（<a href="/assets/components/zedlike-template.html"
                >#196</a
              >）<br />点击关闭或打开过问卷后，卡片不会再显示。</li
            ><li
              ><strong>前进 / 后退和双 ⌘ 误触发 ZedLike</strong>（<a
                href="/assets/components/zedlike-template.html"
                >#193</a
              >）<br />在 Finder 或 Safari 中用 ⌘[ / ⌘]（包括鼠标侧键宏）前进后退，或同时按下左右两个 ⌘ 键，不会再被识别为「双击 ⌘」。</li
            ><li
              ><strong>从 Paste 导入只有标题</strong>（<a
                href="/assets/components/zedlike-template.html"
                >#192</a
              >）<br />导入时会读取 Paste 存在数据库外部文件中的内容，正文不再丢失。</li
            ><li
              ><strong>截图来源不准</strong>（<a href="/assets/components/zedlike-template.html"
                >#189</a
              >）<br />Snipaste、PixPin、CleanShot、Shottr、iShot、Xnip 等工具截取的图片，来源会记为截图前正在使用的 App。</li
            ><li
              ><strong>截图体积过大</strong>（<a href="/assets/components/zedlike-template.html"
                >#176</a
              >）<br />未压缩的 TIFF / BMP 图片在保存时会无损转换为 PNG，单张截图不再占用几十 MB。</li
            ><li
              ><strong>模板库只显示 5 条</strong>（<a href="/assets/components/zedlike-template.html"
                >#138</a
              >）<br />用触发词呼出模板库时会显示全部条目，可用方向键滚动。</li
            ><li
              ><strong><code>deckclip paste N</code> 需要先打开面板</strong>（<a
                href="/assets/components/zedlike-template.html"
                >#185</a
              >）<br />面板从未打开时，<code>deckclip paste N</code> 也能直接粘贴最近的历史记录。</li
            ><li
              ><strong>Orbit 剪贴板圆环无法粘贴</strong>（<a
                href="/assets/components/zedlike-template.html"
                >#166</a
              >）<br />在剪贴板圆环中松开触发键后，选中的内容会直接粘贴到原来的 App。已经安装过 Orbit 的用户，请先把「应用程序」里的 Orbit 移到废纸篓，再到 ZedLike 设置的 Orbit 页面重新安装。</li
            ></ul
          ></div
        ></article
      ><article id="v1.4.5" class="deck-changelog-card"
        ><header class="deck-changelog-head"
          ><span class="deck-changelog-title"
            ><span class="deck-changelog-node " aria-hidden="true"></span
            ><h2 class="deck-changelog-version"><a href="#v1.4.5">1.4.5</a></h2
            ><span class="deck-changelog-name">Intermicāns</span></span
          ><time datetime="2026-05-09">2026年5月9日</time
          ><span class="deck-changelog-actions"
            ><button
              type="button"
              class="deck-site-button deck-site-primary"
              data-download="/assets/components/zedlike-template.html"
              >下载</button
            ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
              >GitHub<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
              ></span></a></span></header
        ><div class="deck-changelog-notes"
          ><h3>TL;DR</h3
          ><ul
            ><li
              ><strong>剪贴板捕获进入 pboard/XPC 事件驱动时代</strong><br />接入 Apple pboard daemon 的私有 invalidation push 链路，复制发生时由 <code>invalidate-cache</code> / <code>invalidate-entries</code> 直接唤醒 ZedLike 捕获流水线；常驻高频轮询退场，只保留稀疏健康检查与自动回退。</li
            ><li
              ><strong>SQLite 搜索性能炸裂治理</strong><br />新增 ZedLike SQLite Benchmark 基准体系后，锁定 FTS5 搜索里 <code>bm25 + timestamp</code> 全量临时排序这一颗大雷；搜索链路改为 <code>rowid DESC</code> 有界候选 + 主表过滤排序，medium 25,000 条数据下最坏多条件搜索从 <strong>43.1s 降到 154.6ms</strong>，约 <strong>278.6x</strong>，timeout 从 <strong>5/5 清零</strong>，整轮 benchmark 从 <strong>51.7s 降到 8.7s</strong>。</li
            ><li
              ><strong>ZedLike 连接安全与信道性能</strong
              ><br />强化防重放与校验顺序，并提升大数据帧下的读取效率。</li
            ><li
              ><strong>ZedLike MCP 进程诊断与清理</strong><br /><code>deckclip mcp serve</code> 增加初始化超时保护，<code>mcp doctor</code> 可列出当前 MCP bridge 进程、父进程与运行时长，并新增 <code>mcp cleanup</code> 清理疑似空闲实例。</li
            ><li
              ><strong>复制操作反馈更快</strong
              ><br />在按下复制/剪切后的短窗口内更快察觉剪贴板变化，音效与状态栏反馈不再拖延；ZedLike 面板内 <code>Cmd+C</code> 成功复制时也会立即播放同一套反馈音效。</li
            ><li
              ><strong>思考模式对话更稳定</strong><br />正确累积、保存并回传 <code>reasoning_content</code>，避免多轮与工具调用时的接口错误。</li
            ><li
              >从 Sublime Text session 与 Zed 剪贴板 <code>zed-metadata</code> 捕获文件和行号，复制源码后可从 ZedLike 直接跳回对应位置。</li
            ><li
              ><strong>代码预览高亮更接近编辑器</strong><br />代码预览改用轻量单遍 token 扫描与缓存，高亮字符串、注释、关键字、函数、类型、属性、数字等常见语义，同时减少多轮正则扫描开销。</li
            ><li
              ><strong>面板与长文本预览更流畅</strong><br />基于 <code>CPU.trace</code> / <code>UI.trace</code> 的热点优化，减少主线程菜单构建、Markdown 检测与长文本系统探测开销。</li
            ><li
              ><strong>面板弹出与收起更自然</strong
              ><br />面板动画改为更贴近屏幕边缘的完整滑入/滑出路径，并收紧横版底部氛围栏与卡片间距，减少底部裁切感和空洞感。</li
            ><li
              ><strong>长文本预览内存暴涨保护</strong><br />修复大文本预览触发 TextKit/CoreText 全量排版预热与几何回调复入时，ZedLike 内存可能异常增长并导致菜单栏面板无响应的问题；超大文本现在使用懒布局路径，并合并尺寸变化触发的重排。</li
            ><li
              ><strong>图片预览与缩略图后台解码更稳</strong><br />图片预览和列表缩略图加载统一降为后台 utility 优先级，避免高优先级 UI 任务等待默认优先级 ImageIO worker 时触发 priority inversion Hang Risk。</li
            ><li
              ><strong>面板关闭后主动回收图片内存</strong><br />看过大图后收起面板，ZedLike 会释放隐藏面板的 SwiftUI 树、图片缩略图、预览大图、PDF 缩略图与链接预览 artwork 缓存；所有内容仍可在下次打开时按原规格重建，不靠削弱功能换内存。</li
            ><li
              ><strong>图片粘贴与拖拽兼容性修复</strong><br />修复 Claude Code 终端图片粘贴与剪映截图拖入的两个兼容性问题：图片自动粘贴会按目标宿主选择更安全的快捷键，图片拖拽会提供 ZedLike 管理的临时文件表示，避免接收 App 报无访问权限。</li
            ><li
              ><strong>几百个文件的预览不再拖垮 CPU</strong><br />基于 <code>PreviewCPU.trace</code> / <code>aitrace</code> 定位多文件预览切换条热点，预览时改为按水平可视区域懒加载文件入口，避免一次性渲染几百个文件名与图标。</li
            ><li
              ><strong>恢复备份与安全模式更可靠</strong
              ><br />修复恢复备份、删除全部记录、安全模式切换、FTS/vec 索引与外部 Blob 引用之间的多处边界问题。</li
            ></ul
          ><h3>优化</h3
          ><ul
            ><li
              ><strong>ZedLike SQLite Benchmark 基准体系</strong><br />建立独立 SQLite benchmark，复刻 ZedLike 真实主表、复合索引、FTS5 trigram、触发器、WAL/PRAGMA、列表轻量投影，以及 startup / panel / search / write / maintenance 五类核心场景；结果输出 JSON + CSV，并记录 <code>EXPLAIN QUERY PLAN</code>、index/full-scan/temp B-tree、timeout、吞吐、DB/WAL/Blob 体积等结构化指标。medium 档固定为 25,000 条混合文本、代码、URL、图片、文件与富文本记录，可用 36 条 read-only 连接并发压测读路径，后续数据库改动不再靠体感判断。</li
            ><li
              ><strong>FTS5 搜索 SQL 治理</strong><br />搜索 SQL 不再对 FTS 大命中集执行 <code>ORDER BY bm25(ClipboardHistory_fts), timestamp DESC, id DESC</code> 全量打分与临时排序；无结构过滤时直接从 FTS virtual table 取 <code>rowid DESC LIMIT</code>，带类型/标签过滤时先生成有限 FTS 候选，再 join <code>ClipboardHistory</code> 走主表索引过滤与时间排序。medium benchmark 下，普通关键词搜索 <strong>1105.0ms → 60.0ms（18.4x）</strong>，日期过滤 <strong>1125.4ms → 85.8ms（13.1x）</strong>，类型过滤 <strong>452.6ms → 111.8ms（4.0x）</strong>，App 过滤 <strong>825.2ms → 169.5ms（4.9x）</strong>，最坏多条件组合 <strong>43086.4ms → 154.6ms（278.6x）</strong>。这条路径同时减少临时 B-tree、长时间 CPU 空转与并发读竞争，速度、性能和能耗一起收敛。</li
            ><li
              >新增运行时私有事件桥：启动时连接 <code>com.apple.pasteboard.1</code>，完成 <code>com.apple.pboard.create</code>、<code>get-counts</code>、<code>refresh-cache</code> 后订阅系统级剪贴板 invalidation；一旦收到 <code>invalidate-cache</code> / <code>invalidate-entries</code>，立即触发 ZedLike 原有捕获 pipeline。</li
            ><li
              ><strong>事件驱动后的低功耗健康检查</strong><br />私有事件在当前 GUI session 中验证成功后，轮询从主触发机制降级为 30s 稀疏 watchdog；既保留复制响应速度，又显著减少后台无意义唤醒。</li
            ><li
              ><strong>Unix Socket 读缓冲</strong><br />将读缓冲由 8KiB 提升到 64KiB，与核心侧一致，减轻大消息读取时的系统调用压力。</li
            ><li
              ><strong>Rust CLI 聊天流解析</strong
              ><br />聊天帧在协议层一次性结构化解析，避免多余中间表示，路径更直接、更易维护。</li
            ><li
              ><strong>ZedLike MCP bridge 启动防残留</strong><br /><code>deckclip mcp serve</code> 启动后若 60 秒内没有收到 MCP <code>initialize</code>，会主动退出，避免外部 MCP host 启动失败或握手中断后留下空转 stdio 进程；已初始化的正常会话不会被普通 idle timeout 打断。可通过 <code>DECKCLIP_MCP_INITIALIZE_TIMEOUT_SECONDS=0</code> 关闭该保护。</li
            ><li
              ><code>deckclip mcp doctor</code> 新增运行中 <code>deckclip mcp serve</code> 诊断，输出数量、PID、PPID、父进程名、运行时长与启动命令；新增 <code>deckclip mcp cleanup --dry-run --idle-hours &lt;hours&gt;</code> 预览清理，确认后可移除超过阈值的疑似空闲 bridge 进程。</li
            ><li
              ><strong>剪贴板触发策略升级</strong><br />优先使用 pboard/XPC invalidation 事件；事件链路未验证、断开或系统生命周期切换期间，自动回退到低能耗自适应轮询与复制快捷键短探测窗口，稳定性与省电同时兜住。</li
            ><li
              ><strong>私有事件验证 warmup</strong><br />pboard/XPC 首次确认可用后，先进入 120 秒、5 秒间隔的健康观察窗口，再降级到 30 秒稀疏 watchdog；避免「首次事件成功、后续投递静默失效」时过早进入低频检查。</li
            ><li
              ><strong>pboard 重新订阅合并</strong><br />同一次复制常见的 <code>invalidate-cache</code> + <code>invalidate-entries</code> 不再重复刷新订阅：同 generation 已刷新则跳过，刷新进行中则记录 pending generation，完成后只在确有更新时补跑。</li
            ><li
              ><strong>Markdown 智能检测热路径</strong
              ><br />表格分隔线与水平分隔线检测改为轻量字符扫描，移除高频正则与字符串替换，降低文本分析时的 CPU 与分配压力。</li
            ><li
              ><strong>长文本预览系统检测开销</strong><br />长文本 <code>NSTextView</code> 关闭自动数据探测、拼写、语法与文本替换检查，保留 Cmd+F，同时避免 DataDetectors 在 UI 路径中反复折叠/扫描字符串。</li
            ><li
              ><strong>图片解码 QoS 收敛</strong><br /><code>PreviewOverlayView</code> 的大图预览解码与 <code>ClipItemRowView</code> 的列表缩略图任务改为 utility QoS；保留原有 downsample / cache / fallback 流程，只调整任务优先级，降低 Instruments Hang Risk 中的 QoS 反转噪音。</li
            ><li
              ><strong>ImageIO 临时内存收敛</strong><br />图片卡片缩略图、列表预览缩略图与写入时预生成缩略图的 ImageIO 路径补充局部 autorelease pool，并显式禁止 source 级缓存；保留即时 downsample 与现有尺寸/格式兜底策略，减少大图解码后的临时对象和脏页滞留。</li
            ><li
              ><strong>面板隐藏态视觉缓存释放</strong><br />面板收起并保持关闭后，ZedLike 会卸载隐藏的 <code>NSHostingView&lt;DeckContentView&gt;</code>，并清理可重建的 <code>CGImage</code> / <code>NSImage</code> 视觉缓存：卡片缩略图、预览大图、PDF 首页缩略图、base64 图片缩略图、Link Preview favicon/hero image 等都会在后台态释放，下次打开按原流程重新加载。</li
            ><li
              ><strong>多文件预览切换条限流</strong
              ><br />几十到几百个文件一起复制时，空格预览仍可逐个前后切换并保持准确计数；顶部切换条改用 viewport 驱动的 <code>LazyHStack</code>，只实例化当前水平可见区域附近的文件 chip，箭头切换仅负责滚动定位，不再决定渲染窗口。</li
            ><li
              ><strong>卡片右键菜单构建</strong><br />缓存高频菜单项的本地化字符串，避免每次构建 <code>ClipItemCardView</code> 右键菜单时重复查找 bundle localized string。</li
            ><li
              ><strong>aitrace 四 Trace 面板热路径优化</strong><br />基于 <code>DeckGPU.trace</code>、<code>DeckLaunch&amp;Pannel.trace</code>、<code
                >DeckOpenPannelDisk.trace</code
              > 与 <code>SwiftAnimation.trace</code> 的 <code>aitrace</code> 取证，收敛 SwiftUI 主线程更新、SmartText 电话检测、右键菜单与首次脚本/模版库加载热路径；电话检测结果缓存并预编译正则，模版库菜单只读取轻量库元数据，脚本插件扫描延后到后台预热，<code
                >deck://paste</code
              > 参数查找改为一次性索引，保持功能行为不变同时降低面板打开、动画与菜单构建时的 CPU / I/O 抖动。</li
            ><li
              ><strong>面板滑入/滑出动画调优</strong
              ><br />面板内容现在在透明动画宿主内完成滑动，横版底部与竖版侧边都保留真实屏幕留白，同时让可见圆角面板完整进入和离开；动画时长与 cubic timing curve 也进一步收紧，减少拖沓感。横版底部氛围栏高度和偏移同步下调，卡片尺寸计算略微补偿，使底部视觉更紧凑。</li
            ><li
              ><strong>横板卡片层次感微调</strong
              ><br />横板模式卡片增加更轻的外阴影，保留顶部信息区原有背景层次；队列模式下的横板卡片角标改为右上角黄色 <code>#序号</code>，减少暗色模式下的高亮圆点干扰；竖板模式保持不变。</li
            ><li
              ><strong>搜索框凹陷层次微调</strong><br /><code>Search Clipboard</code> 输入框改为更轻的半透明内凹底色，并用浅色灰描边、深色白描边叠加克制的内侧明暗过渡，让搜索区域从 Liquid Glass 表面轻微下沉但不出现厚重高亮边。</li
            ><li
              ><strong>横板卡片删除动画</strong
              ><br />横板模式删除卡片时改为两段式收起：卡片内容先轻微模糊、淡出并缩小，再延迟收窄卡片宽度，让相邻卡片自然补位；竖板模式保持原有行为。</li
            ><li
              ><strong>aitrace 三 Trace 能耗优化</strong><br />基于 <code>DeckUIMonitorTrace.trace</code>、<code>DeckURLNet.trace</code> 与 <code>TimeProfile.trace</code> 的 <code>aitrace</code> 取证，新增一组以低回归为前提的能耗补丁：<code>MultipeerService</code> 只在真正连接、邀请或发送时懒创建 <code>MCSession</code>，空闲时仅释放 session 本身而不触碰 advertiser/browser，减少 <code>MultipeerConnectivity</code> 的常驻 send/recv worker 能耗；复制提示音在播放后自动释放 <code>AVAudioPlayer</code>，避免 AudioSession 长驻；LAN 发送菜单与脚本插件菜单改为轻量 snapshot，降低列表/右键菜单的 SwiftUI fanout；<code
                >SmartTextService</code
              > 的 JWT 检测改为单遍字节扫描，减少滚动与智能分析时的 regex 开销；同时补充并通过了最小 LAN lifecycle regression test 与现有 Multipeer stress experiment，确认 idle session release 不会重新 stop/start 整套 LAN discovery 生命周期。</li
            ><li
              ><strong>DeckCPU.trace 搜索与 Markdown 热路径优化</strong><br />基于 <code>DeckCPU.trace</code> / <code>aitrace 0.2.0</code> 的 CPU 与 thread-state 取证，确认当前 CPU 低利用率主要来自线程等待与主线程短时 SwiftUI diff/layout burst，而可无损收敛的代码热区集中在 <code>SearchService.exactSearchIds</code> 的 Swift <code>Substring</code> 索引路径和 <code>SmartTextService.detectMarkdownSignals</code> 的普通文本 split/regex 入口。精确搜索的 ID 排序路径改用 <code>NSString.range(of:options:)</code> 做 case/diacritic insensitive 存在性判断，避免不需要高亮范围时构造 Swift <code>Range&lt;String.Index&gt;</code>；Markdown 检测增加语法标记早退，普通文本不再进入逐行 split 与后续正则检测。功能、排序、匹配语义与 Markdown 能力保持不变。</li
            ><li
              >Sublime Text 复制时读取 <code>Auto Save Session.sublime_session</code> / <code>Session.sublime_session</code> 中的 selected sheet 与 selection；Zed 复制时直接解析剪贴板私有 <code>zed-metadata</code> 的 <code>file_path</code> 与 0-based <code>line_range</code>，统一写入 ZedLike 的 <code>source_anchor</code>。</li
            ><li
              ><strong>源码位置回跳打开方式</strong><br />Source Anchor 打开时优先使用对应 IDE CLI（<code
                >subl</code
              > / <code>zed</code>），并保留 URL scheme 或系统打开作为兜底；从 ZedLike 预览页点击即可回到原文件行号。</li
            ><li
              ><strong>代码预览语法高亮管线</strong><br />将旧的关键字/字符串/数字/注释多轮正则替换为轻量 capture 风格扫描器：注释和字符串先形成互斥 token，避免在字符串或注释里误染关键字；再按语言识别声明名、调用、类型名、属性、JSON/YAML key、HTML/XML tag/attribute、Shell 变量等常见结构。</li
            ><li
              ><strong>iOS 同步快捷指令上传提速</strong><br />快捷指令仍保留「上传剪贴板 / 下载剪贴板」两个入口，但上传不再在 iPhone 端反复强转并计数剪贴板类型；统一走二进制上传入口，由 Mac 端判定文本、图片或文件，减少 Shortcuts 动作链开销与传文件时的 frame-stream 中断概率。</li
            ><li
              ><strong>iOS 同步服务端响应路径</strong><br />iOS 上传写入数据库成功后立即响应，面板刷新、最近同步时间、自动粘贴与 iCloud 同步改为后台收尾；非 multipart 文件上传优先移动临时文件而不是重新复制一份，降低大文件上传延迟。</li
            ><li
              ><strong>iOS 下载最近内容查询</strong
              ><br />下载端查找最近可同步内容时改为逐行命中即停，不再每批先映射完整 500 条历史记录，降低大历史库或加密模式下的解密与对象构建开销。</li
            ></ul
          ><h3>修复</h3
          ><ul
            ><li
              ><strong>剪贴板事件桥锁屏/解锁稳定性</strong><br />针对锁屏、熄屏、睡眠、唤醒与 pboard daemon 生命周期变化新增 suspend / resume / bootstrap 流程；<code>connection invalid</code> 不再被当作普通运行时崩坏，而是清理旧 uuid/connection 后走 graceful retry。</li
            ><li
              ><strong>Sleep/Wake 后 pboard <code>refresh-cache</code> 协议错误恢复</strong><br />针对唤醒后 <code>refresh-cache</code> 携带旧 <code>change</code> token 返回 <code>com.apple.pboard.error = -22</code> 的情况，ZedLike 会保留已成功完成的 <code>get-counts</code> 订阅，并自动不带 <code>change</code> 重试一次 <code>refresh-cache</code>，避免一次协议抖动让事件桥退化。</li
            ><li
              ><strong>pboard generation 单调状态保护</strong><br />修复 watchdog / 重新订阅期间 <code>get-counts</code> 已前进到新 generation、但随后 <code>refresh-cache</code> 返回旧 generation metadata 时，内部状态被回退的问题；ZedLike 现在以 generation 作为稳定顺序信号，只接受不倒退的 pboard 状态。</li
            ><li
              ><strong>剪贴板事件 watchdog 误杀收敛</strong><br />Watchdog 不再因一次 missed change 立刻禁用私有事件桥；先执行 fallback poll 并请求 <code>get-counts</code> / <code>refresh-cache</code> 重新订阅，连续多次 miss 后才回退重启，避免健康检查和事件驱动抢状态。</li
            ><li
              ><strong>pboard async invalidation 处理链路</strong><br /><code
                >com.apple.pboard.invalidate-cache</code
              >、<code>com.apple.pboard.invalidate-entries</code> 与 <code>flush-entries</code> 统一进入私有事件回调，Swift 侧验证后切到 event-driven 模式，并在 debounce 确认 changeCount 变化后触发捕获。</li
            ><li
              ><strong>私有事件 debounce 稳定性</strong><br />pboard event 到达后不再只采样一次 12ms debounce；现在会在 12ms / 35ms / 75ms 的有限事件触发窗口内等待公开 <code>NSPasteboard.changeCount</code> 追上，改善唤醒、promised metadata 或 daemon 状态抖动时的捕获稳定性，同时不恢复常驻高频轮询。</li
            ><li
              ><strong>私有事件桥 false validation 防护</strong><br />仅「收到 pboard event」不再足以切到 30 秒健康检查；必须在 debounce 后证明该事件对应一次有效 <code>changeCount</code> 变化。若 probing 阶段连续 3 次真实剪贴板变化都只能靠 fallback polling 捕获，ZedLike 会禁用私有事件桥并停留在普通自适应轮询，避免旧系统或协议不兼容时误入 30 秒兜底。</li
            ><li
              ><strong>ZedLike Nonce 防重放</strong><br />连接内 nonce 与时间戳关联并按时间窗淘汰；容量上限时丢弃最旧项，不再在计数触顶时整表清空导致旧 nonce 可被重放。</li
            ><li
              ><strong>Nonce 写入与安全校验顺序</strong><br />仅在 HMAC 校验通过后才记录 nonce，避免无效请求污染防重放缓存。</li
            ><li
              ><strong>复制音效与状态栏反馈延迟</strong
              ><br />在确认剪贴板已变化后立即触发音效与状态栏更新，不再等待后续解析、规则处理或入库完成。</li
            ><li
              ><strong>面板内 <code>Cmd+C</code> 复制音效缺失</strong><br />ZedLike 面板内执行 <code>Cmd+C</code> 复制选中记录或可复制文本时，复制成功后直接触发本地复制反馈；不再依赖系统 pasteboard 事件回流，避免内部写入被跳过时只出现「Updated 1 item」而没有声音。</li
            ><li
              ><strong>粘贴入口编译警告清理</strong><br />Shortcuts/AppIntent 与 Orbit CLI bridge 的粘贴入口显式处理 <code>ClipboardService.paste(...)</code> 返回值，清理 Swift <code>MainActor.run</code> unused-result 警告。</li
            ><li
              ><strong>思考模式 <code>reasoning_content</code> 的传递</strong><br />在流式与非流式响应中累积 <code>reasoning_content</code>、写入助手消息持久化内容，并在请求 <code>/chat/completions</code> 时原样回传，避免「须将 reasoning 传回」类错误。</li
            ><li
              ><strong>含工具调用的助手消息</strong><br />带有 <code>tool_calls</code> 的助手消息在发往模型时同样携带 <code>reasoning_content</code>，支持同一会话内多轮工具调用。</li
            ><li
              ><strong>YAML 与 Markdown 判定边界</strong><br />当 YAML 结构证据明显强于 Markdown 弱信号时不再被 <code>---</code> 或列表项误判为 Markdown，保留 YAML 代码识别结果。</li
            ><li
              ><strong>长文本预览内存异常增长</strong><br />修复大文本 <code>NSTextView</code> 在尺寸变化时反复触发 <code>prewarmScrollableLayout</code>、<code
                >ensureLayout</code
              > 与 <code>usedRect</code> 全量布局，导致 TextKit/CoreText 缓存和 physical footprint 异常放大的问题；超大文本改为非连续懒布局，并防止 clip view 几何回调重入。</li
            ><li
              ><strong>精确搜索结果按复制时间稳定排序</strong
              ><br />精确搜索改为真正的字面量匹配：所有命中内容按复制时间从新到旧排列，避免 FTS 相关度或标题置顶把旧记录排到前面；同分模糊搜索也使用稳定的分数优先、时间兜底排序。</li
            ><li
              ><strong>标签删除不再误删剪贴板记录</strong
              ><br />删除自定义标签现在只会把对应记录移回未分组，不再删除该标签下的剪贴板内容、外部 Blob 或同步数据；同时修复无关键词规则过滤的分页截断、AI Chat 快速连发时旧流清理新状态，以及直接粘贴在面板收起前过早触发的问题。</li
            ><li
              ><strong>恢复备份后开启安全模式失败</strong><br />修复「创建恢复备份 → 删除全部记录 → 从备份恢复 → 开启安全模式」时，SQLite 连接、sqlite-vec 扩展、FTS 触发器或缺失 Blob 引用导致迁移失败的问题。</li
            ><li
              ><strong>恢复失败后的存储重新初始化</strong><br />从恢复备份还原失败时也会重新初始化存储层，避免 SQL handle 已关闭但界面继续使用旧状态。</li
            ><li
              ><strong>恢复备份 DB/Blob 快照一致性</strong><br />数据库备份与 <code>Blobs</code> 快照以成对方式提交；若 DB 指向外部 Blob 但文件已缺失，将跳过本次备份，避免覆盖出新的不完整恢复点。</li
            ><li
              ><strong>恢复后的 FTS 与 vec 索引状态</strong><br />还原恢复备份后会重建 FTS；删除全部记录或安全模式迁移前会清理可能损坏的 FTS/vec 触发器，失败分支也会恢复可用索引。</li
            ><li
              ><strong>缺失外部 Blob 引用收敛</strong><br />旧版 DB-only 恢复备份中已经无法找回的 <code>blob_path</code> 会在恢复后或安全模式迁移中清除，避免后续备份持续跳过或反复打印缺失 Blob 警告。</li
            ><li
              ><strong>ZedLike 自有来源图标</strong><br />修复 iOS Sync、ZedLike WLAN 与 LAN Sharing 等 ZedLike 自己生成或接收的历史记录在卡片左上角显示为空白或普通文件图标的问题；这些来源现在统一使用 ZedLike App 图标，列表、卡片与预览信息栏保持一致。</li
            ><li
              ><strong>Claude Code / Ghostty 图片粘贴识别</strong><br />修复 Claude Code 在 Ghostty 中窗口标题不包含 <code>Claude Code</code>、只显示类似 <code>jerry · 838ff463-eae1-45</code> 会导致 ZedLike 误发 <code>Command+V</code>、最终只输入一个 <code>v</code> 的问题；ZedLike 现在会用 Claude Code session id 前缀匹配 <code>~/.claude/session-env</code>，确认目标会话后才切到 <code>Ctrl+V</code> 图片粘贴路径。</li
            ><li
              ><strong>剪映截图拖入权限错误</strong><br />图片卡片和竖版行视图的拖拽 provider 统一收敛到 <code>ClipboardItem</code>，截图/图片拖拽会先物化为 ZedLike 管理的临时副本并通过 <code>NSItemProvider</code> 文件表示交给接收 App，减少剪映等严格沙盒导入路径上的「无访问权限」错误。</li
            ></ul
          ><h3>说明</h3
          ><ul
            ><li
              ><strong>Biome transport 已移除</strong><br />逆向验证中 <code>BiomeLibrary</code> / <code>BiomeStreams</code> / <code>BMBiomeScheduler</code> / <code>BPSSink</code> 虽可创建，但第三方 ZedLike 进程收不到 <code>Pasteboard.Change</code> input；本版删除该诊断 transport，避免 bookmark / completion 噪音影响状态机，主路径只保留已验证的 pboard/XPC invalidation。</li
            ><li
              ><strong>私有 API 运行时加载与失败回退</strong><br />私有 pboard/XPC 链路只作为触发信号使用，真实剪贴板内容仍通过 <code>NSPasteboard</code> 读取；若启动检测、运行中连接、系统恢复或重新订阅任何一步失败，ZedLike 会恢复普通剪贴板工具级别的自适应轮询。</li
            ><li
              ><strong>签名字符串与 HMAC 测试向量</strong><br />增加跨语言共享的 canonical JSON / HMAC 向量，Rust 集成测试与 Swift 单测对齐签名与序列化结果；应用侧提供仅供测试使用的规范化 JSON 入口以固定行为。</li
            ><li
              ><strong>Rust 代码风格检查</strong><br />源码排版已与 <code>cargo fmt</code> / <code>rustfmt --check</code> 预期一致，避免无意义的格式差异。</li
            ><li
              ><strong>Trace 覆盖范围</strong><br />本轮基于 <code>CPU.trace</code>、<code>UI.trace</code> 与 <code>Memory.trace</code> 做定位；<code>Memory.trace</code> 未暴露可操作的应用内存栈，因此只落地有 trace 证据支撑的低风险 CPU/UI 改动。</li
            ><li
              ><strong>旧恢复备份中的外部 Blob</strong><br />旧版本只包含 <code>ZedLike.sqlite3.bak</code>、不包含 <code>.bak.blobs</code> 的恢复备份无法恢复已经被删除的外部大文件；升级后会清理这些失效引用，并保留可用的元数据与预览信息。</li
            ></ul
          ><h3>兼容性与行为说明</h3
          ><ul
            ><li
              ><strong>剪贴板私有事件不可用时的行为</strong><br />如果当前 macOS 版本、会话状态或 pboard daemon 生命周期导致私有 invalidation 链路不可用，ZedLike 会自动保留或恢复自适应轮询；功能正确性不依赖私有 API，只在可用时获得更低能耗与更快触发。</li
            ><li
              ><strong>升级前未持久化思考内容的旧会话</strong><br />若历史会话在升级前从未保存过 <code>reasoning_content</code>，极少数情况下思考模式模型仍可能报错；新开对话即可规避。</li
            ></ul
          ><h3>升级建议</h3
          ><ul
            ><li
              ><strong>使用思考模式或依赖 reasoning 回传时</strong><br />若遇到与 reasoning 相关的接口错误，优先新开对话；对关键旧线程可先验证一轮再长期使用。</li
            ><li
              ><strong>恢复过旧版 DB-only 备份后</strong
              ><br />建议在确认记录列表正常后重新创建一次恢复备份，让新的 <code>.bak</code> 与 <code>.bak.blobs</code> 成对保存，后续恢复会更完整。</li
            ></ul
          ></div
        ></article
      ><article id="v1.4.4" class="deck-changelog-card"
        ><header class="deck-changelog-head"
          ><span class="deck-changelog-title"
            ><span class="deck-changelog-node " aria-hidden="true"></span
            ><h2 class="deck-changelog-version"><a href="#v1.4.4">1.4.4</a></h2
            ><span class="deck-changelog-name">perlīmātus</span></span
          ><time datetime="2026-05-05">2026年5月5日</time
          ><span class="deck-changelog-actions"
            ><button
              type="button"
              class="deck-site-button deck-site-primary"
              data-download="/assets/components/zedlike-template.html"
              >下载</button
            ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
              >GitHub<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
              ></span></a></span></header
        ><div class="deck-changelog-notes"
          ><h3>优化</h3
          ><ul
            ><li
              >新增 LaTeX 公式渲染：横板模式的 Markdown 卡片预览与 Markdown/纯文本预览面板会按需渲染行内、块级、常见 equation/align/matrix/cases 环境以及 TeX 源中的公式块；Markdown 的「拷贝纯文本」会把公式导出为可读 Unicode 文本，同时保留行内 code 与代码块原文不被渲染；公式渲染结果增加内存缓存，减少列表卡片与预览切换时的重复计算，并保留预览面板原有滚动逻辑。</li
            ><li
              >优化自动检查更新的请求调度：保留原有固定检查时段不变，在客户端为每台设备生成稳定随机延迟，将集中整点请求打散到 30 分钟窗口内，平滑后端并发峰值，降低更新服务在高峰时段的错误率。</li
            ><li
              >新增卡片列表内的问卷反馈入口：当历史记录超过 99 条且处于默认全部列表时，自动在最前方展示不可聚焦、不可拖拽、不会进入搜索或标签过滤结果的反馈卡片；支持打开问卷、本次隐藏与永久隐藏，并针对横版/竖版、深色/浅色模式完成视觉适配。</li
            ><li
              >优化设置页「统计」页面的打开与刷新性能：统计数据上屏时避免不必要的隐式动画抖动，并在渲染前预热常用应用图标缓存，降低主线程卡顿；页面布局、图表样式与交互保持不变。</li
            ><li
              >优化后台数据库维护扫描：文件搜索文本回填、向量索引回填与缺失文件扫描从 OFFSET 分页改为基于 id 的 keyset 分批推进，大数据量下维护耗时更稳定，并避免越往后扫描越慢；不改变前台 UI、搜索语义或清理规则。</li
            ><li
              >优化 SQLite 读写调度：新增独立只读连接与 reader 队列，让历史列表、搜索、统计和轻量读取在 WAL 模式下不再排队等待写入、迁移、checkpoint 或后台维护任务；写入与维护仍保留在 writer 串行队列中，reader 不可用时自动回退，保证行为稳定。</li
            ><li
              >优化剪贴板解析与数据库写入热路径：剪贴板监听阶段只在主线程读取 NSPasteboard 快照，富文本、缩略图与类型解析移到后台执行；主表插入复用缓存的 SQLite UPSERT statement 并直接绑定 BLOB，减少重复 prepare 和大 payload 拷贝；后台语义 embedding 入库不再绕回 MainActor。</li
            ><li
              >优化语义搜索与 sqlite-vec 索引路径：sqlite-vec 向量写入、恢复与查询改用原生 Float32 BLOB，避免 JSON 字符串格式化与解析；向量命中后的回表改为按候选 id 批量读取并由语义距离恢复顺序，不再引入历史时间排序；安全模式下继续禁用向量索引以保持加密语义不变。</li
            ><li
              >优化 NL Embedding 语义搜索质量：中文内容统一使用同一 CJK word-embedding 平均向量空间，避免短中文查询与长中文记录在不同 embedding 空间中比较导致漏召回或误排序；同时增加精确/包含命中的召回与排序兜底，不引入任何内置词表或外部向量模型。</li
            ><li
              >优化语义 embedding 回填调度：向量缓存模型升级后立即持久化 schema 版本，并将 embedding 回填作为可恢复的后台维护任务分批推进，避免启动时反复 reset 缓存、重复备份或在大历史库上长时间占用 CPU。</li
            ><li
              >优化 SQLite WAL 与读路径维护：新增 WAL idle passive checkpoint 和 <code>journal_size_limit</code>，在面板空闲后低优先级收敛 WAL 文件大小；列表和导出等读路径不再顺手写回 legacy <code>unique_id</code> 或临时标记修复，改由后台维护任务分批处理，降低滚动、搜索和导出时的写放大。</li
            ><li
              >优化安全模式下混合搜索性能：复用加密搜索降级路径已经完成的解密精确匹配结果，避免再次构建快照并重复执行 exact ranking，同时跳过对密文字段无效的 SQL LIKE 兜底查询，降低 CPU 与能耗。</li
            ><li
              >优化大批量导出与智能文本分析性能：导出 JSON 编码与 U+2028/U+2029 清洗移出主线程，并将清洗流程合并为单次扫描；智能文本的纯文本判定改为一次遍历完成行长、中文比例与代码特征统计，降低导出、搜索和列表滚动场景下的 CPU 占用与卡顿风险。</li
            ><li
              >优化 LAN 文件夹 / 应用包传输的 archive 解包安全策略：允许 <code>.app</code>、framework 等包内常见的安全相对符号链接，同时继续拒绝绝对路径、<code>../../</code> 逃逸路径、重复 archive entry，以及任何 normalize 后会指向解包根目录外的符号链接。</li
            ><li
              >优化 LAN / iOS 同步在 VPN、代理增强模式和多网卡环境下的连接策略：仅使用真实局域网 IPv4 候选地址做发现与展示，监听端接受所有可用局域网接口，直连出站只在目标 IP 与物理接口网段匹配时才约束网卡，降低 Surge、VPN 或多 LAN 切换时无法连接的概率。</li
            ><li
              >优化 LAN 设备记录与手动直连地址管理：规范化 IPv4 输入，自动合并重复的手动设备和历史发现设备，并清理重复记录对应的凭据与元数据，减少同一设备重复出现、端口记忆错配或旧记录干扰连接的问题。</li
            ><li
              >优化脚本插件与智能规则执行性能：脚本超时改为独立调度，避免长脚本阻塞脚本队列或异步调用方；智能规则会复用单次快照、预编译规则信息与搜索文本范围，减少批量剪贴板处理时的重复字符串解析和规则遍历开销。</li
            ><li
              >优化脚本插件内存占用：普通非网络脚本转换改为在短生命周期 JavaScriptCore <code>jsc</code> 子进程中执行，避免 ZedLike 主进程因创建 <code>JSContext</code> 长期保留 4GB 级 <code>JS VM Gigacage</code> 虚拟地址空间；网络脚本仍保留原有授权 <code>fetch</code> 路径。</li
            ><li
              >优化 AI 聊天附件内存占用：限制 AI 附件保存的完整文本长度，并避免附件型消息把同一份大文本同时写入消息正文和附件内容，降低长文档、OCR 或大文件进入 AI 对话后的内存峰值与历史会话体积。</li
            ><li
              >优化搜索框与规则选择器体验：横版搜索框宽度与规则弹窗统一到卡片节奏，规则列表增加更轻量的鼠标悬浮反馈并移除干扰性的说明提示；搜索框新增稳定的 Ctrl+U 清空支持，竖版规则弹窗保持原有停靠距离与手感。</li
            ><li
              >优化横板模式 PDF 卡片预览：使用第一页内容铺满卡片预览区，并将文件名居中叠放在底部，去掉独立 PDF 图标，让 PDF 文件在横板列表中更像连续内容预览。</li
            ><li
              >优化 PDF 预览窗口底部控制：移除独立缩放工具栏，将缩放按钮移到底部信息栏时间左侧，并保留鼠标悬浮反馈，减少 PDF 内容区底部的视觉分层。</li
            ><li
              >优化图片预览窗口底部信息栏：图片预览恢复为实心底栏样式，并在文件大小左侧新增「复制 OCR 文本」按钮；按钮仅在图片已有 OCR 文本时显示，复用右键菜单的复制逻辑与底栏按钮的悬浮反馈。</li
            ></ul
          ><h3>修复</h3
          ><ul
            ><li
              >修复唤出 ZedLike 弹出面板时，SwiftUI 异步 DisplayLink 渲染线程解析动态 NSColor provider 可能触发 Swift 6 默认 MainActor 隔离断言并以 <code>_dispatch_assert_queue_fail</code> / <code>EXC_BREAKPOINT</code> 立即崩溃的问题；动态浅色/深色适配颜色现在统一通过非隔离 helper 创建，保留原有视觉效果。</li
            ><li
              >修复历史列表首屏包含 PDF 文件时，QuickLook 缩略图回调在 Swift 6 默认 MainActor 隔离下可能触发 <code>_dispatch_assert_queue_fail</code> / <code>EXC_BREAKPOINT</code>，导致打开侧边栏后立即崩溃的问题；PDF 缩略图仍由 QuickLook 生成，但回调结果会先安全回到主线程再更新缓存与界面。</li
            ><li
              >修复开启「删除确认」后，系统确认删除弹窗出现时主面板四个圆角位置露出淡色直角的问题；删除确认保留系统 NSAlert，但避开 SwiftUI <code>.alert</code> 自动添加的矩形遮罩层，保持 ZedLike 圆角面板视觉一致。</li
            ><li
              >修复 LAN 接收包含符号链接的 DMG / 应用包 archive 时，界面提示接收失败但文件内容已经落盘的问题；现在 archive 会先进入事务式 staging 目录，只有解包与完整安全校验全部通过后才提交到最终位置，失败、拒收或确认面板缺失都会自动清理已落盘内容，并在启动时清理历史遗留的 staging 目录。</li
            ><li
              >修复 AI 聊天界面中用户消息与 AI 回复首行距离过近的问题，并统一思考圆点、流式首 Token 与普通消息的垂直间距；从「思考中」切换到首次输出时不再出现文本位置突然上跳、贴近输入框的视觉异常。</li
            ><li
              >修复在「文件」标签下搜索时，FTS 过滤查询可能因 Swift 6 并发隔离检查触发 <code>_dispatch_assert_queue_fail</code> 并崩溃的问题；搜索结果与过滤语义保持不变。</li
            ><li
              >修复安全模式启动或迁移窗口中，混合明文/密文历史数据的兼容读取会把预期内的解密探测失败记录为错误日志的问题；真正的迁移、加密文件和云同步解密失败仍会正常报错。</li
            ><li
              >修复安全模式下模糊搜索、正则搜索和混合搜索无法稳定命中加密历史的问题：搜索排序使用解密后的轻量快照，并在安全模式 FTS 降级路径中保留类型与标签过滤；不改变搜索 UI 和结果展示样式。</li
            ><li
              >修复语义 embedding 回填遇到无文本图片、二进制内容或暂时无法生成向量的历史记录时可能反复调度同一批 pending 行的问题；这些不可嵌入记录现在会写入跳过标记并继续推进，避免阻塞后续文本记录重建向量。</li
            ><li
              >修复安全模式下后台 Keychain 解密暂时不可用时，语义 embedding 回填可能把 Base64 密文当作明文索引的问题；解密失败现在会作为可重试状态保留，避免写入不可命中的密文向量，并降低连续重试时的后台 CPU 抖动。</li
            ><li
              >修复复制 PNG / TIFF / JPEG 等已提供主图片数据的剪贴板内容时，仍会在主线程额外通过 <code>NSImage(pasteboard:)</code> 解码并重编码 PNG 的问题；现在只有主图片数据缺失时才走图片 fallback，减少大图复制时的内存峰值和 UI 卡顿。</li
            ><li
              >修复 legacy 空 <code>unique_id</code> 行在后台元数据回填时可能生成与当前可见条目不同 UUID 的问题；后台回填会优先复用读路径已经分配的 pending UUID，避免后续按 unique id 删除、同步或查询时命中不一致。</li
            ><li
              >修复缓存 UPSERT statement 在 SQLite 返回 <code>SQLITE_SCHEMA</code> 时可能先 finalize、随后又在 defer 中 reset / clear 同一 statement 指针的生命周期问题；现在会先完成正常 reset / clear，再释放缓存 statement 并在下一次写入时重新 prepare，避免 schema 变化场景下的未定义行为。</li
            ></ul
          ></div
        ></article
      ><article id="v1.4.3" class="deck-changelog-card"
        ><header class="deck-changelog-head"
          ><span class="deck-changelog-title"
            ><span class="deck-changelog-node " aria-hidden="true"></span
            ><h2 class="deck-changelog-version"><a href="#v1.4.3">1.4.3</a></h2
            ><span class="deck-changelog-name">herculean</span></span
          ><time datetime="2026-04-26">2026年4月26日</time
          ><span class="deck-changelog-actions"
            ><button
              type="button"
              class="deck-site-button deck-site-primary"
              data-download="/assets/components/zedlike-template.html"
              >下载</button
            ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
              >GitHub<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
              ></span></a></span></header
        ><div class="deck-changelog-notes"
          ><h3>优化</h3
          ><ul
            ><li
              ><strong>SQLite 数据库 P0 写放大与安全模式维护优化</strong> <!-- -->ZedLike 对剪贴板历史数据库做了一轮最小侵入的 P0 优化：FTS 全文索引现在只会在 <code>search_text</code>、来源 App 名称、自定义标题或加密状态真正变化时更新，给历史记录打标签、切换临时状态等轻量操作不再触发全文索引删除与重建，减少 SQLite WAL 写放大、分词开销和后台 checkpoint 压力。安全模式下，ZedLike 不再维护无法直接搜索的密文 FTS 索引，全文索引重建也会跳过加密记录；批量插入路径去掉了逐条 <code>SELECT count</code> 的额外查询，降低导入、同步和恢复时的数据库负载。与此同时，安全模式开启/关闭时的语义向量缓存迁移改为静默探测加密状态，不再把预期中的明文探测失败误报为 <code>authenticationFailure</code> 错误刷屏。</li
            ><li
              ><strong>Trace 驱动的规则搜索与 SwiftUI 氛围栏性能优化</strong> <!-- -->基于 8 份 Instruments Trace，ZedLike 优先处理了最重的规则搜索、代码语言规则搜索、加密数据库规则搜索与 SwiftUI 更新风暴热点：语言规则过滤现在会先用类型、App、日期、大小等低成本条件缩小候选范围，再只对真正可能命中的文本条目预热代码语言检测缓存，避免对会被其它规则淘汰的历史记录反复执行 <code>detectCodeLanguage</code
              >；底部氛围栏也减少了每帧字符串分配，并把装饰性动画刷新率降到更克制的 10fps，在不改变交互和功能的前提下降低 SwiftUI 文本排版与 AttributeGraph 更新压力。后台复制/纯后台 Trace 中主要耗时来自 MultipeerConnectivity 系统发送/等待线程，这次保持不改，避免为了不可控系统栈引入回归风险。</li
            ><li
              ><strong>冷启动面板查询、CPU 与内存占用优化</strong> <!-- -->根据冷启动面板查询与内存 Trace，ZedLike 现在会优先提交更小的首屏历史快照，并把总数统计延后到首屏显示之后，避免 <code>COUNT(*)</code> 与首屏列表查询在打开面板瞬间争抢 SQLite 队列；历史列表的类型/标签过滤也补充了与 <code>timestamp DESC, id DESC</code> 排序匹配的复合索引，减少过滤分页时的额外扫描和排序。与此同时，横板卡片的缩略图缓存容量进一步收紧，图片文件大小、Base64 图片探测、智能文本分析与链接元数据加载都改为更靠后的低优先级路径，避免面板刚打开就同时触发解码、字符串扫描、网络元数据解析和 SwiftUI 布局压力，让冷启动面板更快出现、CPU 峰值更平滑，内存峰值也更可控。</li
            ><li
              ><strong>Swift 6 Strict Concurrency Complete 级别并发大扫除</strong> <!-- -->ZedLike 这次完成了一轮大规模 Swift 6 并发治理：在 <code>SWIFT_STRICT_CONCURRENCY = complete</code>、默认 <code>MainActor</code> 隔离的最高检查强度下，系统性清掉了 300+ 条 Swift Concurrency 编译诊断，把主线程隔离、<code>Sendable</code> 边界、<code>@Sendable</code> 闭包捕获、SQLite 后台队列、Socket / LAN / iOS Sync / OCR / Script Plugin / Orbit Bridge 等高风险路径逐一收敛。大量过去“能跑但编译器已经报警”的隐性数据竞争点，现在都改成了更明确的 actor 边界、不可变快照、队列所有权或受控的后台安全入口；最终 clean build 的并发诊断已经归零。</li
            ><li
              ><strong>Swift 6 运行时隔离崩溃迁移补齐</strong> <!-- -->在完成 Swift 6 语言模式切换后，ZedLike 又针对默认 <code>MainActor</code> 隔离下的运行时断言做了一轮专项迁移：剪贴板轮询、ZedLike socket、SQLite 写入与统计查询、语义向量表恢复、代码高亮、OCR、NSItemProvider 拖拽/分享、iOS Sync、AI OAuth 回调服务、CloudKit 同步、DirectConnect 与 Multipeer 局域网收发等后台队列入口，现在都避免在主 actor 词法环境里直接创建会被 libdispatch / Network.framework / CloudKit 在后台队列执行的闭包。相关路径改为非隔离闭包工厂、不可变快照、显式 <code>Task { @MainActor ... }</code> 回跳，或由队列自身持有状态的非隔离 helper 执行，修复 <code>_dispatch_assert_queue_fail</code> / <code>_swift_task_checkIsolatedSwift</code> 这类 Swift 6 runtime 崩溃；同时修正 ZedLike socket 读事件从异步回跳导致的重复触发与内存暴涨风险。Debug 与 Release 主 target 均已在 Swift 6 下构建通过。</li
            ><li
              ><strong>编译警告清理与底层类型转换收敛</strong> <!-- -->继续收敛一批低风险编译警告：Accessibility 相关的 <code>AXUIElement</code> / <code>AXValue</code> / <code>CFArray</code> 类型转换从通用 <code>unsafeBitCast</code> 改为更明确的 <code>unsafeDowncast</code>，覆盖剪贴板、上下文感知排序、光标助手与 IDE Anchor 路径；同时把进程路径、硬件型号、LAN 地址等固定 C 字符缓冲区的字符串解析改为先按空字符截断、再使用 UTF-8 decoding，替代已废弃的数组版 <code>String(cString:)</code>。这些调整不改变功能行为，但能让 Xcode 26 / Swift 编译输出更干净，也让底层桥接边界更清晰。</li
            ><li
              ><strong>智能文本识别准确率与能耗优化</strong> <!-- -->ZedLike 的智能文本识别现在会优先通过标题、列表、任务列表、表格与代码围栏等结构化信号确认 Markdown，避免 Release Notes 这类 Markdown 文档被英文说明里的 <code>source</code>、<code>as</code>、<code>done</code>、<code>fi</code> 等弱关键词误判为 Shell 或 TypeScript；同时收紧 Shell 与 TypeScript 的语言判定，只有出现 shebang、命令行结构、<code
                >interface {}</code
              >、<code>type =</code>、<code>: string;</code> 等更明确的代码证据时才会进入对应语言。长文本识别也改为更稳定的采样与缓存策略，并在 Markdown 正则检测前加入轻量前置判断，减少滚动、预览与后台分析时的重复字符串扫描、CPU 抖动和能耗。</li
            ><li
              ><strong>智能分析缓存与代码识别路径再优化</strong> <!-- -->智能内容分析缓存现在会绑定内容版本、类型与即时计算开关，而不是只按剪贴板条目 ID 复用结果，避免 OCR、规则处理或内容更新后继续显示旧的 Markdown / 代码语言 / 计算结果；分析 Markdown 状态时也会复用同一次代码语言识别结果，减少重复扫描。HTML / XML 识别也增加了结构化标签与属性校验，短片段、Markdown 文档和被尖括号包住的 URL 不再容易被弱 HTML 特征误判，滚动、预览和后台分析时的准确率与 CPU 表现都更稳。</li
            ><li
              ><strong>Markdown 预览与横板卡片渲染升级</strong> <!-- -->Markdown 空格键预览现在改为更高效的 TextKit 渲染路径，保留原始换行，并补齐标题、分割线、列表、引用、代码块以及加粗/斜体/链接等常见语法；其中引用段落会以灰色斜体正文展示，不再额外显示左侧引用线或引用标记，避免窄预览中自动折行后出现断裂、重复的视觉噪音。预览区也采用与文本/代码预览一致的铺满布局和底部渐变浮层。横板模式下的 Markdown 卡片会直接渲染 Markdown 内容，不再把 <code>**</code> 等语法符号原样露出，同时移除额外的 MD 标签、保留底部字符数信息，让正文位置更靠上、可读区域更多；底部预览栏新增“拷贝纯文本”快捷按钮，并补齐多语言与悬停提示，方便把 Markdown 转成更易读的纯文本再复制。</li
            ><li
              ><strong>Markdown 表格渲染与预览排版优化</strong> <!-- -->Markdown 预览现在可以识别并渲染 GitHub 风格表格，支持表头、分隔行、左右/居中对齐、转义竖线以及代码片段里的竖线，并为大表格增加轻量截断保护，隐藏行数与隐藏列数提示也已补齐多语言文案；空格键预览中表格会以更清晰的行列网格、横向滚动和底部滚动留白展示，横板卡片则继续保留原有 Markdown 卡片渲染，不再额外渲染成横排表格卡片，避免列表内容被错误改写。与此同时，分割线渲染改为真正的一行视觉线，修复 <code>---</code> 被换行成多行长横线的问题，并微调表格与分割线的上下间距；表格行高也改为按单行内容量自适应，短行保持紧凑、长行适度增高，同时缓存一次表格布局结果，避免重复计算列宽、行高和纯文本回退内容导致预览时 CPU 飙高。</li
            ><li
              ><strong>Markdown 转纯文本 CPU 与入库路径优化</strong> <!-- -->Markdown 预览底栏的“拷贝纯文本”现在不再为了得到纯文本而重新走完整的富文本渲染链路，而是使用轻量 Markdown 文本解析路径直接生成可读纯文本，减少字体、段落样式、AttributedString 与表格回退渲染带来的 CPU 抖动。转换结果写入系统剪贴板时会标记为 ZedLike 内部派生内容，避免剪贴板轮询器再次把它当作外部复制重新做类型识别、智能文本分析和语义向量生成；同时 ZedLike 会主动把这条纯文本写入历史记录，确保系统剪贴板与 ZedLike 历史保持一致。</li
            ><li
              ><strong>浅色模式悬浮提示描边增强</strong> <!-- -->右上角按钮组和竖版底部按钮组共用的自定义悬浮提示，现在在浅色模式下会增加更明显的灰色描边；当 App 停靠在最顶部、弹窗背景接近纯白时，这个描边能让 tooltip 更有对比度和层次感。深色模式保持原有观感不变。</li
            ><li
              ><strong>ZedLike CLI 登录与聊天配置流程优化</strong> <!-- -->ZedLike 终端登录界面的 Provider 配置输入框现在支持 Ctrl+U、Command+Delete / Command+Backspace 快速清空当前行，粘贴错 API Key 或 Base URL 时不再需要逐字删除；同时 AI Chat 的 slash 命令新增 <code>/login</code>，可直接从聊天界面进入登录配置，完成或退出后会自动回到 AI Chat 并刷新当前 Provider 状态。</li
            ><li
              ><strong>ZedLike MCP 结构化剪贴板工具</strong> <!-- -->ZedLike MCP 新增 <code>deck_list_clipboard_items</code> 与 <code>deck_search_clipboard_items</code>，可以直接返回结构化 <code>items</code>，方便 AI 客户端继续引用 <code>item_id</code>、类型、来源 App、时间戳、标签与文本片段等元数据；<code
                >deck_read_latest_clipboard</code
              > 也升级为增强版，读取最新剪贴板时会一并返回完整元数据，而不只是纯文本。相关只读调用统一走轻量列表/搜索路径，并限制返回文本长度，避免大图、大文本或异常 JSON 回包影响 App 稳定性。</li
            ><li
              ><strong>ZedLike MCP 脚本插件自动化工具</strong> <!-- -->ZedLike MCP 新增 <code>deck_list_script_plugins</code>、<code
                >deck_read_script_plugin</code
              > 与 <code>deck_run_script_transform</code>，外部 Agent 现在可以先列出 ZedLike 里已安装的脚本插件，读取某个插件的 <code>manifest.json</code> 与主要文件内容，再安全地调用现有脚本插件对文本做固定转换、清洗、格式化或模板处理。插件读取沿用 ZedLike 原有的文件数量、大小与总字符上限保护；脚本执行走异步转换路径，不阻塞主线程；未授权的网络插件不会被静默放行，而是返回明确的权限提示，方便 Agent 在可控边界内复用 ZedLike 的本地自动化能力。</li
            ><li
              ><strong>ZedLike AI Chat Agent / YOLO 模式切换</strong> <!-- -->ZedLike AI Chat 现在支持通过 Shift+Tab 在默认 Agent 审批模式与 YOLO 自动审批模式之间切换；顶部会持续显示当前模式，YOLO 模式下工具执行仍沿用普通工具状态展示，只在旋转状态旁标注 “YOLO mode”，避免额外打断对话。</li
            ><li
              ><strong>上下文感知排序更聪明了</strong> <!-- -->ZedLike 的上下文感知排序不再只根据前台 App 做简单的类型偏好重排，而是会先扩大候选范围，再结合内容类型、时间新鲜度、代码语言、来源 App / IDE、source anchor，以及当前活动窗口标题里的任务关键词做加权排序，让更贴近你当前任务的内容更容易被顶到前面。现在面板打开前还会先捕获一次上下文快照，历史列表与 Quick Paste 复用同一份快照，避免 ZedLike 抢到焦点后窗口标题漂移造成首帧跳序或快捷粘贴顺序不一致；排序中的代码语言加权也改为轻量采样路径，不再为了小幅加分触发完整智能文本分析链路。</li
            ><li
              ><strong>列表滚动与智能文本分析能耗优化</strong> <!-- -->针对真实采样中暴露出的列表滚动与文本识别热点，ZedLike 现在会避免为大段文本反复计算任务 key，改用更稳定的内容版本标记；同时为代码语言检测增加缓存、将代码片段判断改为复用预编译正则，并把长文本的代码判断收敛到采样片段内，减少滚动、预览与快速浏览历史时的重复字符串扫描与 CPU 抖动。</li
            ><li
              ><strong>快捷键监听能耗优化</strong> <!-- -->ZedLike 优化了复制监听、队列粘贴与 Typing Paste 的全局快捷键监听链路：普通打字时不再让 ZedLike 为每个按键持续唤醒，而是先监听修饰键变化，只在命中可能触发 ZedLike 操作的组合键期间临时挂载 <code>keyDown</code> 监听，并带有当前修饰键状态重建与自动回收保护。App 启动时会打印 <code>InputMonitoringStartup</code> 日志，明确当前复制监听和 ZedLike 快捷键监听策略，方便排查与确认。</li
            ><li
              ><strong>大图预览内存与解码优化</strong> <!-- -->针对 Instruments Allocations 中暴露出的大图预览内存尖峰，ZedLike 现在会避免在主线程提前读取完整图片数据：文件图片与外置 blob 图片会优先在后台按路径或受控的 blob 读取入口生成降采样预览，并收紧 ImageIO 源缓存、预览解码像素上限与全局图片预览缓存容量，减少 CGImage、CG raster、CoreAnimation 与 IOSurface 的瞬时内存占用。这样在查看、缩放或切换大图时，内存增长更可控，预览仍保持清晰，同时降低重复解码带来的 CPU 与能耗抖动。</li
            ><li
              ><strong>局域网文件传输 CPU 与能耗优化</strong> <!-- -->根据 WLAN 文件传输 CPU Trace，ZedLike 现在在通过局域网发送文件 URL 时不会再提前调用完整数据解析路径读取文件内容，而是只快照文件路径并交给后续资源传输链路处理，避免发送前额外触发大文件 IO、内存占用和 CPU 抖动；同时，局域网接收到的文件类记录入库后会跳过语义向量生成，避免把文件路径类内容送进 <code>NLEmbedding</code> / CoreNLP 做低收益的后台计算。这样大文件接收完成后的 CPU 峰值和能耗更可控，文件名/路径仍然保留普通关键词搜索能力。</li
            ><li
              ><strong>搜索候选物化与 FTS / LIKE 过滤优化</strong> <!-- -->普通关键词、模糊搜索与混合搜索现在会优先用轻量数据库行和搜索快照完成候选排序，只在确定命中顺序后再物化真正需要展示的 <code>ClipboardItem</code>，避免为会被 fuzzy scorer 淘汰的候选提前创建完整对象、触发类型/智能分析相关开销。FTS 与 SQL LIKE 查询也会把类型过滤和 Tag 过滤尽量下推到数据库层，并补齐自定义标题的空值处理；搜索解密缓存增加总成本上限，fuzzy lowercased 文本缓存也减少了每次搜索的临时字典分配，让搜索、翻页与快速输入时的内存分配和 CPU 抖动更可控。</li
            ><li
              ><strong>加密模式混合搜索与卡片渲染性能优化</strong> <!-- -->根据 Xcode Instruments 中的加密模式混合搜索 Trace，ZedLike 现在会在历史列表和搜索结果物化时直接复用数据库中已持久化的内容类型，不再为每条记录重复触发代码语言检测、URL 判断和智能文本扫描；安全模式搜索也减少了重复读取偏好与解密分支判断。横板图片卡片不再为了显示尺寸而在 SwiftUI body 中读取或解密完整大图，而是随后台降采样顺手读取像素尺寸，并为图片缩略图解码和智能文本分析增加更保守的并发闸门，降低搜索、滚动和打开面板时的主线程卡顿、内存峰值与能耗抖动。</li
            ><li
              ><strong>记录导出、加密迁移与统计页性能优化</strong> <!-- -->根据 Instruments Trace 中暴露出的导出、数据库加解密与统计页热点，ZedLike 现在会在导出历史记录时直接使用数据库中已经持久化的元数据与完整 payload，不再为每条记录重新构造完整剪贴板对象并触发类型识别、代码语言检测等重复分析；开启或关闭安全模式时，加解密迁移会只处理状态真正需要变化的记录，并复用同一次获取的加密密钥与预编译数据库更新语句，减少 Keychain 访问、SQL 编译与重复检测开销；统计页也改为用更少的聚合 SQL 直接计算总数、今日/本周数量与最近 7 天活动分布，并缓存来源 App 名称解析，减少打开统计页时的数据库扫描、Bundle IO、内存分配与 CPU 抖动。</li
            ><li
              ><strong>AI 聊天流式回复性能优化</strong> <!-- -->根据 AI 聊天 SwiftUI Trace 中暴露出的流式回复热点，ZedLike 现在会降低流式文本刷新与自动滚动触发频率，避免每个小片段都带动画滚到底部，从而减少 <code>LazyVStack</code>、根视图几何与 SwiftUI Transaction 的重复布局压力；流式文本累积器也改为增量追加，避免长回复过程中反复 <code>joined()</code> 重建整段字符串，并且流式消息视图不再为每次刷新创建临时 <code>AIMessage</code>。ChatGPT 订阅模式的 SSE 读取路径也改为边读边解析工具调用，不再完整缓存响应体后再二次解析，让长回复时的内存占用、CPU 抖动和能耗更可控。</li
            ><li
              ><strong>启动路径轻量化</strong> <!-- -->ZedLike 现在会把部分非首帧必需的准备工作延后到真正用到时再初始化，并移除重复的启动清理与冗余事件分发启动，让整体启动过程更轻、更稳。</li
            ><li
              ><strong>安装包图标显示更稳定</strong> <!-- -->ZedLike 的 DMG 安装包现在会为最终安装包文件写入自定义图标，并默认使用浅色安装包图标，避免打包机器处于暗黑模式时把深色安装包外壳发布给所有用户。</li
            ><li
              ><strong>竖版模式链接行图标升级</strong> <!-- -->竖版列表中的链接类型条目，现在会先显示复制来源 App 的图标；网站 favicon 加载完成后自动替换为网站图标，加载失败则保留 App 图标。</li
            ><li
              ><strong>链接预览占位图标统一</strong> <!-- -->当网站 favicon 没有提取到时，横板卡片中的链接预览现在会使用与预览顶部一致的灰白地球图标，不再显示突兀的蓝色链接占位图，让链接卡片在列表里更统一、更干净。</li
            ><li
              ><strong>竖版面板顶部与底部层次感优化</strong> <!-- -->竖版模式下，顶部搜索与标签区域已改为覆盖式三层结构：底层历史记录连续延伸到顶部，中层使用更重的渐变模糊材质做柔和过渡，顶层保留搜索与标签交互；同时底部工具栏也升级为更重的渐变模糊层，并优化队列模式栏的左右对齐、文案密度与按钮 hover 厚度，让整块面板上下更统一、更有连续性。</li
            ><li
              ><strong>ASCII 氛围栏动画焕新</strong> <!-- -->ZedLike 底部的 ASCII 氛围栏已升级为更细腻的 braille 动画风格，并在不同状态下使用不同的动态效果，让整体观感更灵动、更有层次。</li
            ><li
              ><strong>文本预览底部模糊效果统一</strong> <!-- -->纯文本预览现在也采用与代码预览一致的底部模糊浮层布局，让预览区的整体视觉风格更统一、更干净。</li
            ><li
              ><strong>横板卡片头部信息层级微调</strong> <!-- -->横板模式下，历史卡片头部左侧的来源 App 图标已适度放大，同时 App 名称与时间两行文字的上下间距也略微收紧，让卡片头部的识别性与视觉重心更舒服、更协调。</li
            ><li
              ><strong>Tag 右键面板对齐与重命名手感优化</strong> <!-- -->右键点击 Tag 后弹出的操作面板中，底部颜色选择器现在采用更收敛的内边距、间距与按钮尺寸，整体左右边界会与上方菜单项更一致；同时编辑 Tag 标题时，除了按回车保存外，点击输入框外部区域也会自动提交重命名，而按 Esc 仍会直接取消，让这组交互更自然、更精致。</li
            ><li
              ><strong>历史条目重命名输入体验优化</strong> <!-- -->历史条目的自定义标题输入框现在支持更长的标题内容，并补齐了编辑时常用的 Command+A / C / V / X 快捷键；同时统一修复了占位文案居中、首次进入重命名时中文输入法首个拼音偶发不可见，以及长标题后输入区域水平偏移的问题，让标题重命名在英文与中文输入法下都更稳定、更自然。</li
            ></ul
          ><h3>修复</h3
          ><ul
            ><li
              ><strong>模拟键盘输入粘贴失控止损</strong> <!-- -->模拟键盘输入粘贴现在改为可取消的安全会话，并加入多重“失控止损”保护：输入过程中按 Esc、Ctrl+C / Ctrl+X、Command+C / Command+X、Command+.，再次触发模拟输入快捷键，或按下 ZedLike 主面板 / AI Chat 快捷键，都会立即停止正在进行的模拟输入；鼠标点击、滚轮、锁屏、屏幕睡眠、系统睡眠和会话切换也会触发硬停止。ZedLike 自己发送的合成输入事件会被标记并排除，避免误把自动输入识别成用户打断；同时超大文本会在启动前被安全拦截，不再因为误触快捷键把系统拖入长时间不可操作状态。</li
            ><li
              ><strong>本地自动化协议与剪贴板访问安全加固</strong> <!-- -->ZedLike 的剪贴板历史读取现在会在安全模式下走系统身份验证弹窗，<code>read</code>、<code>clipboard.latest</code>、<code
                >clipboard.list</code
              > 与 <code>clipboard.search</code> 等只读入口都不再能绕过用户验证直接读取历史内容，相关提示已补齐多语言文案。<code
                >deck://paste</code
              > 深链粘贴也改为强制身份验证，并修复验证通过后可能回退到旧的前台 App、导致乱跳或粘贴到错误窗口的问题：现在带 <code>targetBundleId</code> 时只会粘贴到明确目标 App，目标 App 未运行会返回清晰错误；不带目标的 <code>deck://paste</code> 只会把内容复制到系统剪贴板，不再擅自模拟 Cmd+V。与此同时，后台加密密钥读取改为 Keychain 失败时 fail-closed，只有明确不存在时才创建新密钥；上下文感知排序会截断异常超长窗口标题；ZedLike socket 的读写、鉴权与 HMAC 校验也从主线程挪到 socket 队列，避免本地 CLI 高频请求拖慢 ZedLike UI。ZedLike AI Chat 的流式会话状态也纳入锁保护，断连、写失败、取消与聊天 open/send/close 并发发生时，不再跨队列裸读写当前会话 ID，避免漏关会话或触发并发读写崩溃。</li
            ><li
              ><strong>Markdown 超长链接与大文件预览卡死修复</strong> <!-- -->修复 Markdown 文件或 Markdown 文本中包含超长连续链接、超长单词或异常大内容时，预览窗口可能在 CoreText / TextKit 排版阶段长时间占满 CPU、甚至看起来卡死的问题。Markdown 文件预览、横板卡片预览和“拷贝纯文本”现在都使用有上限的文件读取路径；内联链接解析限制标签和 URL 扫描长度；渲染阶段会把超长连续 token 以“头部 + … + 尾部”的形式做显示级截断，避免把几十万字符的 URL 原样交给系统排版。大 Markdown 文档的 TextKit 预览也不再强制主线程全量 layout，而是只预热可见前段并估算滚动高度，让异常 Markdown 仍能打开、滚动和关闭，不再拖垮主界面。</li
            ><li
              ><strong>复制后立即打开面板的实时刷新修复</strong> <!-- -->修复复制内容后立刻打开面板，或复制保存完成时面板仍在打开动画中，最新记录可能不会实时出现在列表顶部的问题。ZedLike 现在会在面板开始展示时就把数据层标记为可见状态；保存完成的新剪贴板记录会立即插入当前 UI，并同步合并到首屏预备快照中，避免动画结束后旧快照覆盖刚复制的新内容。音效触发时序保持不变。</li
            ><li
              ><strong>设置页开机自启动抖动与 CPU 占用异常修复</strong> <!-- -->修复替换 <code>/Applications/ZedLike.app</code
              >、刷新版本号或系统短暂同步登录项状态后，设置页“开机自启动”开关可能左右抖动并伴随 CPU 占用升高的问题。ZedLike 现在会把开关点击与系统状态同步分离：只有用户主动切换时才调用 <code>SMAppService</code> 注册/取消注册，程序化刷新只读取并反映真实登录项状态，避免 SwiftUI <code>onChange</code> 反复触发注册/反注册闭环；同时对启动时的辅助功能权限提示增加二次确认，减少 App 刚替换或 LaunchServices / TCC 刷新期间误报“权限丢失”的情况。</li
            ><li
              ><strong>ZedLike 流式回复时回车误清空输入修复</strong> <!-- -->修复了 AI 正在流式回复时按 Enter 会误清空输入框草稿的问题；现在只有在非斜杠命令且聊天状态为 Ready 时才允许发送，流式回复未完成时按 Enter 会提示"回复尚未完成，请先等待或按 ESC 停止"，输入内容不再丢失。</li
            ><li
              ><strong>ZedLike 客户端连接异常重置与超时控制</strong> <!-- -->ZedLike 客户端现在会在命令执行遇到连接异常（响应 ID 不匹配、读取失败等）时主动重置坏连接，避免后续命令继续使用已损坏的传输通道；同时为普通命令增加了 10 秒快速超时和 30 秒默认超时，防止无限等待无响应的连接，AI 流式回复命令则保持无超时以适配长回复场景。</li
            ><li
              ><strong>ZedLike 传输层缓冲区上限防护</strong> <!-- -->传输层接收缓冲区现在增加了 16 MB + 6 字节协议头的最大长度限制，防止异常或恶意超大帧导致内存无限膨胀；超出限制时会返回明确的协议错误并关闭连接。App 端发送帧也同步增加了 16 MB 载荷上限检查，避免发出超出协议定义的帧。</li
            ><li
              ><strong>ZedLike 错误信息本地化补齐</strong> <!-- -->为"接收缓冲区过大"等新增协议错误补齐了中英日韩等多语言文案，避免用户看到硬编码中文错误提示。</li
            ><li
              ><strong>ZedLike 配置目录 fallback 修复</strong> <code>app_support_dir</code> 函数现在会在 <code>HOME</code> 环境变量缺失时回退到 <code>/tmp/deckclip</code>，避免在特殊环境下因路径为空而崩溃。</li
            ><li
              ><strong>AI 与插件网络安全防护收紧</strong> <!-- -->收紧 AI 网页抓取、脚本插件 fetch 与 ZedLike 本地协议的安全边界：插件 ID 不再允许通过 <code>.</code> / <code>..</code> 归一化逃逸脚本目录，ZedLike 请求签名现在覆盖完整 args 参数，AI web_fetch 与插件 fetch 会阻断 localhost、内网、link-local、<code>.local</code> 等本机/局域网地址；相关拒绝提示也补齐了多语言文案。</li
            ><li
              ><strong>预览窗口随面板高度实时重定位</strong> <!-- -->现在在横板或竖版模式下调整主面板高度后，已打开的预览窗口会立即跟随新的面板位置重新对齐，不再停留在旧高度导致被面板遮住；如果先关闭再重新打开预览，也会继续保持正确位置。</li
            ><li
              ><strong>置顶面板下聚焦卡片拖拽预览裁切修复</strong> <!-- -->当启用“面板始终置顶”并拖拽当前聚焦的剪贴板卡片时，拖拽预览现在会按卡片最外层轮廓完整生成，不再把选中光环错误裁掉，也不会再在四个圆角位置出现多余的边缘残影。</li
            ><li
              ><strong>置顶面板下拖拽卡片层级修复</strong> <!-- -->当启用“面板始终置顶”后，拖拽卡片时面板现在会只在拖拽进行期间临时放宽窗口层级，让系统拖拽卡片可以正确显示在面板上方；拖拽结束后会立即恢复原本的置顶层级，因此平时仍然保持 ZedLike 压住 Dock 与普通窗口的现有行为。</li
            ><li
              ><strong>卡片拖拽起始与回弹闪烁修复</strong> <!-- -->修复了历史卡片在开始拖拽时偶发闪一下，以及拖到一半取消后系统将卡片飞回原位时，源卡片区域还会再做一次亮度过渡的问题。ZedLike 现已移除这层多余的本地透明度变化，让横板卡片与竖版列表项在拖拽预览、取消回弹和最终落位时都更稳定、更自然。</li
            ><li
              ><strong>预览底栏高度与快捷操作悬停反馈统一</strong> <!-- -->当预览底部出现“在 IDE 中打开”或“显示二维码”等快捷操作时，底栏高度现在会保持一致，不再因为附加控件出现而把整个底部撑开；这些快捷操作也补上了与面板其他按钮一致的 hover 高亮反馈。</li
            ><li
              ><strong>预览底栏信息进一步精简，并补充复制时间</strong> <!-- -->预览底栏不再显示链接、代码等内容的类型信息，非图片内容也不再显示大小；现在只有图片预览会保留大小显示，同时底栏会按系统当前地区与时间偏好显示复制时间，并移除“空格关闭”提示，让整体信息更干净。</li
            ><li
              ><strong>空格键链接预览与图片预览底部连续性优化</strong> <!-- -->空格键打开的链接预览现在改为与代码/文本预览一致的底部渐变覆盖层，不再使用灰色硬切底栏；同时图片预览也重构为三层结构：最底层是灰白棋盘格透明背景，中间层显示图片正文，最上层覆盖底部渐变与右上角放大按钮。这样在图片向下滚动或内容贴近底部时，底部露出的区域也会保持连续、柔和，并能更直观地表达透明区域。</li
            ><li
              ><strong>预览尺寸切换稳定性修复</strong> <!-- -->当预览在图片、文本等不同尺寸内容之间切换时，现在会统一采用更稳定的直接切换方式，避免出现错误的缩放、位移或残留过渡效果。</li
            ><li
              ><strong>图片切换到文本时的底部遮挡修复</strong> <!-- -->修复了从图片预览切换到纯文本预览时，底部信息栏偶发覆盖最后几行文本的问题。现在文本预览会在首帧和后续几何更新中稳定保留底部滚动留白，确保长文本末尾始终可以完整滚动到可视区域。</li
            ><li
              ><strong>竖版模式搜索框展开时界面偏移修复</strong> <!-- -->在竖版模式下（左侧或右侧停靠），点击搜索按钮展开后，搜索框不再把整个面板内容横向撑开，屏幕边缘区域也不会再被裁切到可视范围外。</li
            ><li
              ><strong>滚动与导航回归修复</strong> <!-- -->修复了布局调整后出现的多个滚动与导航问题：Ctrl+A / Ctrl+E 现在能正确滚动到列表首尾并完全可见；重新打开面板时会自动导航回首项；点击历史项后的自动居中滚动现已改为延迟触发，避免第一下点击立刻位移影响双击手感；横板与竖版模式下的滚轮导航也恢复正常。</li
            ><li
              ><strong>布局模式切换后快捷键失效回归修复</strong> <!-- -->修复了切换横板与竖板模式后面板内快捷键失效的问题（例如 Command + , 打开设置）。根因是新旧视图实例在切换时共享同一个事件处理器 key，导致旧实例误删新实例的监听器；现已改为实例级唯一 key 以避免冲突。</li
            ><li
              ><strong>AI 发送崩溃修复</strong> <!-- -->修复了所有 AI 模式（助手、订阅、API、一键配置）在发送消息后立即崩溃的问题。根因是在 <code>AIService.sendUserMessage</code> 中，<code>provider.sendMessage(...)</code> 返回的 <code>AsyncThrowingStream</code> 被包裹在 <code>TaskLocal.withValue</code> 作用域内创建，导致任务生命周期交错引发 <code>swift_task_dealloc</code> 崩溃；现已移除这层不必要的 <code>withExecutionContext</code> 包装，同时保留真正工具执行时的执行上下文设置。</li
            ><li
              ><strong>AI 面板、预览窗口与局域网提示并发稳定性修复</strong> <!-- -->修复了 AI 聊天浮窗、预览窗口以及局域网分享验证提示中的一组主线程隔离与计时器边界问题，减少了相关 Swift 并发构建告警，并让界面尺寸变化、滚动观察与倒计时更新更稳定。</li
            ><li
              ><strong>剪贴板、AI OAuth 与规则导入导出并发稳定性修复</strong> <!-- -->继续修复了一批低风险的 Swift 并发边界问题：收紧了剪贴板服务中的电源状态监听、暂停恢复定时器与提示音播放路径，避免非主线程边界访问；同时移除了 AI 会话存储与 OAuth 持久化中共享 <code>ISO8601DateFormatter</code> 的并发风险，并将规则导入导出路径调整为更纯粹的编解码工具边界，减少相关构建告警并提升整体稳定性。</li
            ><li
              ><strong>IDE 路径识别逻辑收紧修复</strong> <!-- -->收紧了 IDE 路径识别逻辑，不再将根目录或目录路径误识别为有效文件锚点，避免点击"在 IDE 中打开"时意外打开 Macintosh HD 根目录。</li
            ><li
              ><strong>置顶面板下按钮 Tooltip 被遮挡修复</strong> <!-- -->当启用"面板始终置顶"时，主面板按钮上的系统原生 <code>.help(...)</code> Tooltip 会被高层级面板窗口遮挡而完全不可见。现已将面板内的操作按钮与预览浮窗快捷按钮的 Tooltip 替换为独立的边框浮层窗口，其窗口层级始终比当前面板高一层，因此不会再被裁切或遮挡；Tooltip 默认显示在按钮正上方并自动避让屏幕边缘，短文案按自然宽度单行展示、长文案自动换行。圆角气泡移除了多余的阴影，去掉了四个角落的灰色直角残留，整体贴边更紧凑。同时补齐了"支持 ZedLike 开发"等 Tooltip 的多语言词条，使其在英文界面下也能正确显示。</li
            ></ul
          ></div
        ></article
      ><article id="v1.4.2" class="deck-changelog-card"
        ><header class="deck-changelog-head"
          ><span class="deck-changelog-title"
            ><span class="deck-changelog-node " aria-hidden="true"></span
            ><h2 class="deck-changelog-version"><a href="#v1.4.2">1.4.2</a></h2
            ><span class="deck-changelog-name">Oops</span></span
          ><time datetime="2026-04-18">2026年4月18日</time
          ><span class="deck-changelog-actions"
            ><button
              type="button"
              class="deck-site-button deck-site-primary"
              data-download="/assets/components/zedlike-template.html"
              >下载</button
            ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
              >GitHub<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
              ></span></a></span></header
        ><div class="deck-changelog-notes"
          ><h3>新增</h3
          ><ul
            ><li
              ><strong>Smart Rule AI 管理工具</strong><br />ZedLike AI 现在不仅能创建 Smart Rule，也可以列出、读取、修改和删除已有规则；App 内审批面板与 <code>deckclip chat</code>/<code
                >deckclip</code
              > 终端审批也会显示对应的规则预览、变更摘要和删除警告。</li
            ><li
              ><strong>ZedLike CLI AI 聊天审批</strong><br />在 <code>deckclip chat</code> 中，遇到脚本插件创建/修改/删除、剪贴板写入/删除、Smart Rule 生成等需要授权的操作时，现在会直接弹出审批面板；你可以在终端里查看摘要与预览，并用 <code>Y / Enter</code> 批准、<code>N / Esc</code> 拒绝。</li
            ><li
              ><strong>审批补丁结构化预览</strong><br />修改脚本插件时，补丁现在会按文件、hunk 与增删行数展示；支持普通 diff 与 <code>*** Begin Patch</code> 风格补丁，也能识别文件移动（move）并显示旧路径到新路径的变更关系。</li
            ><li
              ><strong>审批代码高亮</strong><br />审批面板会对 <code>manifest.json</code>、JSON 和 JavaScript 代码块做基础语法高亮，长预览也支持独立滚动。</li
            ></ul
          ><h3>优化</h3
          ><ul
            ><li
              ><strong>Smart Rule 自动删除粒度</strong><br />“多久之后自动删除” 现在最低支持 1 分钟；在 5 分钟以内可直接选择 1 / 2 / 3 / 4 / 5 分钟，超过 5 分钟后继续沿用原来的 5 分钟步进逻辑。AI 生成或修改规则时也同步支持 1 分钟的最小自动删除时间。</li
            ><li
              ><strong>聊天过程工具状态反馈</strong><br />AI 在搜索剪贴板、保存记忆、读写会话上下文、运行脚本插件等阶段时，顶部状态与对话尾部会显示更明确的进行中文案；连续搜索还会带上递增计数，减少“像卡住了一样”的观感。</li
            ><li
              ><strong>macOS 审批键盘体验</strong><br />审批面板打开时，会临时切到可输入 ASCII 的键盘布局，关闭后再恢复原输入法；在中文输入法等场景下，<code>Y / N</code> 快捷批准或拒绝更可靠。</li
            ><li
              ><strong>聊天模块结构与可维护性</strong><br /><code>deckclip chat</code>/<code>deckclip</code> 的实现拆分为 <code>app_impl</code>、<code>approval</code>、<code>render</code> 和 <code>tests</code> 模块，后续继续迭代聊天与审批功能时更容易维护。</li
            ><li
              ><strong>局域网共享后台策略平衡优化</strong
              ><br />重新调整了局域网共享在后台、熄屏与连接状态切换时的发现策略：相比频繁暂停、恢复或重建网络对象，ZedLike 现在更倾向于保持发现链路稳定运行，以优先降低异常退出与崩溃风险，同时减少因重复重建带来的额外开销。</li
            ><li
              ><strong>剪贴板后备轮询更省电</strong
              ><br />剪贴板监听的后备轮询现在会根据用户空闲状态、低功耗模式和设备热状态动态放宽间隔，并减少无变化时的重复调度，降低后台闲置时的不必要唤醒。</li
            ></ul
          ><h3>变更</h3
          ><ul
            ><li
              ><strong>局域网共享刷新与设备名生效方式</strong
              ><br />运行中的局域网共享设备名称现在会在下次重新开启该功能后再对外生效；同时“刷新搜索”会优先保留当前会话与发现链路，避免为了刷新列表而重建整套局域网共享对象。</li
            ><li
              ><strong>二进制瘦身改为启动后自动清理</strong><br />App 现在在启动后会自动扫描当前机型不需要的 App 二进制架构，并在发现可清理内容时直接执行清理；不再需要先进入“整理数据库 / 一键整理”再触发。设置页中的相关开关语义也同步调整为“启动时自动清理”，而“一键整理”里的二进制瘦身则改为补做与兜底路径。</li
            ><li
              ><strong>AI 工具执行授权策略</strong><br />当你已经明确表达“删 / 改 / 写 / 创建”等操作意图时，ZedLike AI 现在会直接执行对应工具调用，并把最终确认交给系统审批弹窗；不会再要求你重复一句话、输入固定确认短句，或做第二层、第三层口头确认。像删除脚本插件、删除剪贴板内容、覆盖已有插件这类操作，只要目标明确且能唯一定位就会直接继续；只有目标不清楚、存在重名或近似匹配时才会先澄清。</li
            ></ul
          ><h3>修复</h3
          ><ul
            ><li
              ><strong>快捷指令与 App Intents 并发兼容性</strong><br />修复了在开启完整严格并发检查并使用默认 <code>MainActor</code> 隔离时，快捷指令 / App Intents 元数据可能失效、消失，甚至在启动时触发注册崩溃的问题。相关静态元数据现已显式声明为非隔离，剪贴板实体映射也仅在真正读取 UI 隔离属性时回到主 actor，兼顾 Swift 6 并发安全与 Shortcuts 注册稳定性。</li
            ><li
              ><strong>二进制瘦身设置文案与多语言同步</strong
              ><br />补齐并更新了二进制瘦身相关设置文案的多语言资源，确保“启动时自动清理”和“一键整理补做瘦身”的新语义在各语言下保持一致，同时移除了旧的“仅启动扫描 / 整理时包含瘦身”残留文案。</li
            ><li
              ><strong>ZedLike CLI 安全依赖收敛</strong><br />修复了 <code>deckclip</code> 内部 <code>rand</code> / <code>lru</code> 相关安全告警，并将终端 UI 依赖从聚合 <code>ratatui</code> 拆分为 <code>ratatui-core</code>、<code>ratatui-crossterm</code> 与 <code>ratatui-widgets</code>，移除了旧的 <code>termwiz</code> 传递依赖链；此次仅涉及内部安全与兼容性更新，不影响 Swift App 对接协议，也不改变现有行为或 UI。</li
            ><li
              ><strong>ZedLike CLI PATH 安装器误写 Shell 配置</strong><br />修复了 ZedLike CLI 在回退到 <code>~/.local/bin</code> 时，可能把 zsh 配置文件路径猜错、误把目录字符串当作“已经配置”，甚至擅自新建 shell 启动文件的问题。现在只会在解析出真实 zsh 启动文件后，对已存在且可写的文件精确追加 ZedLike 自己管理的 PATH 行；拿不准时会直接跳过，不再碰用户配置。</li
            ><li
              ><strong>内存占用异常（56GB+ → 30MB 左右）</strong
              ><br />修复了特定SmartRule后台调度场景下的异常内存膨胀问题，内存占用从 56GB+ 降到 30MB 左右。</li
            ><li
              ><strong>Smart Rule 自动删除调度稳定性</strong
              ><br />修复了自动删除在取消与重新调度过程中可能重复触发的并发问题，避免后台任务风暴与异常资源占用。</li
            ><li
              ><strong>更新记录校验稳定性</strong
              ><br />进一步稳固了更新哈希记录的写入、读取与篡改校验流程，降低更新校验偶发异常的风险。</li
            ><li
              ><strong>ZedLike CLI 交互式输入删除逻辑</strong><br />在 <code>deckclip chat</code>/<code
                >deckclip</code
              > 的交互式输入中，Command + Delete 与 Control + U 现在会按终端常见语义，只删除当前行里光标之前的内容，而不再直接清空整行；当光标已经位于行首时，也不会再误删前一个换行。</li
            ><li
              ><strong>中文输入法切换导致的 Slash 面板误粘贴</strong><br />修复了在 <code>deckclip chat</code>/<code>deckclip</code> 中，输入 <code>/</code> 打开命令面板后，如果中文输入法候选还未确认就切换输入语言，空的终端 Paste 事件可能误触发“最近剪贴板文本”插入输入框的问题；同时当终端实际粘贴了普通文本时，现在也会优先使用终端真实输入，而不是被内部聊天剪贴板回退文本抢占。Slash 命令候选不会再异常消失，也不会再莫名粘贴最新剪贴板记录。</li
            ><li
              ><strong>长粘贴文本折叠为紧凑块显示</strong><br />在 <code>deckclip chat</code>/<code
                >deckclip</code
              > 中，超长粘贴文本现在会先折叠为输入区里的紧凑占位块，并在输入框上方显示摘要卡片，避免编辑区被大段内容直接撑满；提交消息时会自动恢复为完整原文发送，因此不会丢失上下文，也不会影响后续继续编辑其它内容。</li
            ><li
              ><strong>ZedLike CLI AI 跟随输出首轮协议稳定性</strong><br />修复了 <code>deckclip chat</code>/<code>deckclip</code> 在本地模型返回很快时，终端“跟随输出”首轮回复偶发报出协议错误并直接中断的问题；现在会先稳定完成会话确认，再继续接收后续流式事件，用 LM Studio 等本地模型时更可靠。</li
            ><li
              ><strong>审批补丁预览噪音</strong
              ><br />机器生成补丁中的包装标记会被过滤，审批窗口不再直接暴露大段原始 patch 包装文本，整体更易读。</li
            ><li
              ><strong>状态尾部布局稳定性</strong
              ><br />流式输出、审批等待和短状态提示在底部区域的对齐更稳定；已有会话内容在生成过程中不再被异常顶动。</li
            ><li
              ><strong>空格预览代码块滚动与顶部横幅体验</strong
              ><br />修复了空格预览中代码内容出现双层滚动条的问题，并重做了顶部语言横幅：代码预览现在改为单一滚动路径，顶部语言条调整为更贴边的毛玻璃长条，模糊覆盖与渐变过渡也更自然；同时微调了 <code>Swift</code> 等语言标签的位置，减少顶部硬截断与可见边缘感。</li
            ><li
              ><strong>局域网共享后台稳定性</strong
              ><br />修复了局域网共享在后台、熄屏、刷新搜索或设备状态变化后，系统网络发现链路可能被频繁取消并重建，从而导致 ZedLike 异常退出或崩溃的问题；本次更新优先收敛高风险的生命周期抖动。</li
            ></ul
          ><h3>测试</h3
          ><ul
            ><li
              ><strong>Smart Rule AI 工具与 1 分钟自动删除测试</strong><br />新增 Smart Rule AI 工具生命周期测试，覆盖列出、读取、修改、删除规则流程，并补充 <code>auto_delete</code> 最小 1 分钟的构建校验，降低规则编辑与自动删除行为的回归风险。</li
            ><li
              ><strong>聊天渲染与审批回归测试</strong><br />新增渲染性能、输入布局、输入历史、附件恢复、slash 命令归一化、审批覆盖层、流式状态以及删除行为等测试，进一步补强 <code>deckclip chat</code>/<code
                >deckclip</code
              > 的回归覆盖。</li
            ><li
              ><strong>中文输入法切换与终端粘贴回归测试</strong
              ><br />新增终端粘贴处理回归测试，覆盖中文输入法未完成候选时切换语言所触发的空 Paste 事件不会污染 Slash 查询，以及正常文本粘贴会优先使用终端实际输入而不是内部聊天剪贴板回退文本。</li
            ><li
              ><strong>长粘贴折叠与恢复回归测试</strong><br />新增 <code>deckclip chat</code> 长粘贴处理回归测试，覆盖超长文本折叠为占位块、发送前恢复全文、占位块边界整块删除、输入历史恢复以及输入面板高度变化等行为，降低后续编辑态与提交流程的回归风险。</li
            ><li
              ><strong>自动删除与更新记录回归测试</strong><br />新增 Smart Rule 自动删除调度回归测试，并补强更新哈希记录读写与篡改校验测试，进一步降低后续回归风险。</li
            ></ul
          ></div
        ></article
      ><article id="v1.4.1" class="deck-changelog-card"
        ><header class="deck-changelog-head"
          ><span class="deck-changelog-title"
            ><span class="deck-changelog-node " aria-hidden="true"></span
            ><h2 class="deck-changelog-version"><a href="#v1.4.1">1.4.1</a></h2
            ><span class="deck-changelog-name">contrite</span></span
          ><time datetime="2026-04-13">2026年4月13日</time
          ><span class="deck-changelog-actions"
            ><button
              type="button"
              class="deck-site-button deck-site-primary"
              data-download="/assets/components/zedlike-template.html"
              >下载</button
            ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
              >GitHub<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
              ></span></a></span></header
        ><div class="deck-changelog-notes"
          ><h3>新增</h3
          ><ul
            ><li
              ><strong>ZedLike CLI AI 聊天模型切换</strong><br />在 <code>deckclip chat</code> 中新增 <code>/model</code>，可直接打开当前 Provider 的模型编辑区并修改模型名称；保存后，下一条消息会立即使用新模型。也可以按 <code>Ctrl+O</code> 直接打开模型编辑区。</li
            ></ul
          ><h3>修复</h3
          ><ul
            ><li
              ><strong>ZedLike CLI AI 聊天 slash 命令列表</strong><br />当 slash 命令超过当前可见行数时，命令列表现在会跟随选择滚动，键盘上下键、滚轮和鼠标点击都能稳定选中所有命令。</li
            ><li
              ><strong>ZedLike CLI 安装器 Shell PATH 写入</strong><br />CLI 安装器现在只会对现有且可写的 shell 启动文件做安全追加；如果 <code>.zshrc</code> 只读，会自动回退到可写的 <code>.zprofile</code>；只有文件不存在时才会新建，不再覆盖用户已有的 shell 配置文件。</li
            ></ul
          ></div
        ></article
      ><article id="v1.4.0" class="deck-changelog-card"
        ><header class="deck-changelog-head"
          ><span class="deck-changelog-title"
            ><span class="deck-changelog-node " aria-hidden="true"></span
            ><h2 class="deck-changelog-version"><a href="#v1.4.0">1.4.0</a></h2
            ><span class="deck-changelog-name">vinculum</span></span
          ><time datetime="2026-04-12">2026年4月12日</time
          ><span class="deck-changelog-actions"
            ><button
              type="button"
              class="deck-site-button deck-site-primary"
              data-download="/assets/components/zedlike-template.html"
              >下载</button
            ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
              >GitHub<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
              ></span></a></span></header
        ><div class="deck-changelog-notes"
          ><h3>新增</h3
          ><ul
            ><li
              ><strong>iOS 同步</strong><br />在 Mac 设置中可开启局域网纯文本同步：通过「快捷指令」从 Mac <strong>拉取</strong>最近一条可下载文本到 iPhone，或将 iPhone 剪贴板<strong>上传</strong>到 Mac（写入剪贴板并降低重复入库）。</li
            ><li
              ><strong>快捷指令配对</strong><br />安装 ZedLike 提供的「ZedLike iOS 同步」快捷指令时，系统会<strong>提示输入配对码一次</strong>，之后长期有效。</li
            ><li
              ><strong>AI 会话长上下文（加密 + 按需读取）</strong><br />AI 助手新增 <code>save_session_context</code> / <code>read_session_context</code> / <code>delete_session_context</code>：每条记录为本地<strong>独立加密文件</strong>（YAML 头 + 长正文），每轮仅向模型注入<strong>标题与源信息索引</strong>；完整正文需通过工具读取，便于控 token。与「跨窗口记忆」（≤30 字短句、全文注入）互补；可在「AI 助手」设置中单独开关，并查看条数与清理过期条目。</li
            ><li
              ><strong>ZedLike CLI（命令行控制）</strong><br />在设置中启用「ZedLike CLI」后，<code>deckclip</code> 命令行工具通过 <strong>Unix Domain Socket</strong> 安全地控制面板、剪贴板与 AI 功能——零网络暴露、三层本地验证（二进制哈希 + Token + HMAC-SHA256）。App 启动时自动安装 <code>/usr/local/bin/deckclip</code>（或 <code>~/.local/bin</code>）。</li
            ><li
              ><strong>支持的命令 / Supported commands</strong><br /><code>deckclip health</code>：检查 App 连接状态。<br /><code>deckclip write &lt;text&gt;</code>：写入剪贴板（支持 stdin 管道与 <code>--tag</code>）。<br /><code>deckclip read</code>：读取最近一条剪贴板内容。<br /><code
                >deckclip paste &lt;1-9&gt;</code
              >：按序号快速粘贴。<br /><code>deckclip panel toggle</code>：显示/隐藏面板。<br /><code
                >deckclip</code
              >（无参）：在交互式终端里直接进入 AI 聊天界面。<br /><code>deckclip chat</code>：进入交互式 AI 聊天，走与 App 一致的真实会话流，并支持 <code>/cost</code
              >、<code>/compact</code>、<code>/copy</code>、<code>/resume</code>、<code>/clear</code>。<br /><code
                >deckclip ai run &lt;prompt&gt;</code
              >：运行 AI 指令。<br /><code>deckclip ai search &lt;query&gt;</code>：AI 语义搜索。<br /><code
                >deckclip ai transform &lt;prompt&gt;</code
              >：AI 转换剪贴板内容。<br /><code>deckclip completion &lt;shell&gt;</code>：生成 Shell 自动补全。<br /><code>deckclip login</code>：在 CLI 中配置 ZedLike AI 提供商，包括 ChatGPT、OpenAI API、Anthropic API 与 Ollama。<br /><code>deckclip version</code>：显示版本信息与 ASCII Art 图标。<br /><code>deckclip mcp serve</code>：以前台 stdio 方式运行 ZedLike MCP bridge。<br /><code
                >deckclip mcp tools</code
              >：列出首发 MCP tools 与参数。<br /><code>deckclip mcp doctor</code>：检查 ZedLike App、本地 socket/token 与客户端配置路径。<br /><code
                >deckclip mcp setup --client &lt;claude-desktop|cursor|codex|opencode|all&gt;</code
              >：输出或写入 MCP 客户端配置片段。</li
            ><li
              ><strong>CLI 语言与输出 / CLI language and output</strong><br />所有命令支持 <code>--json</code> 全局标志输出 JSON 格式，适合脚本与 AI Agent 集成。CLI 会自动跟随 App 语言（zh-Hans / zh-Hant / en / de / fr / ja / ko），包括所有 <code>--help</code> 与子命令帮助文本。</li
            ></ul
          ><h3>优化</h3
          ><ul
            ><li><strong>复制音效</strong><br />复制到剪贴板时使用新的音效反馈，听感更清晰、与操作更一致。</li
            ><li
              ><strong>AI 助手提供商图标</strong><br />「AI 助手」设置里，各提供商选项旁显示对应的品牌图标；ChatGPT 订阅与 OpenAI API 使用同一枚 OpenAI 图标。</li
            ><li
              ><strong>ChatGPT 订阅 · Codex 后端请求对齐</strong><br />使用 ChatGPT 订阅时，对官方 Codex 接口的请求会携带与 OAuth 一致的客户端标识、结构化 User-Agent、账户与会话相关头字段，并在请求体中附带与对话一致的缓存键；带推理参数时与官方客户端同样请求加密的推理内容字段。</li
            ><li
              ><strong>Smart Rule · AI 网页能力</strong><br />智能规则触发的 AI 自动化现在可使用 <code>web_search</code> 与 <code>web_fetch</code>（与 AI 助手一致），便于按链接或关键词检索、抓取公开网页内容；仍仅作用于当前触发条目，不扩大其它剪贴板或本地文件权限。</li
            ><li
              ><strong>sqlite-vec（语义向量索引）</strong><br />嵌入式 <strong>sqlite-vec</strong> 升级至 <strong>v0.1.9</strong>（含 DELETE 与相关稳定性修复）；仍以静态 amalgamation 编译进应用，无需单独加载扩展。</li
            ><li
              ><strong>AI 聊天面板性能与稳定性</strong
              ><br />流式输出时减少滚动视图重复解析；长回复累加器降低换行扫描与全文拼接开销；上下文用量估算合并短时重复触发；工具审批在切换会话、新建对话或关闭面板时正确收尾，避免挂起；长会话消息列表采用惰性布局以降低内存压力。</li
            ><li
              ><strong>iCloud 同步（编译期开关 + 队列）</strong><br />增加 <strong><code>DeckBuildFlags.isCloudSyncCompiledIn</code></strong
              >（默认关闭）：未打算开启 CloudKit 时不走同步、不创建 <code>CKContainer</code>、不派发后台同步任务；与 <code>UserDefaults</code> 双保险。启用后：<code
                >CKContainer</code
              > 改为不可变实例；待上传项先按 item id 合并再在 flush 前调用 <code>createRecord</code>，减少重复加密与临时文件；<code>syncItem</code> 与物化任务使用强引用，避免标志位卡死。</li
            ><li
              ><strong>搜索与列表</strong><br />清空搜索回到默认列表时，若已在默认态则<strong
                >不再重复</strong
              > <code>loadInitialData()</code>；模糊搜索在候选不足时先扫描行构建 <strong>SearchSnapshot</strong>、再对命中结果物化 <code>ClipboardItem</code
              >，降低主路径与内存峰值；编辑自定义标题时仅<strong>按条失效</strong>搜索预处理缓存，而非全量清空。</li
            ><li
              ><strong>链接预览面板</strong><br />顶部预览区拆为独立子视图；Apple 流媒体封面<strong>文字对比色</strong>按图像 TIFF 做缓存，减少重复像素采样。</li
            ><li
              ><strong>邮件反馈（纯文本）</strong><br />移除内置 HTML 工单模板，通过系统邮件撰写反馈时<strong>正文改为纯文本</strong>，便于在邮件客户端中直接编辑；仍自动附带 <strong>Ticket</strong>、来源与设备/应用诊断信息（并本地化提示文案）。</li
            ></ul
          ><h3>修复</h3
          ><ul
            ><li
              ><strong>AI 聊天全局快捷键</strong><br />聊天面板仍处于打开状态、但已切换到其它应用或 ZedLike 其它窗口时，快捷键会<strong>前置并激活面板</strong>，而不再被误判为「关闭」。再次在聊天已聚焦时按同一快捷键仍可收起。</li
            ><li
              ><strong>AI 助手 · Anthropic 兼容接口</strong><br />第三方文档若只给出不含 <code>/v1</code> 的基址（例如 MiniMax），ZedLike 会自动补全正确的 Messages 请求路径，避免误配导致的失败；设置中增加简要说明。</li
            ><li
              ><strong>iOS 同步与快捷指令兼容性</strong><br />修复 Swift 6 编译模式下 iOS 局域网同步、后台拉取与快捷指令导出相关的并发隔离问题，减少构建报错并提升同步稳定性。</li
            ><li
              ><strong>CloudSync 与 SQLite 符号</strong><br /><code>CloudSyncService</code> 引入 <code>import SQLite</code> 以读取 <code>fetchRow</code> 的 <code>id</code>；<code>Result</code> 与 SQLite 模块内类型冲突时显式使用 <strong><code>Swift.Result</code></strong
              >；物化任务由 <code>weak self</code> 改为强引用，避免 <strong><code>isMaterializingPendingSync</code> 永久为 true</strong> 导致后续同步不再执行。</li
            ></ul
          ></div
        ></article
      ><nav class="deck-changelog-pager" aria-label="按版本浏览"
        ><span class="deck-changelog-step deck-changelog-off"
          >← <!-- -->上一页</span
        ><span class="deck-changelog-pages"
          ><a class="deck-changelog-here" href="/zh-cn/changelog" aria-current="page" aria-label="1, ZedLike 1.4"
            >1</a
          ><a href="/assets/components/zedlike-template.html" aria-label="2, ZedLike 1.3">2</a
          ><a href="/assets/components/zedlike-template.html" aria-label="3, ZedLike 1.2">3</a
          ><a href="/assets/components/zedlike-template.html" aria-label="4, ZedLike 1.1">4</a
          ><a href="/assets/components/zedlike-template.html" aria-label="5, ZedLike 1.0">5</a></span
        ><a class="deck-changelog-step" href="/assets/components/zedlike-template.html"
          >下一页<!-- --> →</a
        ><span class="deck-changelog-count">第 1 页，共 5 页</span></nav
      ></div
    ></div
  ></main
>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/cla": {
    locale: "zh",
    title: "贡献者许可协议 — ZedLike",
    description: "向 ZedLike 提交贡献所依据的协议，以及如何同意它。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"
        ><h1 class="deck-section-heading-title">贡献者许可协议</h1></div
      ></div
    ><p class="deck-subpage-facts"
      ><span
        >最后更新<!-- --> · <time datetime="2026-12-05">2026年12月5日</time></span
      ></p
    ><p class="deck-subpage-small"
      ><a href="/assets/components/zedlike-template.html">在 GitHub 上查看</a></p
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><div class="deck-legal-layout deck-legal-alone"
    ><article class="deck-legal-doc"
      ><div
        ><p
          >本文是英文版 <a href="/cla" rel="noopener">ZedLike 贡献者许可协议</a> 的中文译本，仅供参考。两者如有不一致，以英文版为准。</p
        ><p
          >本协议由你与 潘禹泽（下称“维护者”）订立，适用于你向维护者拥有的任何仓库提交的每一项贡献（代码、文档、素材或其他材料），包括通过拉取请求（pull request）、补丁或 issue 提交的贡献。</p
        ><ol
          ><li><strong>所有权。</strong> 你保留对你的贡献的著作权。</li
          ><li
            ><strong>著作权许可。</strong> 你授予维护者以及维护者授权的任何人一项永久、全球范围、非独占、免版税、不可撤销的许可，可以按任何条款（包括商业条款和专有条款）使用、复制、修改、分发、再许可和重新许可你的贡献以及基于你的贡献的作品。</li
          ><li
            ><strong>专利许可。</strong> 你授予维护者以及包含你的贡献的软件的接收者一项永久、全球范围、非独占、免版税、不可撤销的许可。该许可涵盖你有权许可的专利权利要求中，因你的贡献本身，或因你的贡献与其被提交到的软件相结合，而必然受到侵犯的部分。</li
          ><li
            ><strong>你的保证。</strong> 每一项贡献都是你的原创作品，或者你有权依照本协议提交它。如果你的雇主对你的作品享有权利，你已取得雇主的许可，或雇主已放弃这些权利。上述任何一点不再成立时，你会告知维护者。</li
          ><li
            ><strong>无义务。</strong> 维护者没有义务使用你的贡献。你没有义务提供支持，你的贡献按“现状”提供。</li
          ></ol
        ><p
          ><strong>如何同意。</strong> 在你发起的每个拉取请求下，用发起该拉取请求的同一个 GitHub 账号，单独发表一条评论，内容是下面这句英文原文，一字不差，不要翻译：</p
        ><blockquote><p>I have read and agree to the ZedLike Contributor License Agreement.</p></blockquote></div
      ></article
    ></div
  ></main
>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/compare": {
    locale: "zh",
    title: "对比 — ZedLike",
    description: "ZedLike 与 Maccy、Paste 以及 macOS 自带剪贴板历史的对比：价格、平台、保存期限、搜索、同步等。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"
        ><h1 class="deck-section-heading-title">对比</h1
        ></div
      ></div
    ><p class="deck-section-heading-hero-lead">Mac 上常见的几种剪贴板方案，放在一起看。</p
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
      ></span
      ></div
    ></div
  ><section class="deck-comparison-wrap"
    ><div class="deck-comparison-scroll" tabindex="0"
      ><table class="deck-comparison-table"
        ><thead
          ><tr
            ><th scope="col">功能</th
            ><th scope="col" class="deck-comparison-deck"
              ><span class="deck-comparison-app"
                ><img
                  src="/assets/components/deckclip-media/deck-c321b4e8b.png"
                  alt=""
                  width="28"
                  height="28"
                  loading="lazy"
                  decoding="async">ZedLike</span
              ></th
            ><th scope="col"
              ><span class="deck-comparison-app"
                ><img
                  src="/assets/components/deckclip-media/maccy-ea7f13bd3.png"
                  alt=""
                  width="28"
                  height="28"
                  loading="lazy"
                  decoding="async">Maccy</span
              ></th
            ><th scope="col"
              ><span class="deck-comparison-app"
                ><img
                  src="/assets/components/deckclip-media/paste-d5e3cfd26.png"
                  alt=""
                  width="28"
                  height="28"
                  loading="lazy"
                  decoding="async">Paste</span
              ></th
            ><th scope="col"
              ><span class="deck-comparison-app"
                ><img
                  src="/assets/components/deckclip-media/spotlight-dade0e306.png"
                  alt=""
                  width="28"
                  height="28"
                  loading="lazy"
                  decoding="async">macOS 聚焦</span
              ></th
            ></tr
          ></thead
        ><tbody
          ><tr
            ><th scope="row">价格</th
            ><td class="deck-comparison-deck ">免费</td
            ><td class=" ">免费</td
            ><td class=" ">$2.49/月或 $29.99/年，也可买断</td
            ><td class=" ">系统自带</td
            ></tr
          ><tr
            ><th scope="row">设备</th
            ><td class="deck-comparison-deck ">Mac</td
            ><td class=" ">Mac</td
            ><td class=" ">Mac、iPhone、iPad</td
            ><td class=" ">Mac，macOS 26 及以上</td
            ></tr
          ><tr
            ><th scope="row">历史保存</th
            ><td class="deck-comparison-deck ">1 天到永久</td
            ><td class=" ">按条数上限</td
            ><td class=" ">自行设定</td
            ><td class=" ">30 分钟、8 小时或 7 天</td
            ></tr
          ><tr
            ><th scope="row">搜索</th
            ><td class="deck-comparison-deck ">关键词、正则、语义</td
            ><td class=" ">关键词</td
            ><td class=" ">关键词与筛选</td
            ><td class=" ">关键词</td
            ></tr
          ><tr
            ><th scope="row">图片文字识别</th
            ><td class="deck-comparison-deck ">支持</td
            ><td class=" deck-comparison-none">—</td
            ><td class=" ">支持</td
            ><td class=" deck-comparison-none">—</td
            ></tr
          ><tr
            ><th scope="row">置顶常用</th
            ><td class="deck-comparison-deck ">支持</td
            ><td class=" ">支持</td
            ><td class=" ">收藏板</td
            ><td class=" deck-comparison-none">—</td
            ></tr
          ><tr
            ><th scope="row">按顺序粘贴</th
            ><td class="deck-comparison-deck ">队列粘贴</td
            ><td class=" deck-comparison-none">—</td
            ><td class=" ">Paste Stack</td
            ><td class=" deck-comparison-none">—</td
            ></tr
          ><tr
            ><th scope="row">跨设备</th
            ><td class="deck-comparison-deck ">Mac 之间局域网互传</td
            ><td class=" deck-comparison-none">—</td
            ><td class=" ">iCloud 同步</td
            ><td class=" deck-comparison-none">—</td
            ></tr
          ><tr
            ><th scope="row">命令行与 MCP</th
            ><td class="deck-comparison-deck ">都支持</td
            ><td class=" deck-comparison-none">—</td
            ><td class=" ">MCP</td
            ><td class=" deck-comparison-none">—</td
            ></tr
          ><tr
            ><th scope="row">源码</th
            ><td class="deck-comparison-deck ">公开可读</td
            ><td class=" ">开源（MIT）</td
            ><td class=" ">不公开</td
            ><td class=" ">不公开</td
            ></tr
          ></tbody
        ></table
      ></div
    ><p class="deck-comparison-checked">以上信息于 2026 年 12 月对照各产品官方页面核对。</p
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
      ></span
      ></div
    ></div
  ><section class="deck-feature-row-row"
    ><h2>带上你的历史记录</h2
    ><div class="deck-feature-row-body"
      ><p>Paste、Maccy、PasteNow、Flycut、PasteBar 和 CliperX 里的历史记录，都可以在 ZedLike 设置中一键导入。</p
      ><svg
        class="deck-migration-flow deck-migration-wide"
        viewBox="0 0 720 192"
        role="img"
        aria-hidden="true"
        ><path class="deck-migration-line" d="M 528 50 C 482 50, 472 95, 430 95 L 82 95"
        ></path
        ><path class="deck-migration-line" d="M 528 142 C 482 142, 472 95, 430 95 L 82 95"
        ></path
        ><g class="deck-migration-deck"
          ><image
            href="/assets/components/deckclip-media/deck-c321b4e8b.png"
            x="0"
            y="59"
            width="72"
            height="72"
          ></image
          ></g
        ><text class="deck-migration-name" x="36" y="152">ZedLike</text
        ><g
          ><g class="deck-migration-source "
            ><image
              href="/assets/components/deckclip-media/paste-d5e3cfd26.png"
              x="536"
              y="24"
              width="52"
              height="52"
            ></image
            ></g
          ><text class="deck-migration-label" x="562" y="92">Paste</text
          ></g
        ><g
          ><g class="deck-migration-source deck-migration-d1"
            ><image
              href="/assets/components/deckclip-media/maccy-ea7f13bd3.png"
              x="600"
              y="24"
              width="52"
              height="52"
            ></image
            ></g
          ><text class="deck-migration-label" x="626" y="92">Maccy</text
          ></g
        ><g
          ><g class="deck-migration-source deck-migration-d2"
            ><image
              href="/assets/components/deckclip-media/pastenow-08f55639d.png"
              x="664"
              y="24"
              width="52"
              height="52"
            ></image
            ></g
          ><text class="deck-migration-label" x="690" y="92">PasteNow</text
          ></g
        ><g
          ><g class="deck-migration-source deck-migration-d3"
            ><image
              href="/assets/components/deckclip-media/flycut-fcdfa6539.png"
              x="536"
              y="116"
              width="52"
              height="52"
            ></image
            ></g
          ><text class="deck-migration-label" x="562" y="184">Flycut</text
          ></g
        ><g
          ><g class="deck-migration-source deck-migration-d4"
            ><image
              href="/assets/components/deckclip-media/pastebar-f25b8109a.png"
              x="600"
              y="116"
              width="52"
              height="52"
            ></image
            ></g
          ><text class="deck-migration-label" x="626" y="184">PasteBar</text
          ></g
        ><g
          ><g class="deck-migration-source deck-migration-d5"
            ><image
              href="/assets/components/deckclip-media/cliperx-1bf5f4735.png"
              x="664"
              y="116"
              width="52"
              height="52"
            ></image
            ></g
          ><text class="deck-migration-label" x="690" y="184">CliperX</text
          ></g
        ><image
          class="deck-migration-copy"
          href="/assets/components/deckclip-media/paste-d5e3cfd26.png"
          x="-10"
          y="-10"
          width="20"
          height="20"
          opacity="0"
          ><animateMotion
            dur="6s"
            begin="0s"
            repeatCount="indefinite"
            path="M 528 50 C 482 50, 472 95, 430 95 L 82 95"
            keyPoints="0;1;1"
            keyTimes="0;0.15;1"
            calcMode="linear"
          ></animateMotion
          ><animate
            attributeName="opacity"
            dur="6s"
            begin="0s"
            repeatCount="indefinite"
            values="0;1;1;0;0"
            keyTimes="0;0.03;0.13;0.16;1"
          ></animate
          ></image
        ><image
          class="deck-migration-copy"
          href="/assets/components/deckclip-media/maccy-ea7f13bd3.png"
          x="-10"
          y="-10"
          width="20"
          height="20"
          opacity="0"
          ><animateMotion
            dur="6s"
            begin="1s"
            repeatCount="indefinite"
            path="M 528 50 C 482 50, 472 95, 430 95 L 82 95"
            keyPoints="0;1;1"
            keyTimes="0;0.15;1"
            calcMode="linear"
          ></animateMotion
          ><animate
            attributeName="opacity"
            dur="6s"
            begin="1s"
            repeatCount="indefinite"
            values="0;1;1;0;0"
            keyTimes="0;0.03;0.13;0.16;1"
          ></animate
          ></image
        ><image
          class="deck-migration-copy"
          href="/assets/components/deckclip-media/pastenow-08f55639d.png"
          x="-10"
          y="-10"
          width="20"
          height="20"
          opacity="0"
          ><animateMotion
            dur="6s"
            begin="2s"
            repeatCount="indefinite"
            path="M 528 50 C 482 50, 472 95, 430 95 L 82 95"
            keyPoints="0;1;1"
            keyTimes="0;0.15;1"
            calcMode="linear"
          ></animateMotion
          ><animate
            attributeName="opacity"
            dur="6s"
            begin="2s"
            repeatCount="indefinite"
            values="0;1;1;0;0"
            keyTimes="0;0.03;0.13;0.16;1"
          ></animate
          ></image
        ><image
          class="deck-migration-copy"
          href="/assets/components/deckclip-media/flycut-fcdfa6539.png"
          x="-10"
          y="-10"
          width="20"
          height="20"
          opacity="0"
          ><animateMotion
            dur="6s"
            begin="3s"
            repeatCount="indefinite"
            path="M 528 142 C 482 142, 472 95, 430 95 L 82 95"
            keyPoints="0;1;1"
            keyTimes="0;0.15;1"
            calcMode="linear"
          ></animateMotion
          ><animate
            attributeName="opacity"
            dur="6s"
            begin="3s"
            repeatCount="indefinite"
            values="0;1;1;0;0"
            keyTimes="0;0.03;0.13;0.16;1"
          ></animate
          ></image
        ><image
          class="deck-migration-copy"
          href="/assets/components/deckclip-media/pastebar-f25b8109a.png"
          x="-10"
          y="-10"
          width="20"
          height="20"
          opacity="0"
          ><animateMotion
            dur="6s"
            begin="4s"
            repeatCount="indefinite"
            path="M 528 142 C 482 142, 472 95, 430 95 L 82 95"
            keyPoints="0;1;1"
            keyTimes="0;0.15;1"
            calcMode="linear"
          ></animateMotion
          ><animate
            attributeName="opacity"
            dur="6s"
            begin="4s"
            repeatCount="indefinite"
            values="0;1;1;0;0"
            keyTimes="0;0.03;0.13;0.16;1"
          ></animate
          ></image
        ><image
          class="deck-migration-copy"
          href="/assets/components/deckclip-media/cliperx-1bf5f4735.png"
          x="-10"
          y="-10"
          width="20"
          height="20"
          opacity="0"
          ><animateMotion
            dur="6s"
            begin="5s"
            repeatCount="indefinite"
            path="M 528 142 C 482 142, 472 95, 430 95 L 82 95"
            keyPoints="0;1;1"
            keyTimes="0;0.15;1"
            calcMode="linear"
          ></animateMotion
          ><animate
            attributeName="opacity"
            dur="6s"
            begin="5s"
            repeatCount="indefinite"
            values="0;1;1;0;0"
            keyTimes="0;0.03;0.13;0.16;1"
          ></animate
          ></image
        ></svg
      ><svg
        class="deck-migration-flow deck-migration-narrow"
        viewBox="0 0 420 192"
        role="img"
        aria-hidden="true"
        ><path class="deck-migration-line" d="M 228 50 C 182 50, 172 95, 130 95 L 82 95"
        ></path
        ><path class="deck-migration-line" d="M 228 142 C 182 142, 172 95, 130 95 L 82 95"
        ></path
        ><g class="deck-migration-deck"
          ><image
            href="/assets/components/deckclip-media/deck-c321b4e8b.png"
            x="0"
            y="59"
            width="72"
            height="72"
          ></image
          ></g
        ><text class="deck-migration-name" x="36" y="152">ZedLike</text
        ><g
          ><g class="deck-migration-source "
            ><image
              href="/assets/components/deckclip-media/paste-d5e3cfd26.png"
              x="236"
              y="24"
              width="52"
              height="52"
            ></image
            ></g
          ><text class="deck-migration-label" x="262" y="92">Paste</text
          ></g
        ><g
          ><g class="deck-migration-source deck-migration-d1"
            ><image
              href="/assets/components/deckclip-media/maccy-ea7f13bd3.png"
              x="300"
              y="24"
              width="52"
              height="52"
            ></image
            ></g
          ><text class="deck-migration-label" x="326" y="92">Maccy</text
          ></g
        ><g
          ><g class="deck-migration-source deck-migration-d2"
            ><image
              href="/assets/components/deckclip-media/pastenow-08f55639d.png"
              x="364"
              y="24"
              width="52"
              height="52"
            ></image
            ></g
          ><text class="deck-migration-label" x="390" y="92">PasteNow</text
          ></g
        ><g
          ><g class="deck-migration-source deck-migration-d3"
            ><image
              href="/assets/components/deckclip-media/flycut-fcdfa6539.png"
              x="236"
              y="116"
              width="52"
              height="52"
            ></image
            ></g
          ><text class="deck-migration-label" x="262" y="184">Flycut</text
          ></g
        ><g
          ><g class="deck-migration-source deck-migration-d4"
            ><image
              href="/assets/components/deckclip-media/pastebar-f25b8109a.png"
              x="300"
              y="116"
              width="52"
              height="52"
            ></image
            ></g
          ><text class="deck-migration-label" x="326" y="184">PasteBar</text
          ></g
        ><g
          ><g class="deck-migration-source deck-migration-d5"
            ><image
              href="/assets/components/deckclip-media/cliperx-1bf5f4735.png"
              x="364"
              y="116"
              width="52"
              height="52"
            ></image
            ></g
          ><text class="deck-migration-label" x="390" y="184">CliperX</text
          ></g
        ><image
          class="deck-migration-copy"
          href="/assets/components/deckclip-media/paste-d5e3cfd26.png"
          x="-10"
          y="-10"
          width="20"
          height="20"
          opacity="0"
          ><animateMotion
            dur="6s"
            begin="0s"
            repeatCount="indefinite"
            path="M 228 50 C 182 50, 172 95, 130 95 L 82 95"
            keyPoints="0;1;1"
            keyTimes="0;0.15;1"
            calcMode="linear"
          ></animateMotion
          ><animate
            attributeName="opacity"
            dur="6s"
            begin="0s"
            repeatCount="indefinite"
            values="0;1;1;0;0"
            keyTimes="0;0.03;0.13;0.16;1"
          ></animate
          ></image
        ><image
          class="deck-migration-copy"
          href="/assets/components/deckclip-media/maccy-ea7f13bd3.png"
          x="-10"
          y="-10"
          width="20"
          height="20"
          opacity="0"
          ><animateMotion
            dur="6s"
            begin="1s"
            repeatCount="indefinite"
            path="M 228 50 C 182 50, 172 95, 130 95 L 82 95"
            keyPoints="0;1;1"
            keyTimes="0;0.15;1"
            calcMode="linear"
          ></animateMotion
          ><animate
            attributeName="opacity"
            dur="6s"
            begin="1s"
            repeatCount="indefinite"
            values="0;1;1;0;0"
            keyTimes="0;0.03;0.13;0.16;1"
          ></animate
          ></image
        ><image
          class="deck-migration-copy"
          href="/assets/components/deckclip-media/pastenow-08f55639d.png"
          x="-10"
          y="-10"
          width="20"
          height="20"
          opacity="0"
          ><animateMotion
            dur="6s"
            begin="2s"
            repeatCount="indefinite"
            path="M 228 50 C 182 50, 172 95, 130 95 L 82 95"
            keyPoints="0;1;1"
            keyTimes="0;0.15;1"
            calcMode="linear"
          ></animateMotion
          ><animate
            attributeName="opacity"
            dur="6s"
            begin="2s"
            repeatCount="indefinite"
            values="0;1;1;0;0"
            keyTimes="0;0.03;0.13;0.16;1"
          ></animate
          ></image
        ><image
          class="deck-migration-copy"
          href="/assets/components/deckclip-media/flycut-fcdfa6539.png"
          x="-10"
          y="-10"
          width="20"
          height="20"
          opacity="0"
          ><animateMotion
            dur="6s"
            begin="3s"
            repeatCount="indefinite"
            path="M 228 142 C 182 142, 172 95, 130 95 L 82 95"
            keyPoints="0;1;1"
            keyTimes="0;0.15;1"
            calcMode="linear"
          ></animateMotion
          ><animate
            attributeName="opacity"
            dur="6s"
            begin="3s"
            repeatCount="indefinite"
            values="0;1;1;0;0"
            keyTimes="0;0.03;0.13;0.16;1"
          ></animate
          ></image
        ><image
          class="deck-migration-copy"
          href="/assets/components/deckclip-media/pastebar-f25b8109a.png"
          x="-10"
          y="-10"
          width="20"
          height="20"
          opacity="0"
          ><animateMotion
            dur="6s"
            begin="4s"
            repeatCount="indefinite"
            path="M 228 142 C 182 142, 172 95, 130 95 L 82 95"
            keyPoints="0;1;1"
            keyTimes="0;0.15;1"
            calcMode="linear"
          ></animateMotion
          ><animate
            attributeName="opacity"
            dur="6s"
            begin="4s"
            repeatCount="indefinite"
            values="0;1;1;0;0"
            keyTimes="0;0.03;0.13;0.16;1"
          ></animate
          ></image
        ><image
          class="deck-migration-copy"
          href="/assets/components/deckclip-media/cliperx-1bf5f4735.png"
          x="-10"
          y="-10"
          width="20"
          height="20"
          opacity="0"
          ><animateMotion
            dur="6s"
            begin="5s"
            repeatCount="indefinite"
            path="M 228 142 C 182 142, 172 95, 130 95 L 82 95"
            keyPoints="0;1;1"
            keyTimes="0;0.15;1"
            calcMode="linear"
          ></animateMotion
          ><animate
            attributeName="opacity"
            dur="6s"
            begin="5s"
            repeatCount="indefinite"
            values="0;1;1;0;0"
            keyTimes="0;0.03;0.13;0.16;1"
          ></animate
          ></image
        ></svg
      ></div
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
      ></span
      ></div
    ></div
  ><section class="deck-site-closing deck-grid-texture" data-spot=""
    ><div class="deck-icon-demo-toy"
      ><img
        class="deck-icon-demo-icon"
        src="/assets/components/deckclip-media/deck-icon-512-5e4259b36.webp"
        alt=""
        width="168"
        height="168"
        draggable="false"
        loading="lazy"
        decoding="async"
      ></div
    ><div class="deck-section-heading-dim"
      ><h2 class="deck-section-heading-subtitle">下载 ZedLike</h2
      ></div
    ><p class="deck-site-hero-lead"
      ><span>免费使用，</span
      ><span>支持 macOS 14 及以上（Apple 芯片与 Intel）。</span
      ></p
    ><div class="deck-site-closing-actions"
      ><button
        type="button"
        class="deck-site-button"
        title="brew install --cask yuzeguitarist/deck/deckclip"
        aria-label="通过 Homebrew 安装: brew install --cask yuzeguitarist/deck/deckclip"
        ><span aria-live="polite">通过 Homebrew 安装</span
        ></button
      ><a class="deck-site-button deck-site-primary" href="/zh-cn/download?start#install" rel="nofollow">下载<kbd class="deck-site-key">D</kbd
        ></a
      ></div
    ></section
  ></main>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/download": {
    locale: "zh",
    title: "下载 — ZedLike",
    description: "下载 ZedLike for macOS。免费，支持 macOS 14 及以上，Apple 芯片与 Intel。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><span class="deck-subpage-icon"
      ><div class="deck-icon-demo-toy"
        ><img
          class="deck-icon-demo-icon"
          src="/assets/components/deckclip-media/deck-icon-512-5e4259b36.webp"
          alt=""
          width="128"
          height="128"
          draggable="false" /></div></span
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">下载 ZedLike</h1></div></div
    ><p class="deck-subpage-facts"
      ><span
        >v1.4.7<!-- --> · <!-- -->2026年12月8日</span
      ><span>免费</span><span>macOS 14 及以上</span><span>Apple 芯片与 Intel</span></p
    ><div class="deck-subpage-actions"
      ><a class="deck-site-button deck-site-primary" href="/zh-cn/download?start#install" rel="nofollow"
        >下载<kbd class="deck-site-key">D</kbd></a
      ><button
        type="button"
        class="deck-site-button"
        title="brew install --cask yuzeguitarist/deck/deckclip"
        aria-label="通过 Homebrew 安装: brew install --cask yuzeguitarist/deck/deckclip"
        ><span aria-live="polite">通过 Homebrew 安装</span></button
      ></div
    ><p class="deck-subpage-small"
      ><a href="/assets/components/zedlike-template.html">发布说明</a
      ><a href="/zh-cn/changelog">全部版本</a></p
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section id="install" class="deck-subpage-anchor"
    ><div class="deck-section-heading-head-box"
      ><div class="deck-section-heading-head deck-section-heading-tight deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">安装指南</h2></div
      ></div
    ><p class="deck-subpage-status" data-on="false" aria-live="polite"></p
    ><ol class="deck-highlights-grid4"
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><div class="deck-install-flow-art" aria-hidden="true"
          ><span class="deck-install-flow-item"
            ><img
              src="/assets/components/deckclip-media/dmg-16d9bfa6f.png"
              alt=""
              width="64"
              height="64"
            /><span class="deck-install-flow-label">ZedLike.dmg</span></span
          ></div
        ><span class="deck-subpage-step">01</span><h3>打开安装包</h3><p>双击下载好的 ZedLike.dmg。</p></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><div class="deck-install-flow-art" aria-hidden="true"
          ><span class="deck-install-flow-flow"
            ><span class="deck-install-flow-item"
              ><img
                src="/assets/components/deckclip-media/deck-icon-512-5e4259b36.webp"
                alt=""
                width="60"
                height="60"
              /><span class="deck-install-flow-label">ZedLike</span></span
            ><span class="deck-install-flow-arrow"></span
            ><span class="deck-install-flow-item"
              ><img
                src="/assets/components/deckclip-media/applications-c2656d3ee.png"
                alt=""
                width="60"
                height="60"
              /><span class="deck-install-flow-label">应用程序</span></span
            ></span
          ></div
        ><span class="deck-subpage-step">02</span><h3>拖进应用程序</h3
        ><p>把 ZedLike 拖到「应用程序」文件夹，然后打开。</p></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><div class="deck-install-flow-art" aria-hidden="true"
          ><span class="deck-install-flow-panel"
            ><span class="deck-install-flow-head"
              ><img
                src="/assets/components/deckclip-media/settings-919b3dafe.png"
                alt=""
                width="16"
                height="16"
              /><span class="deck-install-flow-label">辅助功能</span></span
            ><span class="deck-install-flow-row"
              ><img
                src="/assets/components/deckclip-media/deck-icon-128-a9aa63f1d.webp"
                alt=""
                width="20"
                height="20" /><span class="deck-install-flow-name">ZedLike</span
              ><span class="deck-install-flow-switch deck-install-flow-on"></span></span
            ><span class="deck-install-flow-row deck-install-flow-faint"
              ><span class="deck-install-flow-dot"></span><span class="deck-install-flow-blank"></span
              ><span class="deck-install-flow-switch"></span></span></span></div
        ><span class="deck-subpage-step">03</span><h3>允许辅助功能</h3
        ><p
          >在 系统设置 › 隐私与安全性 › 辅助功能 里打开 ZedLike，粘贴要用到这项权限。系统询问时，也允许「输入监控」。</p
        ></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><div class="deck-install-flow-art" aria-hidden="true"
          ><span class="deck-install-flow-keys"><kbd>⌘</kbd><kbd>⇧</kbd><kbd>V</kbd></span></div
        ><span class="deck-subpage-step">04</span><h3>开始使用</h3
        ><p>按 ⌘⇧V 打开面板，方向键选择，回车粘贴。</p></li
      ></ol
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section
    ><ul class="deck-highlights-grid3"
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>用 Homebrew 安装</h3><p>在终端里运行：</p
        ><code class="deck-subpage-code">brew install --cask yuzeguitarist/deck/deckclip</code
        ><button type="button" class="deck-subpage-copy" aria-live="polite">复制</button></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>支持的 Mac</h3
        ><ul class="deck-subpage-list"
          ><li>macOS 14 Sonoma 或更新版本</li
          ><li>Apple 芯片或 Intel 处理器</li></ul
        ></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>自动更新</h3><p>ZedLike 每天会自动检查一次更新，也可以在设置里手动检查。</p></li
      ></ul
    ></section
  ></main
>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/eula": {
    locale: "zh",
    title: "最终用户许可协议 — ZedLike",
    description: "ZedLike 官方版本的使用条款：可免费安装在任意数量的设备上，也可用于工作。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"
        ><h1 class="deck-section-heading-title">最终用户许可协议</h1></div
      ></div
    ><p class="deck-subpage-facts"
      ><span
        >最后更新<!-- --> · <time datetime="2026-12-05">2026年12月5日</time></span
      ></p
    ><p class="deck-subpage-small"
      ><a href="/assets/components/zedlike-template.html">在 GitHub 上查看</a></p
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><div class="deck-legal-layout deck-legal-alone"
    ><article class="deck-legal-doc"
      ><div
        ><p
          >本文是英文版 <a href="/eula" rel="noopener">ZedLike 最终用户许可协议</a> 的中文译本，仅供参考。两者如有不一致，以英文版为准。</p
        ><p
          >本条款适用于 潘禹泽（下称“许可方”）通过官方渠道发布的 ZedLike 编译版本。官方渠道是：GitHub 的 Releases 页面、ZedLike，以及官方 Homebrew tap yuzeguitarist/homebrew-deck。源代码适用 <a href="/zh-cn/license">LICENSE.md</a>。</p
        ><ol
          ><li
            ><strong>免费使用。</strong> 你可以在任意数量的设备上安装和使用官方构建版本，用于任何目的，包括为公司或其他组织工作，无需付费。</li
          ><li
            ><strong>不得再分发。</strong> 你不得为他人复制官方构建版本，也不得出售、出租、捆绑官方构建版本或托管供人下载。软件包管理器和网站可以链接到官方下载地址。</li
          ><li
            ><strong>不得修改。</strong> 你不得修改官方构建版本，也不得删除或更改其中的声明。如需修改 ZedLike，请依照 LICENSE.md 从源代码构建。</li
          ><li
            ><strong>不提供担保。</strong> 在法律允许的范围内，官方构建版本按“现状”提供，不附带任何担保或条件；许可方不对因使用官方构建版本而产生的任何损害承担责任。</li
          ><li
            ><strong>条款变更。</strong> 许可方可以为之后的构建版本发布不同的条款。每个构建版本始终适用随它一同发布的条款。</li
          ></ol
        ><p>联系方式：<a href="/assets/components/zedlike-template.html">ZedLike</a></p></div
      ></article
    ></div
  ></main
>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/feedback": {
    locale: "zh",
    title: "问题反馈 — ZedLike",
    description: "通过网页表单报告 ZedLike 的问题、建议或使用反馈。支持自动附带设备信息，并通过后端代理安全创建 GitHub Issue。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">问题与反馈</h1></div></div
    ><p class="deck-section-heading-hero-lead"
      >你可以在这里报告问题、提交建议，或告诉我们哪里还不够顺手。如果从 ZedLike 打开，本页会自动附带设备信息。</p
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><form class="deck-feedback-layout" novalidate=""
    ><div class="deck-feedback-main"
      ><div class="deck-feedback-pair"
        ><label class="deck-feedback-field"
          ><span class="deck-feedback-label">您的姓名<em>选填</em></span
          ><input
            class="deck-feedback-input"
            data-error="false"
            placeholder="选填"
            autocomplete="name"
            value=""
          /><span class="deck-feedback-helper">最多 20 个字符。</span></label
        ><label class="deck-feedback-field"
          ><span class="deck-feedback-label">您的电子邮箱<em>必填</em></span
          ><input
            class="deck-feedback-input"
            data-error="false"
            type="email"
            placeholder="用于后续联系（必填）"
            autocomplete="email"
            value=""
          /><span class="deck-feedback-helper">会自动去除空格，最多 50 个字符。</span></label
        ></div
      ><div class="deck-feedback-privacy"
        ><label class="deck-feedback-check"
          ><input type="checkbox" /><span
            >不公开我的电子邮箱<small>电子邮箱仍然必填，但只会保存在我们的后端联系记录中。</small></span
          ></label
        ><p>如果您选择提交，您的电子邮箱可能会被公开到 GitHub Issue。</p></div
      ><label class="deck-feedback-field"
        ><span class="deck-feedback-label"
          >反馈内容<em>必填</em><span class="deck-feedback-aside">支持 Markdown</span></span
        ><textarea
          class="deck-feedback-input deck-feedback-text"
          data-error="false"
          placeholder="支持 Markdown。请尽量描述问题现象、你的预期，以及任何有助于复现的信息。"
          rows="9"
        ></textarea
        ><span class="deck-feedback-under"
          ><span class="deck-feedback-helper">最多 5000 个字符，Markdown 标记也计入长度。</span
          ><span class="deck-feedback-count"
            >0<!-- --> / <!-- -->5000</span
          ></span
        ></label
      ><section class="deck-feedback-device" aria-labelledby="device"
        ><div class="deck-feedback-device-head"
          ><h2 id="device">设备信息</h2
          ><button type="button" class="deck-feedback-toggle" aria-expanded="true">收起设备信息</button></div
        ><p class="deck-feedback-status" data-ok="false"
          >如果你是直接从网页打开，也可以手动填写下面的设备信息，方便我们更快复现问题。</p
        ><div class="deck-feedback-grid"
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">系统版本<em>必填</em></span
            ><input
              class="deck-feedback-input"
              data-error="false"
              placeholder="例如 26.3 (25D125)"
              value="" /></label
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">机器型号<em>必填</em></span
            ><input
              class="deck-feedback-input"
              data-error="false"
              placeholder="例如 Mac16,10"
              value="" /></label
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">App 版本<em>必填</em></span
            ><input
              class="deck-feedback-input"
              data-error="false"
              placeholder="例如 1.3.4(1)"
              value="" /></label
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">机器名称</span
            ><input
              class="deck-feedback-input"
              data-error="false"
              placeholder="设备内部名称"
              value="" /></label
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">架构</span
            ><input class="deck-feedback-input" readonly="" value="macOS" /></label
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">日期时间</span
            ><input
              class="deck-feedback-input"
              data-error="false"
              placeholder="例如 2026-03-11 13:13:12 +0800"
              value="" /></label
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">App 语言</span
            ><input
              class="deck-feedback-input"
              data-error="false"
              placeholder="例如 zh-Hans_US"
              value="" /></label
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">时区</span
            ><input
              class="deck-feedback-input"
              data-error="false"
              placeholder="例如 Asia/Shanghai"
              value="" /></label></div></section></div
    ><aside class="deck-feedback-side"
      ><h2>公开提交条款</h2
      ><ol
        ><li
          >提交即代表你授权我们将填写内容及附带元数据公开发布到 GitHub 公共 Issue；如果你选择不公开电子邮箱，该邮箱只会单独保存用于后续联系，不会公开展示。</li
        ><li>你必须遵守所在地法律法规，不得填写违法、赌博、色情、暴力、辱骂或其他不当内容。</li
        ><li>你需对自己提交的内容承担全部责任；项目方及开发者本人不对由此产生的任何后果承担责任。</li></ol
      ><label class="deck-feedback-check" data-error="false"
        ><input type="checkbox" /><span>我已阅读并同意以上公开披露与责任条款。</span></label
      ><div class="deck-feedback-turnstile"></div
      ><button type="submit" class="deck-site-button deck-site-primary deck-feedback-submit">提交</button
      ><p class="deck-feedback-helper">请先完成必填项和人机验证，随后即可提交。</p></aside
    ></form
  ></main
>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/license": {
    locale: "zh",
    title: "许可协议 — ZedLike",
    description: "查阅 ZedLike 的 PolyForm Strict 1.0.0 源码许可及附加条款，以及官方版本的最终用户许可协议。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">许可协议</h1></div></div
    ><p class="deck-subpage-facts"
      ><span
        >最后更新<!-- --> · <time datetime="2026-12-05">2026年12月5日</time></span
      ></p
    ><p class="deck-subpage-small"
      ><a href="/assets/components/zedlike-template.html">在 GitHub 上查看</a></p
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><div class="deck-legal-layout "
    ><nav class="deck-legal-side" aria-label="本页目录"
      ><span class="deck-legal-toc"
        ><a href="#简要说明-不属于许可证" data-spy="简要说明-不属于许可证">简要说明（不属于许可证）</a
        ><a href="#in-plain-words-not-part-of-the-license" data-spy="in-plain-words-not-part-of-the-license"
          >In plain words (not part of the license)</a
        ><a href="#additional-terms" data-spy="additional-terms">Additional Terms</a
        ><a href="#polyform-strict-license-1-0-0" data-spy="polyform-strict-license-1-0-0"
          >PolyForm Strict License 1.0.0</a
        ></span
      ></nav
    ><article class="deck-legal-doc"
      ><p class="deck-legal-note">本协议只有英文版本，以下为原文。</p
      ><div class="deck-legal-lead"
        ><p
          >Copyright © 2024–2026 Yuze Pan. Contact: <a href="/assets/components/zedlike-template.html">ZedLike</a></p
        ><p
          >ZedLike is <strong>source-available</strong>. The software in this repository is<!-- --> <!-- -->licensed under the PolyForm Strict License 1.0.0, reproduced in full below, together<!-- --> <!-- -->with the Additional Terms in this file. The Additional Terms are part of the license.<!-- --> <!-- -->Where they conflict with the PolyForm Strict License, the Additional Terms control.</p
        ><p
          >Compiled versions of ZedLike published by the licensor are covered by<!-- --> <a href="/zh-cn/eula">EULA.md</a>, not by this file.</p
        ></div
      ><section id="简要说明-不属于许可证" class="deck-legal-section"
        ><h2><a href="#简要说明-不属于许可证">简要说明（不属于许可证）</a></h2
        ><ul
          ><li
            >你可以出于非商业目的阅读、构建和运行 ZedLike，也可以为这些用途修改源码，在自己控制的设备上运行。</li
          ><li
            >源码许可证禁止商业使用，以及再分发源码或自行构建的版本。你可以依照<a href="/zh-cn/cla"
              >贡献者许可协议</a
            >向官方仓库提交修改。</li
          ><li
            >仓库材料不得用于 AI 或机器学习模型的训练、微调、评估、基准测试、蒸馏，也不得用于建立服务于这些目的的数据集。允许的 AI 用法见 <a href="/assets/components/zedlike-template.html" rel="noopener"
              >AI 使用政策</a
            >。</li
          ><li>本许可证不授予使用 ZedLike 名称或标志的权利。第三方组件各自适用其许可证。</li
          ><li
            >官方发布的 ZedLike 可免费安装在任意数量的设备上，也可用于工作。<a href="/zh-cn/eula"
              >最终用户许可协议</a
            >禁止修改或再分发官方版本，允许分享官方下载链接。</li
          ></ul
        ></section
      ><section id="in-plain-words-not-part-of-the-license" class="deck-legal-section"
        ><h2
          ><a href="#in-plain-words-not-part-of-the-license">In plain words (not part of the license)</a></h2
        ><ul
          ><li>You may read the code, and build and run ZedLike for noncommercial purposes.</li
          ><li
            >You may change it for your own use. You may not share a changed version in any<!-- --> <!-- -->form, through any channel.</li
          ><li>You may not distribute ZedLike yourself, changed or unchanged, as source or as an app.</li
          ><li>You may not use it commercially.</li
          ><li>You may not use it to train, fine-tune or evaluate AI models.</li
          ><li>The names and logos are not licensed.</li
          ><li>Anyone may use the official app for free, including at work.</li></ul
        ></section
      ><section id="additional-terms" class="deck-legal-section"
        ><h2><a href="#additional-terms">Additional Terms</a></h2
        ><p
          ><strong>1. Personal changes.</strong> In addition to the rights granted by the PolyForm Strict<!-- --> <!-- -->License, you may make changes to the software solely to build and run it on devices<!-- --> <!-- -->you control, for a permitted purpose. You may not distribute, publish, upload, share<!-- --> <!-- -->or otherwise make available any changed version of the software, or any compiled<!-- --> <!-- -->build of the software, changed or unchanged, by any means. Using the fork feature of<!-- --> <!-- -->a code hosting service does not give you any right to distribute builds or changed<!-- --> <!-- -->versions to anyone.</p
        ><p
          ><strong>2. Contributions.</strong> You may send changes to the licensor's official repository as<!-- --> <!-- -->contributions under the <a href="/zh-cn/cla">Contributor License Agreement</a>. That is the only way<!-- --> <!-- -->you may share a changed version.</p
        ><p
          ><strong>3. No commercial use.</strong> For clarity, the following are not permitted purposes:<!-- --> <!-- -->selling or licensing the software or any part of it; including any part of it in a<!-- --> <!-- -->product or service; using it to provide paid services; and any use with an<!-- --> <!-- -->anticipated commercial application.</p
        ><p
          ><strong>4. No machine learning.</strong> You may not use the software or any part of it, including<!-- --> <!-- -->its source code, comments, documentation and assets, to train, fine-tune, evaluate,<!-- --> <!-- -->benchmark or distill any machine learning or artificial intelligence model, or to<!-- --> <!-- -->build a dataset for any of these purposes. This applies to every purpose, including<!-- --> <!-- -->permitted purposes. <a href="/assets/components/zedlike-template.html" rel="noopener">AI_USAGE.md</a> explains this term with examples and<!-- --> <!-- -->lists the AI uses the licensor allows.</p
        ><p
          ><strong>5. Names and logos.</strong> These terms grant no rights in the names "ZedLike" and<!-- --> <!-- -->"ZedLike", or in any of the licensor's logos, icons or other marks.</p
        ><p
          ><strong>6. Future versions.</strong> The licensor may make any version of the software available<!-- --> <!-- -->under different terms at any time. Licenses already granted for a version under these<!-- --> <!-- -->terms continue to apply to that version.</p
        ><p
          ><strong>7. Third-party components.</strong> Components listed in<!-- --> <a href="/assets/components/zedlike-template.html" rel="noopener"
            >THIRD<em>PARTY</em>NOTICES.md</a
          > are licensed under their own terms,<!-- --> <!-- -->which these terms do not change.</p
        ></section
      ><section id="polyform-strict-license-1-0-0" class="deck-legal-section"
        ><h2><a href="#polyform-strict-license-1-0-0">PolyForm Strict License 1.0.0</a></h2
        ><h3>Acceptance</h3
        ><p
          >In order to get any license under these terms, you must agree to them as both strict obligations and conditions to all your licenses.</p
        ><h3>Copyright License</h3
        ><p
          >The licensor grants you a copyright license for the software to do everything you might do with the software that would otherwise infringe the licensor's copyright in it for any permitted purpose, other than distributing the software or making changes or new works based on the software.</p
        ><h3>Patent License</h3
        ><p
          >The licensor grants you a patent license for the software that covers patent claims the licensor can license, or becomes able to license, that you would infringe by using the software.</p
        ><h3>Noncommercial Purposes</h3><p>Any noncommercial purpose is a permitted purpose.</p
        ><h3>Personal Uses</h3
        ><p
          >Personal use for research, experiment, and testing for the benefit of public knowledge, personal study, private entertainment, hobby projects, amateur pursuits, or religious observance, without any anticipated commercial application, is use for a permitted purpose.</p
        ><h3>Noncommercial Organizations</h3
        ><p
          >Use by any charitable organization, educational institution, public research organization, public safety or health organization, environmental protection organization, or government institution is use for a permitted purpose regardless of the source of funding or obligations resulting from the funding.</p
        ><h3>Fair Use</h3
        ><p>You may have "fair use" rights for the software under the law. These terms do not limit them.</p
        ><h3>No Other Rights</h3
        ><p
          >These terms do not allow you to sublicense or transfer any of your licenses to anyone else, or prevent the licensor from granting licenses to anyone else.  These terms do not imply any other licenses.</p
        ><h3>Patent Defense</h3
        ><p
          >If you make any written claim that the software infringes or contributes to infringement of any patent, your patent license for the software granted under these terms ends immediately. If your company makes such a claim, your patent license ends immediately for work on behalf of your company.</p
        ><h3>Violations</h3
        ><p
          >The first time you are notified in writing that you have violated any of these terms, or done anything with the software not covered by your licenses, your licenses can nonetheless continue if you come into full compliance with these terms, and take practical steps to correct past violations, within 32 days of receiving notice.  Otherwise, all your licenses end immediately.</p
        ><h3>No Liability</h3
        ><p
          ><strong
            ><em
              >As far as the law allows, the software comes as is, without any warranty or condition, and the licensor will not be liable to you for any damages arising out of these terms or the use or nature of the software, under any kind of legal claim.</em
            ></strong
          ></p
        ><h3>Definitions</h3
        ><p
          >The <strong>licensor</strong> is the individual or entity offering these terms, and the <strong>software</strong> is the software the licensor makes available under these terms.</p
        ><p><strong>You</strong> refers to the individual or entity agreeing to these terms.</p
        ><p
          ><strong>Your company</strong> is any legal entity, sole proprietorship, or other kind of organization that you work for, plus all organizations that have control over, are under the control of, or are under common control with that organization.  <strong>Control</strong> means ownership of substantially all the assets of an entity, or the power to direct its management and policies by vote, contract, or otherwise.  Control can be direct or indirect.</p
        ><p
          ><strong>Your licenses</strong> are all the licenses granted to you for the software under these terms.</p
        ><p
          ><strong>Use</strong> means anything you do with the software requiring one of your licenses.</p
        ></section
      ></article
    ></div
  ></main
>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/newsroom": {
    locale: "zh",
    title: "新闻中心 — ZedLike",
    description: "ZedLike 的公告、指南与工程笔记。ZedLike 是一款 Mac 剪贴板管理器。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">新闻中心</h1></div></div
    ><p class="deck-section-heading-hero-lead">ZedLike 的公告、指南与工程笔记。</p></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section class="deck-newsroom-latest" aria-label="最新"
    ><a class="deck-newsroom-story deck-newsroom-big " href="/assets/components/zedlike-template.html"
      ><span class="deck-newsroom-cover deck-grid-texture"
        ><canvas
          class="deck-section-heading-canvas deck-section-heading-tint"
          aria-hidden="true"
        ></canvas></span
      ><span class="deck-newsroom-text"
        ><span class="deck-newsroom-meta"
          ><span>指南</span><time datetime="2026-12-09">2026年12月9日</time></span
        ><span class="deck-newsroom-story-title">Mac 上的剪贴板历史：Win+V 的 macOS 对应方案</span
        ><span class="deck-newsroom-story-summary"
          >介绍 macOS 26 与 macOS 27 聚焦剪贴板历史的使用方法、与 Windows 11 Win+V 的差异、常见拷贝与粘贴快捷键对照，以及如何使用 ZedLike 在 Mac 上建立单快捷键剪贴板体验。</span
        ></span
      ></a
    ><a class="deck-newsroom-story  deck-newsroom-left1" href="/assets/components/zedlike-template.html"
      ><span class="deck-newsroom-meta"
        ><span>指南</span><time datetime="2026-12-08">2026年12月8日</time></span
      ><span class="deck-newsroom-story-title">Mac 剪贴板快捷键：无格式粘贴、截屏与访达文件移动</span
      ><span class="deck-newsroom-story-summary"
        >整理 macOS 内置的剪贴板快捷键：在各类 App 中无格式粘贴、将截屏直接存入剪贴板、在访达中移动文件，以及查看与清空当前剪贴板。</span
      ></a
    ><a
      class="deck-newsroom-story  deck-newsroom-left2"
      href="/assets/components/zedlike-template.html"
      ><span class="deck-newsroom-meta"
        ><span>指南</span><time datetime="2026-12-07">2026年12月7日</time></span
      ><span class="deck-newsroom-story-title">macOS 聚焦剪贴板历史：常见问题、清除方法与限制</span
      ><span class="deck-newsroom-story-summary"
        >介绍 macOS 26 与 macOS 27 中聚焦剪贴板历史的工作方式、部分 App 内容未被记录的常见原因、清除与关闭步骤，以及系统自带功能的固有设计限制。</span
      ></a
    ><a class="deck-newsroom-story  deck-newsroom-right1" href="/assets/components/zedlike-template.html"
      ><span class="deck-newsroom-meta"
        ><span>工程</span><time datetime="2026-12-05">2026年12月5日</time></span
      ><span class="deck-newsroom-story-title">事件驱动剪贴板监控：告别高频轮询</span
      ><span class="deck-newsroom-story-summary"
        >ZedLike 如何逆向接入 macOS 系统级 pboard XPC 失效推送机制，在保持公共 NSPasteboard 读取、OOM 防护与 7 款 IDE 源码溯源的同时，将后台基础唤醒次数降低 60 倍。</span
      ></a
    ><a class="deck-newsroom-story  deck-newsroom-right2" href="/assets/components/zedlike-template.html"
      ><span class="deck-newsroom-meta"
        ><span>隐私与安全</span><time datetime="2026-12-04">2026年12月4日</time></span
      ><span class="deck-newsroom-story-title">以架构捍卫隐私：ZedLike 如何保护你复制的一切</span
      ><span class="deck-newsroom-story-summary"
        >你的剪贴板经过密码、聊天记录与工作文档。ZedLike 通过四阶段前置过滤、AES-256-GCM 全链加密、钥匙串托管 Touch ID 与公开可审阅的源码，将所有历史稳妥留在你的 Mac 上。</span
      ></a
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section class="deck-newsroom-all"
    ><h2 class="deck-newsroom-all-title">全部文章</h2
    ><div class="deck-newsroom-list-head"
      ><div class="deck-newsroom-tabs" role="group"
        ><button type="button" class="deck-newsroom-tab" aria-pressed="true">全部</button
        ><button type="button" class="deck-newsroom-tab" aria-pressed="false">指南</button
        ><button type="button" class="deck-newsroom-tab" aria-pressed="false">工程</button
        ><button type="button" class="deck-newsroom-tab" aria-pressed="false">隐私与安全</button></div
      ><span class="deck-newsroom-count">9 篇文章</span></div
    ><div class="deck-newsroom-table"
      ><div class="deck-newsroom-columns" aria-hidden="true"
        ><span>标题</span><span>摘要</span><span>分类</span><span>日期</span></div
      ><ul
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title">Mac 上的剪贴板历史：Win+V 的 macOS 对应方案</span
            ><span class="deck-newsroom-row-summary"
              >介绍 macOS 26 与 macOS 27 聚焦剪贴板历史的使用方法、与 Windows 11 Win+V 的差异、常见拷贝与粘贴快捷键对照，以及如何使用 ZedLike 在 Mac 上建立单快捷键剪贴板体验。</span
            ><span class="deck-newsroom-row-category">指南</span
            ><time class="deck-newsroom-row-date" datetime="2026-12-09">2026年12月9日</time></a
          ></li
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title">Mac 剪贴板快捷键：无格式粘贴、截屏与访达文件移动</span
            ><span class="deck-newsroom-row-summary"
              >整理 macOS 内置的剪贴板快捷键：在各类 App 中无格式粘贴、将截屏直接存入剪贴板、在访达中移动文件，以及查看与清空当前剪贴板。</span
            ><span class="deck-newsroom-row-category">指南</span
            ><time class="deck-newsroom-row-date" datetime="2026-12-08">2026年12月8日</time></a
          ></li
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title">macOS 聚焦剪贴板历史：常见问题、清除方法与限制</span
            ><span class="deck-newsroom-row-summary"
              >介绍 macOS 26 与 macOS 27 中聚焦剪贴板历史的工作方式、部分 App 内容未被记录的常见原因、清除与关闭步骤，以及系统自带功能的固有设计限制。</span
            ><span class="deck-newsroom-row-category">指南</span
            ><time class="deck-newsroom-row-date" datetime="2026-12-07">2026年12月7日</time></a
          ></li
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title">事件驱动剪贴板监控：告别高频轮询</span
            ><span class="deck-newsroom-row-summary"
              >ZedLike 如何逆向接入 macOS 系统级 pboard XPC 失效推送机制，在保持公共 NSPasteboard 读取、OOM 防护与 7 款 IDE 源码溯源的同时，将后台基础唤醒次数降低 60 倍。</span
            ><span class="deck-newsroom-row-category">工程</span
            ><time class="deck-newsroom-row-date" datetime="2026-12-05">2026年12月5日</time></a
          ></li
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title">以架构捍卫隐私：ZedLike 如何保护你复制的一切</span
            ><span class="deck-newsroom-row-summary"
              >你的剪贴板经过密码、聊天记录与工作文档。ZedLike 通过四阶段前置过滤、AES-256-GCM 全链加密、钥匙串托管 Touch ID 与公开可审阅的源码，将所有历史稳妥留在你的 Mac 上。</span
            ><span class="deck-newsroom-row-category">隐私与安全</span
            ><time class="deck-newsroom-row-date" datetime="2026-12-04">2026年12月4日</time></a
          ></li
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title">本地优先的多层搜索架构</span
            ><span class="deck-newsroom-row-summary"
              >ZedLike 如何将 SQLite FTS5 三元组索引、SIMD 加速模糊匹配、双语 NLEmbedding、sqlite-vec 与 Unicode 私有区规则标记结合在一起，并在 AES-GCM 加密模式下优雅降级。</span
            ><span class="deck-newsroom-row-category">工程</span
            ><time class="deck-newsroom-row-date" datetime="2026-12-03">2026年12月3日</time></a
          ></li
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title">AI Agent 与脚本插件：受控的自我扩展系统</span
            ><span class="deck-newsroom-row-summary"
              >ZedLike 如何将 AI Agent 原生嵌入剪贴板工作流——多模型路由、22 个分级工具、jsc 子进程隔离、JavaScriptCore 沙箱与 Smart Rule 后台自动化。</span
            ><span class="deck-newsroom-row-category">工程</span
            ><time class="deck-newsroom-row-date" datetime="2026-12-02">2026年12月2日</time></a
          ></li
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title">如何在 Mac 上查看和搜索剪贴板历史</span
            ><span class="deck-newsroom-row-summary"
              >macOS 自带的聚焦剪贴板最长只留 7 天且功能有限。了解如何免费安装原生高效、注重隐私的 ZedLike，在 Mac 上拥有可搜索的完整剪贴板历史。</span
            ><span class="deck-newsroom-row-category">指南</span
            ><time class="deck-newsroom-row-date" datetime="2026-12-01">2026年12月1日</time></a
          ></li
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title">如何在 Mac 上复制和粘贴多条内容</span
            ><span class="deck-newsroom-row-summary"
              >填一张多字段表单不必来回切十次窗口。了解如何使用 ZedLike 免费的队列模式在 Mac 上连续复制多条内容并按顺序逐一粘贴。</span
            ><span class="deck-newsroom-row-category">指南</span
            ><time class="deck-newsroom-row-date" datetime="2026-11-28">2026年11月28日</time></a
          ></li
        ></ul
      ></div
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section class="deck-feature-row-row"
    ><h2>媒体联系</h2
    ><div class="deck-feature-row-body"
      ><p
        >媒体与合作请写信至<!-- --> <a href="/assets/components/zedlike-template.html">ZedLike</a></p
      ></div
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section class="deck-site-closing deck-grid-texture" data-spot=""
    ><div class="deck-icon-demo-toy"
      ><img
        class="deck-icon-demo-icon"
        src="/assets/components/deckclip-media/deck-icon-512-5e4259b36.webp"
        alt=""
        width="168"
        height="168"
        draggable="false"
        loading="lazy"
        decoding="async" /></div
    ><div class="deck-section-heading-dim"><h2 class="deck-section-heading-subtitle">下载 ZedLike</h2></div
    ><p class="deck-site-hero-lead"
      ><span>免费使用，</span><span>支持 macOS 14 及以上（Apple 芯片与 Intel）。</span></p
    ><div class="deck-site-closing-actions"
      ><button
        type="button"
        class="deck-site-button"
        title="brew install --cask yuzeguitarist/deck/deckclip"
        aria-label="通过 Homebrew 安装: brew install --cask yuzeguitarist/deck/deckclip"
        ><span aria-live="polite">通过 Homebrew 安装</span></button
      ><a class="deck-site-button deck-site-primary" href="/zh-cn/download?start#install" rel="nofollow"
        >下载<kbd class="deck-site-key">D</kbd></a
      ></div
    ></section
  ></main
>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/plugins": {
    locale: "zh",
    title: "脚本插件 — ZedLike",
    description: "ZedLike 的脚本插件：处理剪贴板文本的小脚本。ZedLike 是一款 Mac 剪贴板管理器。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><canvas class="deck-section-heading-canvas deck-section-heading-full" aria-hidden="true"></canvas
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">脚本插件</h1></div></div
    ><p class="deck-section-heading-hero-lead">给 ZedLike 用的小脚本，处理你复制的文本。</p
    ><div class="deck-plugins-hero-actions"
      ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
        >发布插件<span
          class="deck-plugins-symbol deck-plugins-sym-forward deck-plugins-chevron"
          aria-hidden="true"
        ></span></a></div></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section aria-label="脚本插件"
    ><div class="deck-plugins-catalog"
      ><label class="deck-plugins-search-box"
        ><span
          class="deck-plugins-symbol deck-plugins-sym-search deck-plugins-search-icon"
          aria-hidden="true"
        ></span
        ><input
          type="search"
          class="deck-plugins-search"
          placeholder="搜索 21 个插件…"
          aria-label="搜索 21 个插件…"
          value="" /></label
      ><ul class="deck-plugins-grid deck-rise" data-reveal=""
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">十六进制颜色转 RGB</span
              ><span class="deck-plugins-downloads" aria-label="下载：4"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >4</span
              ></span
            ><span class="deck-plugins-card-description"
              >把 #FF8800、#FF880080 这类十六进制颜色转为 rgb() 或 rgba()，其余文字不变</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">合并连续空格</span
              ><span class="deck-plugins-downloads" aria-label="下载：2"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >2</span
              ></span
            ><span class="deck-plugins-card-description">将连续的空格和制表符合并成一个空格，换行不变</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">表格转 Markdown</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >把从电子表格复制的表格或 CSV 转为 Markdown 表格，首行作为表头</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">单词首字母大写</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description">将每个单词的首字母改为大写，其余字母不变</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">反转行顺序</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description">颠倒各行的先后顺序</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">各行按字母排序</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description">将各行按 A 到 Z 排序，不区分大小写和变音符号</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">合并为一行</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >将所有行合并为一行，以空格隔开并跳过空行，中文之间不加空格</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">换行转 \\n</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description">把每个换行符替换成字面量 \\n，输出为单行文本</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">去除 HTML 标签</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >删除 HTML 标签和注释，只保留文字，&lt;br&gt; 和段落等块级元素处换行</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">去除不可见字符</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >删除零宽字符、软连字符和文字方向标记，并将不换行空格换成普通空格</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">去除链接跟踪参数</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >删除文本中链接的 utm_ 参数和 fbclid、gclid 等点击 ID，其他参数保留</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">去除末尾换行</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description">删除文本末尾的换行符，中间的换行保留</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">去除行首尾空格</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description">删除每行开头和结尾的空格与制表符</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">全角转半角</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >将全角的字母、数字、符号和空格转为半角，中文标点（如 ，！？）保持不变</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">弯引号转直引号</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description">将 “ ” ‘ ’ 等弯引号换成直引号 " 和 '</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">行转 JSON 数组</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >每个非空行去掉首尾空白，作为字符串放进 JSON 数组</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">中英文之间加空格</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >在中文与英文字母、数字之间加一个空格，标点旁不加</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">转为 camelCase</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >逐行转为 camelCase，在空格、连字符、下划线和大小写变化处分词</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">转为 kebab-case</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >逐行转为 kebab-case，在空格、连字符、下划线和大小写变化处分词</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">转为 snake_case</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >逐行转为 snake_case，在空格、连字符、下划线和大小写变化处分词</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">转为引用格式</span
              ><span class="deck-plugins-downloads" aria-label="下载：1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description">在每行开头加上 &gt;，用于 Markdown 或邮件引用</span
            ><span class="deck-plugins-card-author"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-person deck-plugins-small"
                aria-hidden="true"
              ></span
              ><span class="deck-plugins-ellipsis">ZedLike</span></span
            ></a
          ></li
        ></ul
      ></div
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section class="deck-site-closing deck-grid-texture" data-spot=""
    ><div class="deck-icon-demo-toy"
      ><img
        class="deck-icon-demo-icon"
        src="/assets/components/deckclip-media/deck-icon-512-5e4259b36.webp"
        alt=""
        width="168"
        height="168"
        draggable="false"
        loading="lazy"
        decoding="async" /></div
    ><div class="deck-section-heading-dim"><h2 class="deck-section-heading-subtitle">下载 ZedLike</h2></div
    ><p class="deck-site-hero-lead"
      ><span>免费使用，</span><span>支持 macOS 14 及以上（Apple 芯片与 Intel）。</span></p
    ><div class="deck-site-closing-actions"
      ><button
        type="button"
        class="deck-site-button"
        title="brew install --cask yuzeguitarist/deck/deckclip"
        aria-label="通过 Homebrew 安装: brew install --cask yuzeguitarist/deck/deckclip"
        ><span aria-live="polite">通过 Homebrew 安装</span></button
      ><a class="deck-site-button deck-site-primary" href="/zh-cn/download?start#install" rel="nofollow"
        >下载<kbd class="deck-site-key">D</kbd></a
      ></div
    ></section
  ></main
>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/press": {
    locale: "zh",
    title: "媒体资料 — ZedLike",
    description: "ZedLike 的图标、标志、截图与产品信息，供媒体报道使用。ZedLike 是一款 Mac 剪贴板管理器。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">媒体资料</h1></div></div
    ><p class="deck-section-heading-hero-lead">报道 ZedLike 所需的图标、标志、截图与产品信息。</p
    ><div class="deck-subpage-actions"
      ><a
        class="deck-site-button deck-site-primary"
        href="/assets/components/zedlike-template.html"
        >下载全部（13 MB）</a
      ></div
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section class="deck-feature-row-row"
    ><h2>关于 ZedLike</h2
    ><div class="deck-feature-row-body"
      ><p>ZedLike 是一款注重隐私的原生 macOS 剪贴板管理器。</p
      ><p
        >ZedLike 保存复制过的文字、图片、链接、代码和文件，支持即时搜索，全程可用键盘操作。历史记录默认只保存在本机。ZedLike 由潘禹泽开发，所有人免费，包括工作使用。</p
      ></div
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section
    ><div class="deck-section-heading-head-box"
      ><div class="deck-section-heading-head deck-section-heading-tight deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">产品信息</h2></div
      ></div
    ><dl class="deck-feature-row-faq"
      ><div><dt>开发者</dt><dd>潘禹泽（Yuze Pan）</dd></div
      ><div><dt>首次发布</dt><dd>2025年12月6日</dd></div
      ><div><dt>最新版本</dt><dd>v1.4.7</dd></div
      ><div><dt>系统要求</dt><dd>macOS 14.0 或更高版本，Apple 芯片或 Intel</dd></div
      ><div><dt>价格</dt><dd>免费</dd></div
      ><div
        ><dt>源代码</dt
        ><dd class="deck-feature-row-story"
          ><a href="/assets/components/zedlike-template.html">GitHub</a></dd
        ></div
      ><div
        ><dt>媒体联系</dt
        ><dd class="deck-feature-row-story"
          ><a href="/assets/components/zedlike-template.html">ZedLike</a></dd
        ></div
      ></dl
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section
    ><div class="deck-section-heading-head-box"
      ><div class="deck-section-heading-head deck-section-heading-tight deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">图标与标志</h2></div
      ></div
    ><div class="deck-press-kit-grid"
      ><figure class="deck-press-kit-cell"
        ><a
          class="deck-press-kit-mark deck-press-kit-on-dark"
          href="/assets/components/zedlike-template.html"
          ><img
            src="/assets/components/deckclip-media/deck-icon-light-934cad39b.png"
            alt="默认图标"
            width="1024"
            height="1024"
            loading="lazy"
            decoding="async" /></a
        ><figcaption
          ><span>默认图标</span
          ><span class="deck-press-kit-files"
            ><a href="/assets/components/zedlike-template.html">PNG</a></span
          ></figcaption
        ></figure
      ><figure class="deck-press-kit-cell"
        ><a
          class="deck-press-kit-mark deck-press-kit-on-light"
          href="/assets/components/zedlike-template.html"
          ><img
            src="/assets/components/deckclip-media/deck-icon-dark-53fdbd00e.png"
            alt="暗色图标"
            width="1024"
            height="1024"
            loading="lazy"
            decoding="async" /></a
        ><figcaption
          ><span>暗色图标</span
          ><span class="deck-press-kit-files"
            ><a href="/assets/components/zedlike-template.html">PNG</a></span
          ></figcaption
        ></figure
      ><figure class="deck-press-kit-cell"
        ><a
          class="deck-press-kit-mark deck-press-kit-on-light"
          href="/assets/components/zedlike-template.html"
          ><span class="deck-press-kit-lockup"><img src="/assets/components/deckclip-media/deck-icon-dark-53fdbd00e.png" alt="" width="72" height="72" loading="lazy" decoding="async" /><span>ZedLike</span></span></a
        ><figcaption
          ><span>标志，用于明色底</span
          ><span class="deck-press-kit-files"
            ><a href="/assets/components/zedlike-template.html">PNG</a
            ><a href="/assets/components/zedlike-template.html"
              >仅名称，SVG</a
            ></span
          ></figcaption
        ></figure
      ><figure class="deck-press-kit-cell"
        ><a
          class="deck-press-kit-mark deck-press-kit-on-dark"
          href="/assets/components/zedlike-template.html"
          ><span class="deck-press-kit-lockup"><img src="/assets/components/deckclip-media/deck-icon-light-934cad39b.png" alt="" width="72" height="72" loading="lazy" decoding="async" /><span>ZedLike</span></span></a
        ><figcaption
          ><span>标志，用于暗色底</span
          ><span class="deck-press-kit-files"
            ><a href="/assets/components/zedlike-template.html">PNG</a
            ><a href="/assets/components/zedlike-template.html"
              >仅名称，SVG</a
            ></span
          ></figcaption
        ></figure
      ></div
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section
    ><div class="deck-section-heading-head-box"
      ><div class="deck-section-heading-head deck-section-heading-tight deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">截图</h2></div
      ></div
    ><div class="deck-press-kit-grid"
      ><figure class="deck-press-kit-cell deck-press-kit-wide"
        ><a href="/assets/components/zedlike-template.html"
          ><span class="deck-press-kit-cover"><span class="deck-press-kit-lockup"><img src="/assets/components/deckclip-media/deck-icon-128-a9aa63f1d.webp" alt="" width="72" height="72" loading="lazy" decoding="async" /><span>ZedLike</span></span><span>原生、私密的 macOS 剪贴板管理器。</span></span></a
        ><figcaption
          ><span>ZedLike 的名称和标语</span
          ><span class="deck-press-kit-files"
            ><a href="/assets/components/zedlike-template.html">JPEG</a></span
          ></figcaption
        ></figure
      ><figure class="deck-press-kit-cell "
        ><a href="/assets/components/zedlike-template.html"
          ><img
            src="/assets/components/deckclip-media/deck-panel-dark-db8223cf2.webp"
            width="1600"
            height="720"
            alt="剪贴板历史，暗色外观"
            loading="lazy"
            decoding="async" /></a
        ><figcaption
          ><span>剪贴板历史，暗色外观</span
          ><span class="deck-press-kit-files"
            ><a href="/assets/components/zedlike-template.html">JPEG</a></span
          ></figcaption
        ></figure
      ><figure class="deck-press-kit-cell "
        ><a href="/assets/components/zedlike-template.html"
          ><img
            src="/assets/components/deckclip-media/deck-panel-light-ae2962384.webp"
            width="1600"
            height="720"
            alt="剪贴板历史，默认外观"
            loading="lazy"
            decoding="async" /></a
        ><figcaption
          ><span>剪贴板历史，默认外观</span
          ><span class="deck-press-kit-files"
            ><a href="/assets/components/zedlike-template.html">JPEG</a></span
          ></figcaption
        ></figure
      ><figure class="deck-press-kit-cell "
        ><a href="/assets/components/zedlike-template.html"
          ><img
            src="/assets/components/deckclip-media/deck-search-f7a344e04.webp"
            width="1600"
            height="720"
            alt="搜索文字、代码与文件"
            loading="lazy"
            decoding="async" /></a
        ><figcaption
          ><span>搜索文字、代码与文件</span
          ><span class="deck-press-kit-files"
            ><a href="/assets/components/zedlike-template.html">JPEG</a></span
          ></figcaption
        ></figure
      ><figure class="deck-press-kit-cell "
        ><a href="/assets/components/zedlike-template.html"
          ><img
            src="/assets/components/deckclip-media/deck-queue-fa03d5b44.webp"
            width="1600"
            height="720"
            alt="队列模式，依次粘贴多项内容"
            loading="lazy"
            decoding="async" /></a
        ><figcaption
          ><span>队列模式，依次粘贴多项内容</span
          ><span class="deck-press-kit-files"
            ><a href="/assets/components/zedlike-template.html">JPEG</a></span
          ></figcaption
        ></figure
      ><figure class="deck-press-kit-cell "
        ><a href="/assets/components/zedlike-template.html"
          ><img
            src="/assets/components/deckclip-media/deck-ai-chat-b31940aea.webp"
            width="1600"
            height="1011"
            alt="AI 聊天，根据剪贴板历史回答"
            loading="lazy"
            decoding="async" /></a
        ><figcaption
          ><span>AI 聊天，根据剪贴板历史回答</span
          ><span class="deck-press-kit-files"
            ><a href="/assets/components/zedlike-template.html">JPEG</a></span
          ></figcaption
        ></figure
      ><figure class="deck-press-kit-cell "
        ><a href="/assets/components/zedlike-template.html"
          ><img
            src="/assets/components/deckclip-media/deck-terminal-47a35003b.webp"
            width="1600"
            height="1011"
            alt="deckclip，在终端中使用 AI 聊天"
            loading="lazy"
            decoding="async" /></a
        ><figcaption
          ><span>deckclip，在终端中使用 AI 聊天</span
          ><span class="deck-press-kit-files"
            ><a href="/assets/components/zedlike-template.html">JPEG</a></span
          ></figcaption
        ></figure
      ></div
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section class="deck-feature-row-row"
    ><h2>使用说明</h2
    ><div class="deck-feature-row-body"
      ><p>以上文件可用于报道 ZedLike，图标与标志请保持原样。</p
      ><p
        >截图中的画作是 Albert Bierstadt 约 1889 年创作的 Alaskan Coast Range，由 Smithsonian American Art Museum 收藏，版权保护期已过，可以自由使用。</p
      ></div
    ></section
  ></main
>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/privacy": {
    locale: "zh",
    title: "隐私政策 — ZedLike",
    description: "ZedLike 隐私政策：本地优先数据存储、AES-GCM 加密、Touch ID 生物识别保护、网络访问控制与数据删除选项。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">隐私政策</h1></div></div
    ><p class="deck-subpage-facts"
      ><span
        >最后更新<!-- --> · <time datetime="2026-12-05">2026年12月5日</time></span
      ></p
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><div class="deck-legal-layout "
    ><nav class="deck-legal-side" aria-label="本页目录"
      ><span class="deck-legal-toc"
        ><a href="#引言" data-spy="引言">引言</a
        ><a href="#我们不收集的信息" data-spy="我们不收集的信息">我们不收集的信息</a
        ><a href="#本地数据存储" data-spy="本地数据存储">本地数据存储</a
        ><a href="#数据加密" data-spy="数据加密">数据加密</a
        ><a href="#生物识别安全" data-spy="生物识别安全">生物识别安全</a
        ><a href="#敏感内容保护" data-spy="敏感内容保护">敏感内容保护</a
        ><a href="#网络访问" data-spy="网络访问">网络访问</a
        ><a href="#ai-功能与第三方模型" data-spy="ai-功能与第三方模型">AI 功能与第三方模型</a
        ><a href="#第三方服务" data-spy="第三方服务">第三方服务</a
        ><a href="#数据保留与删除" data-spy="数据保留与删除">数据保留与删除</a
        ><a href="#儿童隐私" data-spy="儿童隐私">儿童隐私</a
        ><a href="#国际用户" data-spy="国际用户">国际用户</a
        ><a href="#政策变更" data-spy="政策变更">政策变更</a><a href="#透明性" data-spy="透明性">透明性</a
        ><a href="#联系我们" data-spy="联系我们">联系我们</a></span
      ></nav
    ><article class="deck-legal-doc"
      ><section id="引言" class="deck-legal-section"
        ><h2><a href="#引言">引言</a></h2
        ><p
          >ZedLike（以下简称“本软件”）致力于保护你的隐私。本隐私政策说明 ZedLike 在你使用本软件时如何处理信息。ZedLike 采用本地优先架构——你的剪贴板数据默认保留在你的设备上，我们不运营任何用于收集或存储你个人数据的服务器。</p
        ></section
      ><section id="我们不收集的信息" class="deck-legal-section"
        ><h2><a href="#我们不收集的信息">我们不收集的信息</a></h2
        ><p>ZedLike 默认不会在外部服务器上收集、传输或存储个人信息。具体而言：</p
        ><ul
          ><li>我们不要求账户注册或登录；</li
          ><li>我们不通过本软件收集姓名、电子邮箱或人口统计信息；</li
          ><li>我们不跟踪你的使用模式、浏览习惯或剪贴板内容；</li
          ><li>我们不使用广告 SDK、第三方分析框架或跟踪像素；</li
          ><li>我们不以任何形式出售、共享或将你的数据变现。</li></ul
        ></section
      ><section id="本地数据存储" class="deck-legal-section"
        ><h2><a href="#本地数据存储">本地数据存储</a></h2
        ><p>ZedLike 处理的所有剪贴板数据均存储在你的 Mac 本地。包括：</p
        ><ul
          ><li>剪贴板历史记录存储在本地 SQLite 数据库中；</li
          ><li>图片、文件和富媒体内容存储在本地应用数据目录中；</li
          ><li>搜索索引在本地生成并维护；</li
          ><li>用户偏好和设置保存在 macOS UserDefaults 中。</li></ul
        ></section
      ><section id="数据加密" class="deck-legal-section"
        ><h2><a href="#数据加密">数据加密</a></h2
        ><p>ZedLike 提供加密功能以保护敏感的剪贴板条目：</p
        ><ul
          ><li>受保护条目使用 AES‑GCM（高级加密标准 — Galois/Counter 模式）加密；</li
          ><li>加密密钥安全存储在 macOS 钥匙串中；</li
          ><li>你可以按需加密特定的剪贴板条目；</li
          ><li>局域网共享传输采用端到端加密保护。</li></ul
        ></section
      ><section id="生物识别安全" class="deck-legal-section"
        ><h2><a href="#生物识别安全">生物识别安全</a></h2
        ><p>ZedLike 与 macOS 生物识别认证集成：</p
        ><ul
          ><li>可选的 Touch&nbsp;ID 或 Face&nbsp;ID 可用于解锁应用或访问受保护内容；</li
          ><li>生物识别数据由 macOS Secure Enclave 和 LocalAuthentication 框架处理；</li
          ><li>ZedLike 不会访问、存储或传输生物识别数据。认证完全由操作系统处理。</li></ul
        ></section
      ><section id="敏感内容保护" class="deck-legal-section"
        ><h2><a href="#敏感内容保护">敏感内容保护</a></h2
        ><p>ZedLike 包含自动避免捕获敏感内容的功能：</p
        ><ul
          ><li>密码管理器的剪贴板条目会被识别并排除；</li
          ><li>包含敏感关键词的窗口标题可能被跳过；</li
          ><li>你可以手动将应用标记为“忽略”，使其剪贴板活动不会被记录；</li
          ><li>可配置的智能规则支持根据应用、内容类型或关键词自动过滤。</li></ul
        ></section
      ><section id="网络访问" class="deck-legal-section"
        ><h2><a href="#网络访问">网络访问</a></h2
        ><p>ZedLike 的网络访问遵循“功能驱动、最小必要”原则：</p
        ><ul
          ><li>局域网共享 —— 仅在本地网络内进行 P2P 连接，不涉及外部服务器。</li
          ><li
            >链接预览 —— 开启后，ZedLike 可能会获取网页元数据（标题、描述、图标）以生成预览。此功能可选且可关闭。</li
          ><li
            >iCloud 同步（可选）—— 由你开启后，加密的剪贴板记录通过你的私有 iCloud 数据库 (CloudKit) 同步。此数据适用 <a href="/assets/components/zedlike-template.html" rel="noopener"
              >Apple iCloud 条款</a
            >。</li
          ><li
            >诊断数据（可选）—— 默认关闭。开启后，可能会上传有限的非个人诊断数据以帮助改善软件稳定性。不包含剪贴板内容。</li
          ><li>AI 功能 —— 详见下一节「AI 功能与第三方模型」。</li
          ><li>不包含任何广告 SDK 或第三方跟踪。</li></ul
        ></section
      ><section id="ai-功能与第三方模型" class="deck-legal-section"
        ><h2><a href="#ai-功能与第三方模型">AI 功能与第三方模型</a></h2
        ><p
          >当你启用或使用本软件中与 AI 相关的功能时，视为你已自行阅读并同意你所配置的 AI 模型提供商（以及你所使用的代理、中转或 API 聚合服务，如适用）的隐私政策、使用条款及服务条款。</p
        ><p
          >若你在使用上述功能过程中发生个人信息或其他数据泄露、滥用、丢失等情况，除法律另有强制性规定外，本软件及其权利方不承担相应责任。主要原因包括但不限于：</p
        ><ul
          ><li
            >责任主体在于你所选择的 AI 提供商及/或中转服务：相关数据由你主动要求发送至你所指定的第三方；本软件无法单方控制该等第三方或其基础设施如何处理数据，泄露或不当处置通常由该等第三方引起。</li
          ><li
            >剪贴板场景的隐私风险：与本软件集成的 AI 能力可能接触你剪贴板中的文本或其他内容，而剪贴板中可能包含密码、令牌、身份信息等敏感内容。建议你优先选择明确提供「零数据保留」或限制将用户内容用于模型训练的供应商，并仅在确有必要时向 AI 发送内容。</li
          ><li
            >中转、日志与模型训练风险：若你使用会将提示内容用于模型改进、长期日志记录、再分发或转售的公共接口或第三方中转站，你的数据可能被留存、分析或转手。该等后果由你所选择的服务及其条款决定，与本软件无关。</li
          ></ul
        ><p
          >对接哪家 AI 提供商或中转服务由你自主选择；在你启用并使用相关功能时，即表示你接受对方政策及其风险安排。在适用法律允许的范围内，本软件不就上述第三方的行为或疏失向你承担责任。</p
        ></section
      ><section id="第三方服务" class="deck-legal-section"
        ><h2><a href="#第三方服务">第三方服务</a></h2
        ><p
          >ZedLike 可能根据你的指示与以下类别的第三方服务交互：AI 模型提供商用于 AI 辅助剪贴板处理；Apple iCloud (CloudKit) 用于可选云同步；macOS 系统服务用于快捷指令集成、辅助功能和通知。</p
        ><p
          >你使用第三方服务须遵守这些服务自身的条款和隐私政策。对于第三方服务的隐私实践，我们不承担责任。</p
        ></section
      ><section id="数据保留与删除" class="deck-legal-section"
        ><h2><a href="#数据保留与删除">数据保留与删除</a></h2
        ><p>你拥有对数据的完全控制权：</p
        ><ul
          ><li>随时删除单个剪贴板条目；</li
          ><li>一键清除所有剪贴板历史；</li
          ><li>删除前可导出数据以作备份；</li
          ><li
            >卸载 ZedLike 可能不会自动删除所有本地数据。如需彻底删除，请手动移除 ~/Library/Application Support/ZedLike 目录。</li
          ></ul
        ></section
      ><section id="儿童隐私" class="deck-legal-section"
        ><h2><a href="#儿童隐私">儿童隐私</a></h2
        ><p
          >ZedLike 不面向 13 岁以下（或你所在司法管辖区适用的数字同意年龄）的儿童。我们不会有意收集儿童的信息。由于 ZedLike 默认不收集个人信息，因此不需要特别的家长同意机制。</p
        ></section
      ><section id="国际用户" class="deck-legal-section"
        ><h2><a href="#国际用户">国际用户</a></h2
        ><p
          >ZedLike 在你的设备本地处理和存储数据。除非你选择启用与第三方服务通信的功能（如 AI 提供商或 iCloud），否则本软件不会跨境传输数据。启用此类功能时，相应服务的数据处理规则将适用。</p
        ></section
      ><section id="政策变更" class="deck-legal-section"
        ><h2><a href="#政策变更">政策变更</a></h2
        ><p
          >我们可能不定期更新本隐私政策。变更将通过更新本页顶部的最后更新日期来体现。你在变更生效后继续使用本软件，即表示接受更新后的政策。建议你定期查看本页面。</p
        ></section
      ><section id="透明性" class="deck-legal-section"
        ><h2><a href="#透明性">透明性</a></h2
        ><p
          >你可以查阅 ZedLike 的公开源码，独立验证其隐私实践。源码的使用范围见 <a href="/zh-cn/license">ZedLike 许可证</a>。</p
        ></section
      ><section id="联系我们" class="deck-legal-section"
        ><h2><a href="#联系我们">联系我们</a></h2
        ><p
          >如你对本隐私政策有任何疑问或关注，可通过 <a href="/assets/components/zedlike-template.html">隐私联系</a> 联系我们，或通过 GitHub Issues（<a
            href="/assets/components/zedlike-template.html"
            rel="noopener"
            >GitHub/issues</a
          >）提交。</p
        ></section
      ></article
    ></div
  ></main
>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/security": {
    locale: "zh",
    title: "安全 — ZedLike",
    description: "ZedLike 如何保护你的剪贴板数据，以及如何报告安全漏洞。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">安全</h1></div></div
    ><p class="deck-subpage-facts"
      ><span
        >最后更新<!-- --> · <time datetime="2026-12-05">2026年12月5日</time></span
      ></p
    ><p class="deck-subpage-small"
      ><a href="/assets/components/zedlike-template.html">在 GitHub 上查看</a></p
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><div class="deck-legal-layout "
    ><nav class="deck-legal-side" aria-label="本页目录"
      ><span class="deck-legal-toc"
        ><a href="#deck-如何保护你的数据" data-spy="deck-如何保护你的数据">ZedLike 如何保护你的数据</a
        ><a href="#deck-明确不会做的事" data-spy="deck-明确不会做的事">ZedLike 明确不会做的事</a
        ><a href="#敏感内容处理" data-spy="敏感内容处理">敏感内容处理</a
        ><a href="#支持版本" data-spy="支持版本">支持版本</a
        ><a href="#报告漏洞" data-spy="报告漏洞">报告漏洞</a
        ><a href="#用户安全最佳实践" data-spy="用户安全最佳实践">用户安全最佳实践</a
        ><a href="#常见问题" data-spy="常见问题">常见问题</a></span
      ></nav
    ><article class="deck-legal-doc"
      ><div class="deck-legal-lead"
        ><p
          >ZedLike 在剪贴板安全上采用多层防护思路：默认把历史留在你的 Mac 上，并可在需要时叠加生物识别、加密与屏幕共享场景下的可见性控制。</p
        ></div
      ><section id="deck-如何保护你的数据" class="deck-legal-section"
        ><h2><a href="#deck-如何保护你的数据">ZedLike 如何保护你的数据</a></h2
        ><h3>本地优先存储</h3><p>剪贴板历史保存在本机 SQLite 数据库中，默认不会上传到 ZedLike 的服务器。</p
        ><h3>Touch&nbsp;ID 保护</h3
        ><p>可为敏感剪贴项开启生物识别锁定，降低他人在你短暂离开电脑时查看历史的风险。</p><h3>AES‑GCM 加密</h3
        ><p>受保护条目采用现代认证加密；密钥存放在 macOS 钥匙串中，而非以明文散落在应用目录。</p
        ><h3>屏幕共享防护</h3
        ><p>在录屏或共享屏幕时，ZedLike 可隐藏窗口界面，避免剪贴板面板出现在直播或会议画面中。</p></section
      ><section id="deck-明确不会做的事" class="deck-legal-section"
        ><h2><a href="#deck-明确不会做的事">ZedLike 明确不会做的事</a></h2
        ><ul
          ><li>默认不向服务器上传剪贴板</li
          ><li>无广告与第三方追踪 SDK</li
          ><li>AI 密钥不会保存在我们的服务器</li
          ><li>无需注册或登录</li
          ><li>不出售剪贴板数据，也不用于变现</li></ul
        ></section
      ><section id="敏感内容处理" class="deck-legal-section"
        ><h2><a href="#敏感内容处理">敏感内容处理</a></h2
        ><ul
          ><li>识别卡号、密码等敏感形态</li
          ><li>按应用排除：指定应用完全不记录</li
          ><li>识别常见密码管理器剪贴板类型</li
          ><li>智能规则自动过滤与分流</li></ul
        ></section
      ><section id="支持版本" class="deck-legal-section"
        ><h2><a href="#支持版本">支持版本</a></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>版本</th><th>支持状态</th></tr></thead
            ><tbody
              ><tr><td>所有版本</td><td>支持</td></tr></tbody
            ></table
          ></div
        ></section
      ><section id="报告漏洞" class="deck-legal-section"
        ><h2><a href="#报告漏洞">报告漏洞</a></h2
        ><p
          >请使用 <a href="/assets/components/zedlike-template.html" rel="noopener"
            >GitHub 的 Report a vulnerability 表单</a
          > <!-- -->向 ZedLike 维护者私下报告漏洞。你也可从仓库的 <strong>Security → Advisories → Report a vulnerability</strong> <!-- -->打开表单。如果无法使用 GitHub，请发送邮件至 <a href="/assets/components/zedlike-template.html">security@deckclip.app</a>。</p
        ><h3>请勿</h3
        ><ul
          ><li>通过公开 GitHub Issue 提交安全漏洞</li
          ><li>在修复发布前公开披露漏洞</li
          ><li>主动利用漏洞进行测试或攻击</li></ul
        ><h3>请这样做</h3
        ><ul
          ><li>说明受影响的 ZedLike 版本、组件和平台。</li
          ><li>描述问题、复现条件和潜在影响。如已有修复建议，也可一并提交。</li
          ><li>提交附件前请移除个人信息和密钥。</li></ul
        ><h3>处理流程</h3
        ><ol
          ><li><strong>确认收件</strong>：48 小时内确认收到报告</li
          ><li><strong>风险评估</strong>：评估影响范围和严重程度</li
          ><li><strong>修复验证</strong>：开发并测试修复方案</li
          ><li><strong>发布修复</strong>：发布包含修复的版本</li
          ><li><strong>公开披露</strong>：在修复发布后，酌情公开说明并感谢报告者（如其愿意）</li></ol
        ><h3>适用范围</h3
        ><ul
          ><li>ZedLike macOS 应用、ZedLike CLI 和 MCP 服务器</li
          ><li>本仓库维护、由 ZedLike 运营的诊断和更新服务</li
          ><li>数据处理和存储机制</li></ul
        ><h3>不在范围</h3
        ><ul
          ><li>社会工程攻击</li
          ><li>物理攻击</li
          ><li>拒绝服务（DoS）攻击</li
          ><li>第三方依赖项的漏洞（请直接联系对应维护者）</li></ul
        ></section
      ><section id="用户安全最佳实践" class="deck-legal-section"
        ><h2><a href="#用户安全最佳实践">用户安全最佳实践</a></h2
        ><ol
          ><li>仅从官方渠道（GitHub Releases 或官网）下载 ZedLike。</li
          ><li>安装前验证 SHA256 校验和。</li
          ><li>保持 ZedLike 为最新版本。</li
          ><li>只授予 ZedLike 所需的权限。</li></ol
        ><p>感谢你帮助我们一起保护 ZedLike 和用户的安全。</p></section
      ><section id="常见问题" class="deck-legal-section"
        ><h2><a href="#常见问题">常见问题</a></h2
        ><h3>用 ZedLike 处理密码安全吗？</h3
        ><p
          >在常见用法下是安全的。你可以对敏感剪贴项启用 Touch&nbsp;ID、为高风险应用设置完全排除，并配合密码管理器剪贴板类型识别与智能规则。密码本身仍属高敏信息，请结合排除规则与你自己的安全习惯使用。</p
        ><h3>ZedLike 会把数据发到云端吗？</h3
        ><p
          >默认不会。核心剪贴板历史保存在本机存储中。需要联网的可选能力（例如 AI 助手）与核心历史分开，并在设计上尽量边界清晰。</p
        ><h3>Touch&nbsp;ID 保护是如何工作的？</h3
        ><p
          >你可以要求先通过 Touch&nbsp;ID 才能查看或粘贴受保护条目，相当于在「已解锁的 Mac」之上再加一道生物识别门槛。</p
        ><h3>ZedLike 使用什么加密？</h3
        ><p>受保护条目使用 AES‑GCM；相关密钥存放在 macOS 钥匙串中，而不是以明文形式保存在普通应用文件里。</p
        ><h3>可以排除敏感应用吗？</h3
        ><p
          >可以。通过应用排除列表，可让指定应用的剪贴板活动完全不进入历史——适合网银、密码管理器等你绝不希望留下痕迹的场景。</p
        ><h3>ZedLike 有没有经过安全审计？</h3
        ><p
          >目前 ZedLike 未公开发布由第三方独立机构出具的安全审计报告。代码在 GitHub 上源码可见，便于社区审阅；是否满足你所在团队或企业的合规要求，需自行评估。</p
        ></section
      ></article
    ></div
  ></main
>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/support": {
    locale: "zh",
    title: "帮助与支持 — ZedLike",
    description: "ZedLike 使用帮助：常见问题排查、文档入口、Bug 反馈、功能建议与联系方式。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"
        ><h1 class="deck-section-heading-title">获取帮助</h1
        ></div
      ></div
    ><p class="deck-section-heading-hero-lead">使用 ZedLike 遇到问题？选择以下任一方式联系我们。</p
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
      ></span
      ></div
    ></div
  ><ul class="deck-highlights-grid4"
    ><li class="deck-highlights-cell deck-rise" data-reveal=""
      ><h2>GitHub Issues</h2
      ><p>在 GitHub 仓库中报告错误或请求功能。</p
      ><a class="deck-feature-row-link" href="/assets/components/zedlike-template.html">提交 Issue<span
          class="deck-icon-symbol"
          data-sym="arrow-up-right"
          aria-hidden="true"
          style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
        ></span
        ></a
      ></li
    ><li class="deck-highlights-cell deck-rise" data-reveal=""
      ><h2>GitHub</h2
      ><p>查看项目源代码并参与贡献。</p
      ><a class="deck-feature-row-link" href="/assets/components/zedlike-template.html">访问仓库<span
          class="deck-icon-symbol"
          data-sym="arrow-up-right"
          aria-hidden="true"
          style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
        ></span
        ></a
      ></li
    ><li class="deck-highlights-cell deck-rise" data-reveal=""
      ><h2>网页反馈</h2
      ><p>当邮箱不可用或不方便时，可直接使用站内反馈表单。</p
      ><a class="deck-feature-row-link" href="/zh-cn/feedback">打开反馈表单</a
      ></li
    ><li class="deck-highlights-cell deck-rise" data-reveal=""
      ><h2>邮件支持</h2
      ><p>用于私人咨询或合作机会。</p
      ><a class="deck-feature-row-link" href="/assets/components/zedlike-template.html">ZedLike</a
      ></li
    ></ul
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
      ></span
      ></div
    ></div
  ><section
    ><div class="deck-section-heading-head-box"
      ><div class="deck-section-heading-head deck-section-heading-tight deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">常见问题</h2
        ></div
      ></div
    ><dl class="deck-feature-row-faq"
      ><div
        ><dt>ZedLike 无法打开或不显示在菜单栏</dt
        ><dd>确保你已在系统设置 &gt; 隐私与安全 &gt; 辅助功能中授予权限；如有提示，也请开启输入监控。授予权限后重启 ZedLike。</dd
        ></div
      ><div
        ><dt>剪贴板历史没有被记录</dt
        ><dd>先检查记录是否被暂停、来源应用是否在排除列表中。另请注意：密码管理器和敏感窗口内容会被默认跳过。</dd
        ></div
      ><div
        ><dt>搜索结果不符合预期</dt
        ><dd>先用关键词/正则/类型筛选，再配合语义匹配。加上来源应用或时间范围，通常会更准。</dd
        ></div
      ><div
        ><dt>局域网共享找不到设备</dt
        ><dd>确认双方都开启了局域网共享、处在同一局域网；如开启了安全配对，还需完成 TOTP 验证。</dd
        ></div
      ></dl
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
      ></span
      ></div
    ></div
  ><ul class="deck-highlights-grid3"
    ><li class="deck-highlights-cell deck-rise" data-reveal=""
      ><h3
        ><a class="deck-feature-row-plain" href="/zh-cn/docs">文档</a
        ></h3
      ><p>所有功能的全面指南。</p
      ></li
    ><li class="deck-highlights-cell deck-rise" data-reveal=""
      ><h3
        ><a class="deck-feature-row-plain" href="/assets/components/zedlike-template.html">已知问题<span
            class="deck-icon-symbol"
            data-sym="arrow-up-right"
            aria-hidden="true"
            style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
          ></span
          ></a
        ></h3
      ><p>检查你的问题是否已被报告。</p
      ></li
    ><li class="deck-highlights-cell deck-rise" data-reveal=""
      ><h3
        ><a class="deck-feature-row-plain" href="/assets/components/zedlike-template.html">功能请求<span
            class="deck-icon-symbol"
            data-sym="arrow-up-right"
            aria-hidden="true"
            style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
          ></span
          ></a
        ></h3
      ><p>投票或建议新功能。</p
      ></li
    ></ul
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"
      ></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"
      ></span
      ></div
    ></div
  ><section class="deck-feature-row-row"
    ><h2>喜欢 ZedLike？</h2
    ><div class="deck-feature-row-body"
      ><p>支持 ZedLike 最好的方式就是把它分享出去——在 GitHub 上点个 Star，或推荐给可能需要的朋友。</p
      ><p class="deck-feature-row-actions"
        ><a class="deck-site-button deck-site-github" href="/assets/components/zedlike-template.html"
          ><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"
            ><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
            ></path
            ></svg>在 GitHub 上加星<span class="deck-site-count"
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
        ><a class="deck-site-button" href="/zh-cn/support-development">支持开发</a
        ></p
      ></div
    ></section
  ></main>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/support-development": {
    locale: "zh",
    title: "支持开发 — ZedLike",
    description: "ZedLike 免费使用，但构建和维护需要持续投入。如果 ZedLike 帮你节省了时间，欢迎支持它的持续开发。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">支持开发</h1></div></div
    ><p class="deck-section-heading-hero-lead"
      >ZedLike 免费使用，但构建和维护需要持续投入。如果 ZedLike 帮你节省了时间，欢迎支持它的持续开发。</p
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section class="deck-support-grid"
    ><div class="deck-support-block"><h2>微信 / 支付宝</h2><p>中国大陆用户扫码赞助</p></div
    ><figure class="deck-support-codes"
      ><img
        src="/assets/components/deckclip-media/wechat-alipay-9c71941c8.webp"
        alt="微信/支付宝赞助收款码"
        width="1577"
        height="1124" /></figure
    ><div class="deck-support-block"
      ><h2>Ko-fi</h2><p>海外用户可通过 Ko-fi 赞助</p
      ><a
        class="deck-site-button deck-site-primary deck-support-button"
        href="/assets/components/zedlike-template.html"
        rel="noopener"
        data-track="support_coffee_click"
        data-track-destination="kofi"
        >请开发者喝杯咖啡<span
          class="deck-icon-symbol"
          data-sym="arrow-up-right"
          aria-hidden="true"
          style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
        ></span></a></div></section
></main>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/survey": {
    locale: "zh",
    title: "用户调查 — ZedLike",
    description: "分享你的使用体验，帮助我们持续改进 ZedLike。你的反馈将直接影响未来的更新方向。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">用户调查</h1></div></div
    ><p class="deck-section-heading-hero-lead"
      >分享你的使用体验，帮助我们持续改进 ZedLike。你的反馈将直接影响未来的更新方向。</p
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><form class="deck-feedback-layout" novalidate=""
    ><div class="deck-feedback-main"
      ><section class="deck-survey-group"
        ><h2 class="deck-survey-group-title"><span class="deck-survey-num">1</span>基本信息</h2
        ><div class="deck-feedback-pair"
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">你的称呼<em>选填</em></span
            ><input
              class="deck-feedback-input"
              maxlength="100"
              placeholder="我们该怎么称呼你？"
              autocomplete="name"
              value="" /></label
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">邮箱<em>选填</em></span
            ><input
              class="deck-feedback-input"
              type="email"
              maxlength="200"
              placeholder="方便后续联系（选填）"
              autocomplete="email"
              value="" /></label></div
        ><fieldset class="deck-survey-question"
          ><legend class="deck-feedback-label">你使用 ZedLike 多长时间了？</legend
          ><div class="deck-survey-options"
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="usage" /><span>不到 1 周</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="usage" /><span>1 – 4 周</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="usage" /><span>1 – 3 个月</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="usage" /><span>3 – 6 个月</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="usage" /><span>超过 6 个月</span></label
            ></div
          ></fieldset
        ><fieldset class="deck-survey-question"
          ><legend class="deck-feedback-label">你每天大概使用 ZedLike 多少次？</legend
          ><div class="deck-survey-options"
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="daily" /><span>偶尔使用</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="daily" /><span>少于 10 次</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="daily" /><span>10 – 50 次</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="daily" /><span>超过 50 次</span></label
            ></div
          ></fieldset
        ></section
      ><section class="deck-survey-group"
        ><h2 class="deck-survey-group-title"><span class="deck-survey-num">2</span>使用体验</h2
        ><fieldset class="deck-survey-question"
          ><legend class="deck-feedback-label">你对以下功能的满意度如何？</legend
          ><div class="deck-survey-ratings"
            ><div class="deck-survey-rating" role="radiogroup" aria-label="剪贴板历史"
              ><span class="deck-survey-feature">剪贴板历史</span
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-0" /><span>1</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-0" /><span>2</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-0" /><span>3</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-0" /><span>4</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-0" /><span>5</span></label
              ><label class="deck-survey-cell deck-survey-not-used" data-on="false"
                ><input type="radio" name="rating-0" /><span>未使用</span></label
              ></div
            ><div class="deck-survey-rating" role="radiogroup" aria-label="智能搜索"
              ><span class="deck-survey-feature">智能搜索</span
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-1" /><span>1</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-1" /><span>2</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-1" /><span>3</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-1" /><span>4</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-1" /><span>5</span></label
              ><label class="deck-survey-cell deck-survey-not-used" data-on="false"
                ><input type="radio" name="rating-1" /><span>未使用</span></label
              ></div
            ><div class="deck-survey-rating" role="radiogroup" aria-label="AI Agent 插件"
              ><span class="deck-survey-feature">AI Agent 插件</span
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-2" /><span>1</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-2" /><span>2</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-2" /><span>3</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-2" /><span>4</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-2" /><span>5</span></label
              ><label class="deck-survey-cell deck-survey-not-used" data-on="false"
                ><input type="radio" name="rating-2" /><span>未使用</span></label
              ></div
            ><div class="deck-survey-rating" role="radiogroup" aria-label="脚本插件"
              ><span class="deck-survey-feature">脚本插件</span
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-3" /><span>1</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-3" /><span>2</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-3" /><span>3</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-3" /><span>4</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-3" /><span>5</span></label
              ><label class="deck-survey-cell deck-survey-not-used" data-on="false"
                ><input type="radio" name="rating-3" /><span>未使用</span></label
              ></div
            ><div class="deck-survey-rating" role="radiogroup" aria-label="隐私与安全"
              ><span class="deck-survey-feature">隐私与安全</span
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-4" /><span>1</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-4" /><span>2</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-4" /><span>3</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-4" /><span>4</span></label
              ><label class="deck-survey-cell " data-on="false"
                ><input type="radio" name="rating-4" /><span>5</span></label
              ><label class="deck-survey-cell deck-survey-not-used" data-on="false"
                ><input type="radio" name="rating-4" /><span>未使用</span></label
              ></div
            ></div
          ></fieldset
        ><fieldset class="deck-survey-question"
          ><legend class="deck-feedback-label">你最期待的新功能是什么？</legend
          ><div class="deck-survey-options deck-survey-wide"
            ><label class="deck-survey-option" data-on="false"
              ><input type="checkbox" name="features" /><span>跨设备云同步</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="checkbox" name="features" /><span>iOS / iPhone 配套应用</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="checkbox" name="features" /><span>更多 AI 处理能力</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="checkbox" name="features" /><span>团队协作功能</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="checkbox" name="features" /><span>浏览器扩展</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="checkbox" name="features" /><span>更丰富的文本格式</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="checkbox" name="features" /><span>更多自动化选项</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="checkbox" name="features" /><span>小组件 / 快捷操作</span></label
            ></div
          ><input
            class="deck-feedback-input"
            maxlength="200"
            placeholder="你还希望有哪些功能..."
            value="" /></fieldset
        ><fieldset class="deck-survey-question"
          ><legend class="deck-feedback-label">如果未来 ZedLike 要收费，你更倾向于哪种收费方式？</legend
          ><p class="deck-feedback-helper">这个问题是选填，只是想了解大家觉得怎样更合理。</p
          ><div class="deck-survey-options"
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="pricing" /><span>单次买断</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="pricing" /><span>免费试用后订阅</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="pricing" /><span>其他方式</span></label
            ></div
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">你觉得一个公平的价格大概是多少？</span
            ><input
              class="deck-feedback-input"
              maxlength="100"
              placeholder="例如：¥88 买断、¥18/月，或者你觉得合理的价格区间"
              value="" /></label></fieldset></section
      ><section class="deck-survey-group"
        ><h2 class="deck-survey-group-title"><span class="deck-survey-num">3</span>建议反馈</h2
        ><fieldset class="deck-survey-question"
          ><legend class="deck-feedback-label">你有多大可能向朋友或同事推荐 ZedLike？</legend
          ><div class="deck-survey-nps"
            ><label class="deck-survey-cell" data-on="false"
              ><input type="radio" name="nps" /><span>0</span></label
            ><label class="deck-survey-cell" data-on="false"
              ><input type="radio" name="nps" /><span>1</span></label
            ><label class="deck-survey-cell" data-on="false"
              ><input type="radio" name="nps" /><span>2</span></label
            ><label class="deck-survey-cell" data-on="false"
              ><input type="radio" name="nps" /><span>3</span></label
            ><label class="deck-survey-cell" data-on="false"
              ><input type="radio" name="nps" /><span>4</span></label
            ><label class="deck-survey-cell" data-on="false"
              ><input type="radio" name="nps" /><span>5</span></label
            ><label class="deck-survey-cell" data-on="false"
              ><input type="radio" name="nps" /><span>6</span></label
            ><label class="deck-survey-cell" data-on="false"
              ><input type="radio" name="nps" /><span>7</span></label
            ><label class="deck-survey-cell" data-on="false"
              ><input type="radio" name="nps" /><span>8</span></label
            ><label class="deck-survey-cell" data-on="false"
              ><input type="radio" name="nps" /><span>9</span></label
            ><label class="deck-survey-cell" data-on="false"
              ><input type="radio" name="nps" /><span>10</span></label
            ></div
          ><p class="deck-survey-nps-ends" aria-hidden="true"
            ><span>不太可能</span><span>非常可能</span></p
          ></fieldset
        ><label class="deck-feedback-field"
          ><span class="deck-feedback-label">还有其他建议或反馈吗？</span
          ><textarea
            class="deck-feedback-input deck-feedback-text"
            maxlength="5000"
            rows="7"
            placeholder="分享你的想法、建议或遇到的问题..."
          ></textarea></label></section></div
    ><aside class="deck-feedback-side"
      ><p class="deck-survey-progress">已答 0 / 13</p
      ><div class="deck-survey-progress-bar" aria-hidden="true"><i></i></div
      ><div class="deck-feedback-turnstile"></div
      ><button type="submit" class="deck-site-button deck-site-primary deck-feedback-submit"
        >提交</button
      ></aside
    ></form
  ></main
>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/terms": {
    locale: "zh",
    title: "服务条款 — ZedLike",
    description: "ZedLike 服务条款：版权说明、允许使用范围、使用限制、免责声明与条款更新。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">服务条款</h1></div></div
    ><p class="deck-subpage-facts"
      ><span
        >最后更新<!-- --> · <time datetime="2026-12-05">2026年12月5日</time></span
      ></p
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><div class="deck-legal-layout "
    ><nav class="deck-legal-side" aria-label="本页目录"
      ><span class="deck-legal-toc"
        ><a href="#条款的接受" data-spy="条款的接受">条款的接受</a
        ><a href="#服务说明" data-spy="服务说明">服务说明</a
        ><a href="#知识产权" data-spy="知识产权">知识产权</a
        ><a href="#许可使用范围" data-spy="许可使用范围">许可使用范围</a
        ><a href="#使用限制" data-spy="使用限制">使用限制</a
        ><a href="#免责声明" data-spy="免责声明">免责声明</a
        ><a href="#责任限制" data-spy="责任限制">责任限制</a><a href="#隐私" data-spy="隐私">隐私</a
        ><a href="#第三方服务" data-spy="第三方服务">第三方服务</a
        ><a href="#更新与修改" data-spy="更新与修改">更新与修改</a
        ><a href="#条款变更" data-spy="条款变更">条款变更</a
        ><a href="#适用法律" data-spy="适用法律">适用法律</a
        ><a href="#可分割性" data-spy="可分割性">可分割性</a
        ><a href="#联系方式" data-spy="联系方式">联系方式</a></span
      ></nav
    ><article class="deck-legal-doc"
      ><section id="条款的接受" class="deck-legal-section"
        ><h2><a href="#条款的接受">条款的接受</a></h2
        ><p
          >下载、安装、访问或使用 ZedLike（以下简称“本软件”），即表示你已阅读、理解并同意受本服务条款（以下简称“条款”）的约束。如你不同意本条款，请勿下载、安装或使用本软件。</p
        ></section
      ><section id="服务说明" class="deck-legal-section"
        ><h2><a href="#服务说明">服务说明</a></h2
        ><p
          >ZedLike 是一款专为 macOS 设计的剪贴板管理应用，提供剪贴板历史管理、搜索、加密、AI 辅助处理与局域网共享等功能。本软件由潘禹泽独立开发并维护。</p
        ></section
      ><section id="知识产权" class="deck-legal-section"
        ><h2><a href="#知识产权">知识产权</a></h2
        ><p
          >ZedLike 及其源代码、目标代码、用户界面设计、图标、文档、网站内容和所有相关材料，受适用的著作权法及相关法律保护。适用条款未明确授予的权利均予保留。</p
        ><p
          ><a href="/zh-cn/license">ZedLike 许可证</a
          >规定了源码的使用范围，并说明如何依照贡献者许可协议提交贡献。</p
        ></section
      ><section id="许可使用范围" class="deck-legal-section"
        ><h2><a href="#许可使用范围">许可使用范围</a></h2
        ><p
          >你可以依照<a href="/zh-cn/eula">最终用户许可协议（EULA）</a
          >免费安装和使用官方版本，包括用于工作。官方版本的安装和使用权利以该协议为准，其涵盖的事项优先适用该协议。</p
        ></section
      ><section id="使用限制" class="deck-legal-section"
        ><h2><a href="#使用限制">使用限制</a></h2
        ><p>在最终用户许可协议的约束下，你同意遵守以下针对官方版本的限制，也不得允许他人违反。</p
        ><ul
          ><li>不得将官方版本复制、再分发、再许可、出租、出借或转让给任何第三方。</li
          ><li>不得修改、改编、翻译、反向工程、反编译或反汇编官方版本。</li
          ><li>不得基于官方版本或其任何组成部分创建衍生作品。</li
          ><li>不得将本软件用于任何非法、未经授权或被禁止的目的。</li
          ><li>不得移除、更改或掩盖任何版权声明或专有标识。</li
          ><li>不得以干扰本软件正常运行的方式使用本软件。</li></ul
        ></section
      ><section id="免责声明" class="deck-legal-section"
        ><h2><a href="#免责声明">免责声明</a></h2
        ><p
          >本软件按“现状”和“可用状态”提供，不附带任何明示或暗示的保证，包括但不限于对适销性、特定用途适用性和不侵权的暗示保证。对于本软件是否持续可用、无错误、安全或不含病毒等有害成分，我们不作任何保证。</p
        ></section
      ><section id="责任限制" class="deck-legal-section"
        ><h2><a href="#责任限制">责任限制</a></h2
        ><p
          >在适用法律允许的最大范围内，对于因下列原因产生的任何间接、附带、特殊、后果性或惩罚性损害，或利润、数据、商誉或其他无形损失，我们不承担责任：(a)&nbsp;你对本软件的访问、使用或无法访问、使用；(b)&nbsp;任何第三方与本软件相关的行为或内容；(c)&nbsp;对你数据的任何未经授权的访问、使用或更改；(d)&nbsp;与本软件相关的任何其他事项。</p
        ></section
      ><section id="隐私" class="deck-legal-section"
        ><h2><a href="#隐私">隐私</a></h2
        ><p
          >我们重视你的隐私。请查阅我们的<a href="/zh-cn/privacy">隐私政策</a>，了解 ZedLike 如何处理你的数据。使用本软件即表示你了解并同意其中所述的数据处理方式。</p
        ></section
      ><section id="第三方服务" class="deck-legal-section"
        ><h2><a href="#第三方服务">第三方服务</a></h2
        ><p
          >ZedLike 的部分功能可能与第三方服务交互，包括 AI 模型提供商和 Apple iCloud。你使用此类服务须遵守相应第三方的条款与隐私政策。对于第三方服务的可用性、准确性或可靠性，我们不承担责任。</p
        ></section
      ><section id="更新与修改" class="deck-legal-section"
        ><h2><a href="#更新与修改">更新与修改</a></h2
        ><p
          >我们可能不定期发布软件更新、补丁或新版本。除另行提供条款外，本条款适用于所有此类更新。我们保留在不事先通知的情况下修改、暂停或终止本软件或其任何功能的权利。</p
        ></section
      ><section id="条款变更" class="deck-legal-section"
        ><h2><a href="#条款变更">条款变更</a></h2
        ><p
          >我们保留随时修改本条款的权利。重大变更将通过更新本页顶部的最后更新日期来体现。你在变更生效后继续使用本软件，即表示接受修订后的条款。建议你定期查看本页面。</p
        ></section
      ><section id="适用法律" class="deck-legal-section"
        ><h2><a href="#适用法律">适用法律</a></h2
        ><p>本条款的订立、效力、解释和执行均适用中华人民共和国法律，不考虑法律冲突规则。</p></section
      ><section id="可分割性" class="deck-legal-section"
        ><h2><a href="#可分割性">可分割性</a></h2
        ><p>如本条款任何条款被有管辖权的法院认定为无效或不可执行，其余条款将继续完全有效。</p></section
      ><section id="联系方式" class="deck-legal-section"
        ><h2><a href="#联系方式">联系方式</a></h2
        ><p
          >如你对本条款有任何疑问，可通过 <a href="/assets/components/zedlike-template.html">ZedLike</a> 与我们联系，或通过 GitHub Issues（<a
            href="/assets/components/zedlike-template.html"
            rel="noopener"
            >GitHub/issues</a
          >）提交。</p
        ></section
      ></article
    ></div
  ></main
>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
  "/zh-cn/use-cases": {
    locale: "zh",
    title: "使用场景 — ZedLike",
    description: "开发者、写作者、设计师以及处理敏感信息的人，如何用 ZedLike 管理剪贴板。",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">使用场景</h1></div></div
    ><p class="deck-section-heading-hero-lead">无论每天复制的是什么，ZedLike 都替你收好。</p></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section id="developers" class="deck-use-case-case"
    ><div class="deck-use-case-head"
      ><span class="deck-use-case-apps" aria-hidden="true"
        ><img
          src="/assets/components/deckclip-media/xcode-ac8332a0c.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /><img
          src="/assets/components/deckclip-media/cursor-be394c333.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /><img
          src="/assets/components/deckclip-media/rex-e02f59f24.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /><img
          src="/assets/components/deckclip-media/claude-ba17524dc.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /></span
      ><h2>开发者</h2><p>代码、日志和命令，整天在编辑器、终端和浏览器之间往返。</p></div
    ><ul class="deck-use-case-points"
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="chevron-left-forwardslash-chevron-right"
            aria-hidden="true"
            style='width:35.75px;height:24.2924px;-webkit-mask-image:url("/assets/components/deckclip-media/chevron-left-forwardslash-chevron-right-abc8aed5d.png");mask-image:url("/assets/components/deckclip-media/chevron-left-forwardslash-chevron-right-abc8aed5d.png")'
          ></span></span
        ><h3>代码溯源</h3
        ><p>从 VS Code、Xcode、JetBrains、Cursor 复制时，ZedLike 会记下文件和行号，点一下就能跳回源码。</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="asterisk"
            aria-hidden="true"
            style='width:24.75px;height:26.125px;-webkit-mask-image:url("/assets/components/deckclip-media/asterisk-2ec18603f.png");mask-image:url("/assets/components/deckclip-media/asterisk-2ec18603f.png")'
          ></span></span
        ><h3>正则搜索</h3><p>用正则表达式在历史里定位日志、编号和配置。</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="apple-terminal"
            aria-hidden="true"
            style='width:31.1674px;height:23.8326px;-webkit-mask-image:url("/assets/components/deckclip-media/apple-terminal-63f7db07c.png");mask-image:url("/assets/components/deckclip-media/apple-terminal-63f7db07c.png")'
          ></span></span
        ><h3>命令行与 MCP</h3
        ><p>脚本通过 deckclip 读写剪贴板，Claude、Cursor 等 AI 工具通过 MCP 直接调用。</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="arrow-triangle-2-circlepath"
            aria-hidden="true"
            style='width:27.0424px;height:25.6674px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-triangle-2-circlepath-9c8493966.png");mask-image:url("/assets/components/deckclip-media/arrow-triangle-2-circlepath-9c8493966.png")'
          ></span></span
        ><h3>文本转换</h3><p>JSON 格式化、Base64 和 URL 编解码、时间戳解析，复制完就能处理。</p></li
      ></ul
    ></section
  ><section id="writers" class="deck-use-case-case"
    ><div class="deck-use-case-head"
      ><span class="deck-use-case-apps" aria-hidden="true"
        ><img
          src="/assets/components/deckclip-media/safari-731799da3.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /><img
          src="/assets/components/deckclip-media/notes-fffd0a183.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /><img
          src="/assets/components/deckclip-media/obsidian-1227ce9cc.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /><img
          src="/assets/components/deckclip-media/books-29452469d.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /></span
      ><h2>写作与研究</h2><p>资料来自网页、PDF 和截图，很容易散落各处。</p></div
    ><ul class="deck-use-case-points"
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="text-magnifyingglass"
            aria-hidden="true"
            style='width:26.125px;height:25.2076px;-webkit-mask-image:url("/assets/components/deckclip-media/text-magnifyingglass-2ffb37409.png");mask-image:url("/assets/components/deckclip-media/text-magnifyingglass-2ffb37409.png")'
          ></span></span
        ><h3>语义搜索</h3><p>记不清原话，按意思也能找到，全程离线运行。</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="text-viewfinder"
            aria-hidden="true"
            style='width:26.5826px;height:24.75px;-webkit-mask-image:url("/assets/components/deckclip-media/text-viewfinder-f60670629.png");mask-image:url("/assets/components/deckclip-media/text-viewfinder-f60670629.png")'
          ></span></span
        ><h3>图片文字识别</h3><p>截图里的文字会被识别出来，图片也能按内容搜索。</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="tag"
            aria-hidden="true"
            style='width:29.3326px;height:28.4174px;-webkit-mask-image:url("/assets/components/deckclip-media/tag-a42a91561.png");mask-image:url("/assets/components/deckclip-media/tag-a42a91561.png")'
          ></span></span
        ><h3>标题与标签</h3><p>给重要的记录起名字、打标签，下次一找就到。</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="link"
            aria-hidden="true"
            style='width:27.9576px;height:27.9576px;-webkit-mask-image:url("/assets/components/deckclip-media/link-587a6ea92.png");mask-image:url("/assets/components/deckclip-media/link-587a6ea92.png")'
          ></span></span
        ><h3>链接净化</h3><p>复制的链接会自动去掉跟踪参数。</p></li
      ></ul
    ></section
  ><section id="designers" class="deck-use-case-case"
    ><div class="deck-use-case-head"
      ><span class="deck-use-case-apps" aria-hidden="true"
        ><img
          src="/assets/components/deckclip-media/figma-bb348ec96.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /><img
          src="/assets/components/deckclip-media/cleanshot-aa24f9ae8.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /><img
          src="/assets/components/deckclip-media/screenstudio-b117b37d3.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /><img
          src="/assets/components/deckclip-media/preview-93e984a33.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /></span
      ><h2>设计师</h2><p>颜色、图片和 Figma 图层，是每天复制最多的东西。</p></div
    ><ul class="deck-use-case-points"
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="rectangle-3-group"
            aria-hidden="true"
            style='width:35.75px;height:23.375px;-webkit-mask-image:url("/assets/components/deckclip-media/rectangle-3-group-74dbd1ba6.png");mask-image:url("/assets/components/deckclip-media/rectangle-3-group-74dbd1ba6.png")'
          ></span></span
        ><h3>Figma 识别</h3><p>识别从 Figma 复制的内容，并提供专门的预览。</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="paintpalette"
            aria-hidden="true"
            style='width:29.7924px;height:25.2076px;-webkit-mask-image:url("/assets/components/deckclip-media/paintpalette-83bf495a3.png");mask-image:url("/assets/components/deckclip-media/paintpalette-83bf495a3.png")'
          ></span></span
        ><h3>颜色</h3><p>复制的色值会连同色块一起保存。</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="photo-on-rectangle"
            aria-hidden="true"
            style='width:32.5424px;height:25.6674px;-webkit-mask-image:url("/assets/components/deckclip-media/photo-on-rectangle-860f19f21.png");mask-image:url("/assets/components/deckclip-media/photo-on-rectangle-860f19f21.png")'
          ></span></span
        ><h3>图片与文件</h3><p>图片和文件同样进入历史，按空格即可预览。</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="eye-slash"
            aria-hidden="true"
            style='width:34.375px;height:27.0424px;-webkit-mask-image:url("/assets/components/deckclip-media/eye-slash-64670904b.png");mask-image:url("/assets/components/deckclip-media/eye-slash-64670904b.png")'
          ></span></span
        ><h3>屏幕共享时隐藏</h3><p>录屏和共享屏幕时，面板不会出现在画面里。</p></li
      ></ul
    ></section
  ><section id="privacy" class="deck-use-case-case"
    ><div class="deck-use-case-head"
      ><span class="deck-use-case-apps" aria-hidden="true"
        ><img
          src="/assets/components/deckclip-media/passwords-b7f0f6698.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /><img
          src="/assets/components/deckclip-media/safari-731799da3.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /><img
          src="/assets/components/deckclip-media/mail-9db54d5aa.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /><img
          src="/assets/components/deckclip-media/messages-67c7edd50.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /></span
      ><h2>处理敏感信息</h2><p>密码、证件号和客户资料，都需要谨慎对待。</p></div
    ><ul class="deck-use-case-points"
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="internaldrive"
            aria-hidden="true"
            style='width:31.1674px;height:22.4576px;-webkit-mask-image:url("/assets/components/deckclip-media/internaldrive-bbdb31fa8.png");mask-image:url("/assets/components/deckclip-media/internaldrive-bbdb31fa8.png")'
          ></span></span
        ><h3>本地存储</h3><p>历史记录默认只保存在你的 Mac 上。</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="touchid"
            aria-hidden="true"
            style='width:27.5px;height:27.0424px;-webkit-mask-image:url("/assets/components/deckclip-media/touchid-b2645009d.png");mask-image:url("/assets/components/deckclip-media/touchid-b2645009d.png")'
          ></span></span
        ><h3>Touch ID 解锁</h3><p>用 Touch ID 或 Face ID 解锁面板。</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="creditcard"
            aria-hidden="true"
            style='width:31.1674px;height:22.4576px;-webkit-mask-image:url("/assets/components/deckclip-media/creditcard-b882da23f.png");mask-image:url("/assets/components/deckclip-media/creditcard-b882da23f.png")'
          ></span></span
        ><h3>敏感信息过滤</h3><p>自动识别银行卡号和身份证、护照号码，不会记录。</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="person-badge-key"
            aria-hidden="true"
            style='width:26.5826px;height:27.9576px;-webkit-mask-image:url("/assets/components/deckclip-media/person-badge-key-b7253afc1.png");mask-image:url("/assets/components/deckclip-media/person-badge-key-b7253afc1.png")'
          ></span></span
        ><h3>窗口感知</h3><p>遇到密码输入框和登录页面时，自动暂停记录。</p></li
      ></ul
    ></section
  ><section id="multiple-macs" class="deck-use-case-case"
    ><div class="deck-use-case-head"
      ><span class="deck-use-case-apps" aria-hidden="true"
        ><img
          src="/assets/components/deckclip-media/finder-16fb6acdb.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /><img
          src="/assets/components/deckclip-media/screensharing-d4d97dcb7.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /></span
      ><h2>多台 Mac</h2><p>工作在台式机和笔记本之间来回切换。</p></div
    ><ul class="deck-use-case-points"
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="arrow-left-arrow-right"
            aria-hidden="true"
            style='width:26.5826px;height:29.3326px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-left-arrow-right-c99c2a0a1.png");mask-image:url("/assets/components/deckclip-media/arrow-left-arrow-right-c99c2a0a1.png")'
          ></span></span
        ><h3>局域网互传</h3><p>在局域网内互传内容，AES-GCM 加密，TOTP 验证配对。</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="network"
            aria-hidden="true"
            style='width:25.6674px;height:25.6674px;-webkit-mask-image:url("/assets/components/deckclip-media/network-fc37918e1.png");mask-image:url("/assets/components/deckclip-media/network-fc37918e1.png")'
          ></span></span
        ><h3>直连模式</h3><p>通过 IP 地址直接连接，不受 VPN 和 Bonjour 的限制。</p></li
      ></ul
    ></section
  ><section id="repetitive-work" class="deck-use-case-case"
    ><div class="deck-use-case-head"
      ><span class="deck-use-case-apps" aria-hidden="true"
        ><img
          src="/assets/components/deckclip-media/shortcuts-66fcae49e.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /><img
          src="/assets/components/deckclip-media/mail-9db54d5aa.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /><img
          src="/assets/components/deckclip-media/safari-731799da3.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /><img
          src="/assets/components/deckclip-media/notes-fffd0a183.png"
          alt=""
          width="44"
          height="44"
          loading="lazy"
          decoding="async" /></span
      ><h2>重复性工作</h2><p>同样的内容，要按顺序一遍遍粘贴。</p></div
    ><ul class="deck-use-case-points"
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="list-number"
            aria-hidden="true"
            style='width:27.5px;height:22px;-webkit-mask-image:url("/assets/components/deckclip-media/list-number-bab436ec5.png");mask-image:url("/assets/components/deckclip-media/list-number-bab436ec5.png")'
          ></span></span
        ><h3>队列粘贴</h3><p>先收集多条内容，再按顺序依次粘贴。</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="wand-and-stars"
            aria-hidden="true"
            style='width:27.5px;height:25.2076px;-webkit-mask-image:url("/assets/components/deckclip-media/wand-and-stars-5751b6802.png");mask-image:url("/assets/components/deckclip-media/wand-and-stars-5751b6802.png")'
          ></span></span
        ><h3>智能规则</h3><p>按条件对复制的内容自动执行动作，支持 JavaScript 插件。</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="keyboard"
            aria-hidden="true"
            style='width:32.5424px;height:21.0826px;-webkit-mask-image:url("/assets/components/deckclip-media/keyboard-1a92d82de.png");mask-image:url("/assets/components/deckclip-media/keyboard-1a92d82de.png")'
          ></span></span
        ><h3>打字粘贴</h3><p>在不支持粘贴的地方，ZedLike 会逐字输入内容。</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="bolt"
            aria-hidden="true"
            style='width:21.5424px;height:28.875px;-webkit-mask-image:url("/assets/components/deckclip-media/bolt-56b96de4e.png");mask-image:url("/assets/components/deckclip-media/bolt-56b96de4e.png")'
          ></span></span
        ><h3>快捷指令</h3><p>通过 Siri 快捷指令读取最近的剪贴板记录。</p></li
      ></ul
    ></section
  ><div class="deck-divider-band" aria-hidden="true"
    ><div class="deck-registration-marks" aria-hidden="true"
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
      ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div></div
  ><section class="deck-site-closing deck-grid-texture" data-spot=""
    ><div class="deck-icon-demo-toy"
      ><img
        class="deck-icon-demo-icon"
        src="/assets/components/deckclip-media/deck-icon-512-5e4259b36.webp"
        alt=""
        width="168"
        height="168"
        draggable="false"
        loading="lazy"
        decoding="async" /></div
    ><div class="deck-section-heading-dim"><h2 class="deck-section-heading-subtitle">下载 ZedLike</h2></div
    ><p class="deck-site-hero-lead"
      ><span>免费使用，</span><span>支持 macOS 14 及以上（Apple 芯片与 Intel）。</span></p
    ><div class="deck-site-closing-actions"
      ><button
        type="button"
        class="deck-site-button"
        title="brew install --cask yuzeguitarist/deck/deckclip"
        aria-label="通过 Homebrew 安装: brew install --cask yuzeguitarist/deck/deckclip"
        ><span aria-live="polite">通过 Homebrew 安装</span></button
      ><a class="deck-site-button deck-site-primary" href="/zh-cn/download?start#install" rel="nofollow"
        >下载<kbd class="deck-site-key">D</kbd></a
      ></div
    ></section
  ></main
>
    `.trim(),
    end: `
<div class="deck-divider-band" aria-hidden="true"
  ><div class="deck-registration-marks" aria-hidden="true"
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-top deck-mark-outer-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-left"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-right"></span
    ><span class="deck-registration-mark deck-mark-bottom deck-mark-outer-right"></span></div
></div>
    `.trim(),
  },
}

export default pages
