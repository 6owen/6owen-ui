// Page markup captured from Deck. Keep links, content, and responsive styling together.
// English pages

import type { DeckPage } from "../../components/deck-content"

const pages: Record<string, DeckPage> = {
  "/": {
    locale: "en",
    title: "ZedLike — The clipboard manager for Mac power users",
    description: "Native, privacy-first clipboard manager for macOS. Fast, local-first, and built for the AI era.",
    main: `
<main
  ><section
    ><div class="deck-site-hero-top deck-grid-texture deck-full-width"
      ><canvas
        class="deck-section-heading-canvas deck-section-heading-tint"
        aria-hidden="true"
        data-deck-ink=""
        style="background-image: url(&quot;/assets/components/deckclip-media/ink-en-hero.png&quot;); --deck-ink-mobile: url(&quot;/assets/components/deckclip-media/ink-en-hero-mobile.png&quot;);"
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
        ><span class="deck-site-word-spaced">The</span
        ><span class="deck-site-word-spaced">clipboard</span
        ><span class="deck-site-word-spaced">manager</span
        ><span class="deck-site-word-spaced">for</span
        ><span class="deck-site-word-spaced">Mac</span
        ><span>power&nbsp;users</span
        ></h1
      ><p class="deck-site-hero-lead"
        ><span class="deck-site-clause-spaced">Fast,</span
        ><span class="deck-site-clause-spaced">local-first,</span
        ><span>and built for the AI era.</span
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
          ><span class="deck-shortcuts-label">Open</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd>←</kbd
            ><kbd>→</kbd
            ></span
          ><span class="deck-shortcuts-label">Select</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd>↩</kbd
            ></span
          ><span class="deck-shortcuts-label">Paste</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd>⇧</kbd
            ><kbd>↩</kbd
            ></span
          ><span class="deck-shortcuts-label">Plain text</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd class="deck-shortcuts-wide">Space</kbd
            ></span
          ><span class="deck-shortcuts-label">Preview</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd>⌘</kbd
            ><kbd class="deck-shortcuts-wide">1–9</kbd
            ></span
          ><span class="deck-shortcuts-label">Quick paste</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd>⌥</kbd
            ><kbd>Q</kbd
            ></span
          ><span class="deck-shortcuts-label">Queue</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd class="deck-shortcuts-wide">Tab</kbd
            ></span
          ><span class="deck-shortcuts-label">Filters</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd>/</kbd
            ></span
          ><span class="deck-shortcuts-label">Rules</span
          ></li
        ><li
          ><span class="deck-shortcuts-caps"
            ><kbd class="deck-shortcuts-wide">Esc</kbd
            ></span
          ><span class="deck-shortcuts-label">Back</span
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
        ><p class="deck-site-product-tagline">Native, privacy-first clipboard manager for macOS.</p
        ></div
      ><div class="deck-site-product-actions"
        ><button
          type="button"
          class="deck-site-button"
          title="brew install --cask yuzeguitarist/deck/deckclip"
          aria-label="Install with Homebrew: brew install --cask yuzeguitarist/deck/deckclip"
          ><span aria-live="polite">Install with Homebrew</span
          ></button
        ><a class="deck-site-button deck-site-primary" href="/download?start#install" rel="nofollow">Download<kbd class="deck-site-key">D</kbd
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
        ></span> <!-- -->stars on GitHub</p
    ><p>Free for personal and commercial use</p
    ><p>Featured by <a href="/assets/components/zedlike-template.html">Mac张</a> and <a href="/assets/components/zedlike-template.html">Ruan Yifeng’s Weekly</a
      ></p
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
        style="background-image: url(&quot;/assets/components/deckclip-media/ink-en-speed.png&quot;);"
      ></canvas
      ><div class="deck-section-heading-head  deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">Find any copy in seconds</h2
        ><p class="deck-section-heading-head-lead">Search and paste without breaking your flow.</p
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
              ><b>Instant search</b
              ><span class="deck-walkthrough-chapter-body">Pinpoint the exact item in a long history.</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>Quick paste</b
              ><span class="deck-walkthrough-chapter-body">Reach recent items without hunting through a list.</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>Paste queue</b
              ><span class="deck-walkthrough-chapter-body">Collect multiple snippets and paste them in order.</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>Rule filters</b
              ><span class="deck-walkthrough-chapter-body">Narrow results by app, type, or date.</span
              ></button
            ></li
          ></ol
        ><div class="deck-walkthrough-chapter-now" aria-hidden="true"
          ><p data-on="true">Pinpoint the exact item in a long history.</p
          ><p data-on="false">Reach recent items without hunting through a list.</p
          ><p data-on="false">Collect multiple snippets and paste them in order.</p
          ><p data-on="false">Narrow results by app, type, or date.</p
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
        style="background-image: url(&quot;/assets/components/deckclip-media/ink-en-smart.png&quot;);"
      ></canvas
      ><div class="deck-section-heading-head  deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">Understands what you copy</h2
        ><p class="deck-section-heading-head-lead">Recognizes content types and meaning locally to surface what matters.</p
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
              ><b>JWT decoding</b
              ><span class="deck-walkthrough-chapter-body">View decoded headers and payloads inline</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>Clean links</b
              ><span class="deck-walkthrough-chapter-body">Strips tracking parameters automatically</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>Image OCR</b
              ><span class="deck-walkthrough-chapter-body">Text inside screenshots is searchable</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>Code source</b
              ><span class="deck-walkthrough-chapter-body">Detects the language and keeps file and line</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>Inline math</b
              ><span class="deck-walkthrough-chapter-body">Evaluates expressions right on the card</span
              ></button
            ></li
          ></ol
        ><div class="deck-walkthrough-chapter-now" aria-hidden="true"
          ><p data-on="true">View decoded headers and payloads inline</p
          ><p data-on="false">Strips tracking parameters automatically</p
          ><p data-on="false">Text inside screenshots is searchable</p
          ><p data-on="false">Detects the language and keeps file and line</p
          ><p data-on="false">Evaluates expressions right on the card</p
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
        ><h3>Local semantic search</h3
        ><p>Find items by meaning without exact keywords, entirely on-device.</p
        ></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>Jump back to source</h3
        ><p>Preserves file paths and line numbers from major editors.</p
        ></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>Built-in AI</h3
        ><p>Ask or rewrite with cloud models or local Ollama.</p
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
        style="background-image: url(&quot;/assets/components/deckclip-media/ink-en-program.png&quot;);"
      ></canvas
      ><div class="deck-section-heading-head  deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">Built for terminals and AI tools</h2
        ><p class="deck-section-heading-head-lead">Give scripts and AI agents direct clipboard access via CLI and MCP.</p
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
              ><span class="deck-walkthrough-chapter-body">Read the latest item, with JSON output for scripts.</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>write</b
              ><span class="deck-walkthrough-chapter-body">Pipe command output into a tagged history item.</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>ai</b
              ><span class="deck-walkthrough-chapter-body">Transform clipboard text from the terminal with AI.</span
              ></button
            ></li
          ><li role="presentation"
            ><button type="button" role="tab" aria-selected="false"
              ><b>mcp</b
              ><span class="deck-walkthrough-chapter-body">Connect your clipboard to Claude, Cursor, or Codex.</span
              ></button
            ></li
          ></ol
        ><div class="deck-walkthrough-chapter-now" aria-hidden="true"
          ><p data-on="true">Read the latest item, with JSON output for scripts.</p
          ><p data-on="false">Pipe command output into a tagged history item.</p
          ><p data-on="false">Transform clipboard text from the terminal with AI.</p
          ><p data-on="false">Connect your clipboard to Claude, Cursor, or Codex.</p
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
        style="background-image: url(&quot;/assets/components/deckclip-media/ink-en-plugins.png&quot;);"
      ></canvas
      ><div class="deck-section-heading-head  deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">Rework text with script plugins</h2
        ><p class="deck-section-heading-head-lead">Sort, clean up and convert what you copy with small scripts.</p
        ><div class="deck-plugins-hero-actions"
          ><a class="deck-site-button" href="/plugins">View all plugins<span
              class="deck-plugins-symbol deck-plugins-sym-forward deck-plugins-chevron"
              aria-hidden="true"
            ></span
            ></a
          ><a class="deck-site-button" href="/assets/components/zedlike-template.html">Publish a plugin</a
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
            ><span class="deck-plugins-card-name">Hex to RGB</span
            ><span class="deck-plugins-downloads" aria-label="Downloads: 4"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>4</span
            ></span
          ><span class="deck-plugins-card-description">Turns hex colors such as #FF8800 or #FF880080 into rgb() or rgba(), leaving the rest of the text as it is</span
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
            ><span class="deck-plugins-card-name">Collapse Spaces</span
            ><span class="deck-plugins-downloads" aria-label="Downloads: 2"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>2</span
            ></span
          ><span class="deck-plugins-card-description">Turns each run of spaces and tabs into a single space and leaves line breaks as they are</span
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
            ><span class="deck-plugins-card-name">Capitalize Words</span
            ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">Makes the first letter of every word upper case and leaves the other letters as they are</span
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
            ><span class="deck-plugins-card-name">Convert to camelCase</span
            ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">Converts each line to camelCase, splitting words at spaces, hyphens, underscores and case changes</span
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
            ><span class="deck-plugins-card-name">Convert to kebab-case</span
            ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">Converts each line to kebab-case, splitting words at spaces, hyphens, underscores and case changes</span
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
            ><span class="deck-plugins-card-name">Convert to snake_case</span
            ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">Converts each line to snake_case, splitting words at spaces, hyphens, underscores and case changes</span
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
            ><span class="deck-plugins-card-name">Escape Newlines</span
            ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">Replaces each line break with a literal \\n, giving one line of text</span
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
            ><span class="deck-plugins-card-name">Full-Width to Half-Width</span
            ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">Turns full-width letters, digits, symbols and spaces into half-width ones, leaving Chinese punctuation alone</span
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
            ><span class="deck-plugins-card-name">Join Lines</span
            ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">Joins all lines into one with single spaces and skips empty lines, adding no space between Chinese or Japanese characters</span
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
            ><span class="deck-plugins-card-name">Lines to JSON Array</span
            ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">Turns each non-empty line, without the spaces around it, into a string in a JSON array</span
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
            ><span class="deck-plugins-card-name">Quote Lines</span
            ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">Adds &gt; to the start of every line to quote the text in Markdown or email</span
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
            ><span class="deck-plugins-card-name">Remove Invisible Characters</span
            ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
              ><span
                class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                aria-hidden="true"
              ></span>1</span
            ></span
          ><span class="deck-plugins-card-description">Removes zero-width characters, soft hyphens and direction marks, and turns no-break spaces into normal spaces</span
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
        style="background-image: url(&quot;/assets/components/deckclip-media/ink-en-privacy.png&quot;);"
      ></canvas
      ><div class="deck-section-heading-head  deck-rise" data-reveal=""
        ><h2 class="deck-section-heading-subtitle">Everything stays on your Mac</h2
        ><p class="deck-section-heading-head-lead">Local storage by default, never in the cloud. AI runs only when invoked.</p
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
        ><h3>Encrypted on disk</h3
        ><p>AES-256 local storage with optional Touch ID lock.</p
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
        ><h3>Direct local sync</h3
        ><p>End-to-end encrypted sync between your Macs, no relay server.</p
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
        ><h3>Zero telemetry by default</h3
        ><p>Analytics off unless opted in. Source available to inspect.</p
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
        ><h2 class="deck-section-heading-subtitle">Built for how you work</h2
        ></div
      ></div
    ><ul class="deck-highlights-grid4"
      ><li class="deck-highlights-cell deck-highlights-persona deck-rise" data-reveal=""
        ><a href="/use-cases#developers"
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
          ><h3>Developers</h3
          ><ul
            ><li>Regex search and language detection</li
            ><li>File and line preserved from editors</li
            ><li>CLI and MCP for scripts and AI</li
            ></ul
          ><span class="deck-highlights-more">For <span class="deck-highlights-tail">developers<span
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
        ><a href="/use-cases#designers"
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
          ><h3>Designers</h3
          ><ul
            ><li>Color values previewed as swatches</li
            ><li>Figma layer recognition and preview</li
            ><li>OCR search for text in images</li
            ></ul
          ><span class="deck-highlights-more">For <span class="deck-highlights-tail">designers<span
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
        ><a href="/use-cases#writers"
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
          ><h3>Writers</h3
          ><ul
            ><li>Reusable text templates</li
            ><li>One-step plain text paste</li
            ><li>Queue mode for quotes and references</li
            ></ul
          ><span class="deck-highlights-more">For <span class="deck-highlights-tail">writers<span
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
        ><a href="/use-cases#writers"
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
          ><h3>Researchers</h3
          ><ul
            ><li>LaTeX rendered in previews</li
            ><li>Local semantic search across notes</li
            ><li>All research kept on your machine</li
            ></ul
          ><span class="deck-highlights-more">For <span class="deck-highlights-tail">researchers<span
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
        ><h2 class="deck-section-heading-subtitle">Recent releases</h2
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
        ><time datetime="2026-10-21">October 21, 2026</time
        ><ul
          ><li>New signature: permissions need to be granted again</li
          ><li>⌘⇧V is no longer reserved</li
          ></ul
        ><a class="deck-highlights-more" href="/assets/components/zedlike-template.html"
          ><span>Release <span class="deck-highlights-tail">notes<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
              ></span
              ></span
            ></span
          ></a
        ><a class="deck-highlights-more" href="/changelog"
          ><span>All <span class="deck-highlights-tail">releases<span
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
        ><time datetime="2026-12-08">December 8, 2026</time
        ><ul
          ><li>A new AI chat window</li
          ><li>A new terminal interface</li
          ><li>Clipboard history in the terminal</li
          ></ul
        ><span class="deck-highlights-actions"
          ><a class="deck-site-button deck-site-primary" href="/download?start#install" rel="nofollow">Download<!-- --> <!-- -->v1.4.7</a
          ><a class="deck-highlights-more" href="/assets/components/zedlike-template.html"
            ><span>Release <span class="deck-highlights-tail">notes<span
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
          ><span class="deck-highlights-version">Next release</span
          ></div
        ><p>In development. Watch on GitHub or follow the RSS feed.</p
        ><span class="deck-highlights-links"
          ><a class="deck-highlights-more" href="/assets/components/zedlike-template.html"
            ><span>Watch on <span class="deck-highlights-tail">GitHub<span
                  class="deck-icon-symbol"
                  data-sym="arrow-up-right"
                  aria-hidden="true"
                  style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
                ></span
                ></span
              ></span
            ></a
          ><a class="deck-highlights-more" href="/assets/components/zedlike-template.html"
            ><span>Release <span class="deck-highlights-tail">feed<span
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
      ><h2 class="deck-section-heading-subtitle">Download ZedLike</h2
      ></div
    ><p class="deck-site-hero-lead"
      ><span class="deck-site-clause-spaced">Free.</span
      ><span class="deck-site-clause-spaced">macOS 14 or later,</span
      ><span>Apple silicon and Intel.</span
      ></p
    ><div class="deck-site-closing-actions"
      ><button
        type="button"
        class="deck-site-button"
        title="brew install --cask yuzeguitarist/deck/deckclip"
        aria-label="Install with Homebrew: brew install --cask yuzeguitarist/deck/deckclip"
        ><span aria-live="polite">Install with Homebrew</span
        ></button
      ><a class="deck-site-button deck-site-primary" href="/download?start#install" rel="nofollow">Download<kbd class="deck-site-key">D</kbd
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
  "/about": {
    locale: "en",
    title: "About — ZedLike",
    description: "The story, mission, and values behind ZedLike — a native, privacy-first clipboard manager built for macOS power users.",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">About ZedLike</h1></div></div
    ><p class="deck-section-heading-hero-lead"
      >Built for anyone whose work lives in the clipboard — native speed, clear workflow, privacy by default.</p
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
    ><h2>My Story</h2
    ><div class="deck-feature-row-body deck-feature-row-story"
      ><p
        >ZedLike is made by <a href="/assets/components/zedlike-template.html" rel="noopener">Yuze Pan</a>. I have always believed that good software should feel as natural as the system itself, there the moment you need it and quiet while you focus.</p
      ><p
        >The clipboard is one of the most used parts of the Mac. The text, images, links and code that pass through it every day should be kept safe and easy to find whenever you need them.</p
      ><p
        >ZedLike began as a small tool I wrote for myself. Through real, everyday use it grew into what it is today, and into the daily work of more and more people.</p
      ><p
        >I want ZedLike to be the most trusted clipboard on the Mac. Fast, perceptive, and respectful of your privacy. This is work I intend to keep doing for a long time.</p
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
        ><h2 class="deck-section-heading-subtitle">My Values</h2></div
      ></div
    ><ul class="deck-highlights-grid4"
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>Privacy</h3
        ><p
          >Privacy is a fundamental human right. ZedLike is built on it from the start: your data stays on your device, and it stays yours.</p
        ></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>Design</h3
        ><p
          >We follow the design language of macOS to make ZedLike truly native, as if it had always been part of your Mac.</p
        ></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>Craft</h3
        ><p
          >We sweat the details. From the architecture underneath to every interaction on top, everything is considered and reconsidered until it holds up over time.</p
        ></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>Performance</h3
        ><p
          >Speed is what a clipboard tool lives on. ZedLike is built for it: opening, searching and pasting happen in an instant.</p
        ></li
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
    ><h2>Copyright &amp; Source</h2
    ><div class="deck-feature-row-body"
      ><p
        >ZedLike’s source code is available under the ZedLike License, based on PolyForm Strict 1.0.0 with additional terms. The official app is free to use, including at work, under its End User License Agreement.</p
      ><p class="deck-feature-row-actions"
        ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
          >View on GitHub<span
            class="deck-icon-symbol"
            data-sym="arrow-up-right"
            aria-hidden="true"
            style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
          ></span></a
        ><a class="deck-site-button" href="/license">License</a
        ><a class="deck-site-button" href="/eula">End User License Agreement</a></p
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
    ><div class="deck-section-heading-dim"><h2 class="deck-section-heading-subtitle">Download ZedLike</h2></div
    ><p class="deck-site-hero-lead"
      ><span class="deck-site-clause-spaced">Free.</span
      ><span class="deck-site-clause-spaced">macOS 14 or later,</span><span>Apple silicon and Intel.</span></p
    ><div class="deck-site-closing-actions"
      ><button
        type="button"
        class="deck-site-button"
        title="brew install --cask yuzeguitarist/deck/deckclip"
        aria-label="Install with Homebrew: brew install --cask yuzeguitarist/deck/deckclip"
        ><span aria-live="polite">Install with Homebrew</span></button
      ><a class="deck-site-button deck-site-primary" href="/download?start#install" rel="nofollow"
        >Download<kbd class="deck-site-key">D</kbd></a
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
  "/changelog": {
    locale: "en",
    title: "Changelog — ZedLike",
    description: "Every ZedLike release and what changed in it.",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">Changelog</h1></div></div
    ><p class="deck-subpage-facts"
      ><span
        >v1.4.7<!-- --> · <!-- -->December 8, 2026</span
      ><span>43 releases</span></p
    ><p class="deck-subpage-small"
      ><a href="/assets/components/zedlike-template.html">Watch on GitHub</a
      ><a href="/assets/components/zedlike-template.html">Release feed</a></p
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
    ><nav class="deck-changelog-side" aria-label="Versions"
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
      ><p class="deck-changelog-series">1.4.0 – 1.4.7 · 8 releases</p
      ><article id="v1.4.7" class="deck-changelog-card"
        ><header class="deck-changelog-head"
          ><span class="deck-changelog-title"
            ><span class="deck-changelog-node deck-changelog-latest" aria-hidden="true"></span
            ><h2 class="deck-changelog-version"><a href="#v1.4.7">1.4.7</a></h2
            ><span class="deck-changelog-name">Cōnsonāns</span></span
          ><time datetime="2026-12-08">December 8, 2026</time
          ><span class="deck-changelog-actions"
            ><button
              type="button"
              class="deck-site-button deck-site-primary"
              data-download="/assets/components/zedlike-template.html"
              >Download</button
            ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
              >GitHub<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
              ></span></a></span></header
        ><div class="deck-changelog-notes"
          ><h3>New</h3
          ><ul
            ><li
              ><strong>A new AI chat window</strong> (<a
                href="/assets/components/zedlike-template.html"
                >#197</a
              >)<br />Press ⌥⇧Space to open it. The redesigned window can be moved and resized freely, and responses can be pasted directly into the app you’re using. It uses Liquid Glass on macOS 26 and later.</li
            ><li
              ><strong>A new terminal interface</strong><br />Run <code>deckclip</code> to chat with the AI in the terminal. Accounts, models and chats are shared with ZedLike. Type @ to mention a clipboard item and ! to run a command.</li
            ><li
              ><strong>Clipboard history in the terminal</strong><br />Use <code>deckclip</code> to search, choose, copy and convert items, set tags, and print new items as they are copied.</li
            ><li
              ><strong>AI in scripts</strong><br /><code>deckclip -p</code> prints the response and exits, for example <code>git diff | deckclip -p "Write a commit message"</code>.</li
            ><li
              ><strong>Use the AI subscription you have</strong><br />In addition to ChatGPT, you can now connect Claude, Cursor and Gemini subscriptions, and use OpenRouter. A ring next to Claude, ChatGPT and Gemini accounts shows how much of the subscription is used.</li
            ><li
              ><strong>Attachments and folders</strong><br />Add files, PDF and Word documents, images and folders to a chat. The AI can search and read the files in a folder, but not change them.</li
            ><li
              ><strong>More the AI can do</strong><br />Organize tags and titles, set up the paste queue, and use templates and text transforms, even for many items at once.</li
            ><li
              ><strong>A new settings window</strong><br />A clearer layout, and you can search for settings. It uses Liquid Glass on macOS 26 and later.</li
            ><li
              ><strong>Plugin store</strong><br />Browse, install and publish script plugins at the ZedLike plugin store.</li
            ></ul
          ><h3>Improved</h3
          ><ul
            ><li
              ><strong>Fewer questions</strong><br />By default, the AI asks only before actions that can’t be undone. You can change this in Settings › AI Assistant. If a chat contains private content, it also asks before opening an unknown address.</li
            ><li
              ><strong>Other AI services</strong><br />OpenAI-compatible services now have an account of their own. You can use one beside the OpenAI API, without changing your OpenAI key and address.</li
            ><li
              ><strong>A clearer interface</strong> (<a
                href="/assets/components/zedlike-template.html"
                >#200</a
              >)<br />Menus, popups and cards are easier to read over any background. Text on cards in the horizontal panel is larger.</li
            ><li
              ><strong>Better performance</strong><br />Opening the panel, filtering and searching are smoother. Searching in Chinese is faster, and ZedLike uses less memory after the panel is closed.</li
            ><li
              ><strong>Previews of long content</strong><br />Code with millions of characters appears immediately. Markdown previews support up to 1 million characters.</li
            ><li
              ><strong>More reliable clipboard history</strong><br />If the search index is damaged, your history is no longer restored from an older backup.</li
            ><li
              ><strong>Text transforms</strong><br />Formatting JSON keeps the order of keys and the way numbers are written. Base64 decoding supports more formats. Sorting lines ignores case and accents.</li
            ></ul
          ><h3>Fixed</h3
          ><ul
            ><li
              ><strong>Mouse wheel</strong> (<a href="/assets/components/zedlike-template.html"
                >#199</a
              > <a href="/assets/components/zedlike-template.html">#213</a>)<br />Fixes an issue in the horizontal panel where scrolling went in the opposite direction or moved only a short distance.</li
            ><li
              ><strong>Large screenshots</strong> (<a href="/assets/components/zedlike-template.html"
                >#206</a
              >)<br />Fixes an issue where images from Snapzy and similar apps might not be saved to the history.</li
            ><li
              ><strong>Excel cells</strong> (<a href="/assets/components/zedlike-template.html"
                >#202</a
              >)<br />Fixes an issue where cells from the history were pasted as an image. Cells copied after the update keep their original format.</li
            ><li
              ><strong>Clean links</strong> (<a href="/assets/components/zedlike-template.html"
                >#210</a
              >)<br />Fixes an issue where useful parameters such as from were removed from links.</li
            ><li
              ><strong>Cursor Assistant</strong><br />Fixes issues where the list didn’t appear next to the insertion point, including with multiple displays and in web and Electron apps. The list also has a new look.</li
            ><li
              ><strong>Paste queue</strong><br />Fixes issues where the floating window didn’t show your custom Sequential Paste shortcut and couldn’t be moved.</li
            ><li
              ><strong>Orbit</strong><br />Fixes an issue where ZedLike kept network port 53129 open when Orbit wasn’t running. The port is now open only while Orbit runs, and only to this Mac.</li
            ><li
              ><strong>Survey card</strong> (<a href="/assets/components/zedlike-template.html"
                >#211</a
              >)<br />Fixes an issue where the card came back after it was removed.</li
            ><li
              ><strong>Markdown previews</strong><br />Fixes an issue where ZedLike might stop responding while previewing some Markdown content.</li
            ><li
              ><strong>Dragging text</strong><br />Fixes an issue where plain text dragged to the Finder might be saved as a JSON file.</li
            ><li
              ><strong>LAN sharing</strong><br />Fixes an issue where connecting to an IP address might never finish.</li
            ><li><strong>Strip Markdown</strong><br />Fixes an issue where long text could time out.</li></ul
          ></div
        ></article
      ><article id="v1.4.6" class="deck-changelog-card"
        ><header class="deck-changelog-head"
          ><span class="deck-changelog-title"
            ><span class="deck-changelog-node " aria-hidden="true"></span
            ><h2 class="deck-changelog-version"><a href="#v1.4.6">1.4.6</a></h2
            ><span class="deck-changelog-name">Restitūtus</span></span
          ><time datetime="2026-10-21">October 21, 2026</time
          ><span class="deck-changelog-actions"
            ><button
              type="button"
              class="deck-site-button deck-site-primary"
              data-download="/assets/components/zedlike-template.html"
              >Download</button
            ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
              >GitHub<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
              ></span></a></span></header
        ><div class="deck-changelog-notes"
          ><h3>Read before updating</h3
          ><ul
            ><li
              ><strong>New signature: permissions need to be granted again</strong><br />ZedLike is now signed with a Developer ID certificate and notarized by Apple, so macOS no longer blocks it after download. Because the signature changed, macOS treats it as a new app:<ul
                ><li
                  >In System Settings › Privacy &amp; Security › Accessibility, select the old ZedLike entry, click “−” to remove it, then add ZedLike again and turn it on.</li
                ><li
                  >If a keychain prompt appears on first launch, enter your login password and choose “Always Allow”. Denying it makes encrypted history temporarily unreadable (nothing is lost; allow it again to recover).</li
                ><li>Orbit needs to be authorized again in the same way.</li></ul
              ></li
            ></ul
          ><h3>New</h3
          ><ul
            ><li
              ><strong>⌘⇧V is no longer reserved</strong> (<a
                href="/assets/components/zedlike-template.html"
                >#186</a
              > <a href="/assets/components/zedlike-template.html">#184</a> <a href="/assets/components/zedlike-template.html">#169</a> <a href="/assets/components/zedlike-template.html">#130</a>)<br />The Queue Mode “Sequential Paste” shortcut can now be changed or cleared in the Queue Mode settings, which frees ⌘⇧V for showing and hiding ZedLike. New installs use ⌘⇧V to open ZedLike and ⌃⌘V for sequential paste; existing installs keep their current shortcuts.</li
            ><li
              ><strong>Translations, fully refreshed</strong><br />Every string is now translated into German, English, French, Japanese, Korean, and Traditional Chinese, and polished to match Apple terminology and tone: shorter, more natural, and less likely to crowd the layout. Traditional Chinese now uses Taiwan vocabulary.</li
            ><li><strong>Ready for macOS 27</strong><br />Built with Xcode 27 and the macOS 27 SDK.</li></ul
          ><h3>Fixed</h3
          ><ul
            ><li
              ><strong>Copies from iPhone are now recorded</strong> (<a
                href="/assets/components/zedlike-template.html"
                >#173</a
              >)<br />macOS marks every Universal Clipboard item from iPhone or iPad as excluded from history, so ZedLike skipped them. ZedLike now records these items, while content marked as private (such as passwords) is still skipped.</li
            ><li
              ><strong>Universal Clipboard stability</strong><br />ZedLike now detects unresolved remote Universal Clipboard generations and avoids synchronous pasteboard reads while macOS is still fetching the payload.</li
            ><li
              ><strong>Safer paste shortcuts</strong><br />Panel paste, link-preview paste, and typing-paste paths now avoid unresolved remote clipboard payloads instead of blocking the UI.</li
            ><li
              ><strong>History order scrambled</strong> (<a
                href="/assets/components/zedlike-template.html"
                >#196</a
              >)<br />After jumping to the end of the list with ⌃E, or jumping while searching, older items could appear as the newest page and mix with new copies.</li
            ><li
              ><strong>Survey card kept coming back</strong> (<a
                href="/assets/components/zedlike-template.html"
                >#196</a
              >)<br />The survey card no longer reappears after you close it or open the survey.</li
            ><li
              ><strong>Back / Forward and both ⌘ keys no longer trigger ZedLike</strong> (<a
                href="/assets/components/zedlike-template.html"
                >#193</a
              >)<br />⌘[ / ⌘] navigation in Finder or Safari (including mouse-button macros) and pressing both ⌘ keys together are no longer treated as a double-tap of ⌘.</li
            ><li
              ><strong>Paste import only kept titles</strong> (<a
                href="/assets/components/zedlike-template.html"
                >#192</a
              >)<br />Importing from Paste now reads content stored outside its database, so item text is no longer lost.</li
            ><li
              ><strong>Wrong source for screenshots</strong> (<a
                href="/assets/components/zedlike-template.html"
                >#189</a
              >)<br />Images captured with Snipaste, PixPin, CleanShot, Shottr, iShot, Xnip, and similar tools are now attributed to the app you were using before the screenshot.</li
            ><li
              ><strong>Oversized screenshots</strong> (<a
                href="/assets/components/zedlike-template.html"
                >#176</a
              >)<br />Uncompressed TIFF and BMP images are now saved losslessly as PNG, so a single screenshot no longer takes tens of megabytes.</li
            ><li
              ><strong>Template library showed only 5 items</strong> (<a
                href="/assets/components/zedlike-template.html"
                >#138</a
              >)<br />Trigger words now show every item in a template library, and you can scroll with the arrow keys.</li
            ><li
              ><strong><code>deckclip paste N</code> required the panel</strong> (<a
                href="/assets/components/zedlike-template.html"
                >#185</a
              >)<br /><code>deckclip paste N</code> now works with recent history even if the panel has never been opened.</li
            ><li
              ><strong>Orbit clipboard ring didn’t paste</strong> (<a
                href="/assets/components/zedlike-template.html"
                >#166</a
              >)<br />Releasing the trigger key in the clipboard ring now pastes the selected item into the app you came from. If Orbit is already installed, move it from Applications to the Trash, then install it again from the Orbit page in ZedLike settings.</li
            ></ul
          ></div
        ></article
      ><article id="v1.4.5" class="deck-changelog-card"
        ><header class="deck-changelog-head"
          ><span class="deck-changelog-title"
            ><span class="deck-changelog-node " aria-hidden="true"></span
            ><h2 class="deck-changelog-version"><a href="#v1.4.5">1.4.5</a></h2
            ><span class="deck-changelog-name">Intermicāns</span></span
          ><time datetime="2026-05-09">May 9, 2026</time
          ><span class="deck-changelog-actions"
            ><button
              type="button"
              class="deck-site-button deck-site-primary"
              data-download="/assets/components/zedlike-template.html"
              >Download</button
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
              >Clipboard capture now rides the private pboard/XPC invalidation path: <code>invalidate-cache</code> / <code>invalidate-entries</code> wake ZedLike immediately, while polling becomes a sparse health check and safety fallback.</li
            ><li
              >A new ZedLike SQLite Benchmark suite exposed the FTS5 <code>bm25 + timestamp</code> full-sort trap; search now uses bounded <code>rowid DESC</code> candidates plus table-side filtering/sorting. On the 25k-row medium benchmark, the worst multi-condition search dropped from <strong>43.1s to 154.6ms</strong> (<strong>278.6x</strong>) with <strong>5/5 timeouts eliminated</strong>, and the full run fell from <strong>51.7s to 8.7s</strong>.</li
            ><li
              >Stronger replay protection and verification ordering, plus larger socket reads for big frames.</li
            ><li
              ><code>deckclip mcp serve</code> now exits if no MCP initialize request arrives, while <code>mcp doctor</code> reports running bridge processes and <code>mcp cleanup</code> can clear likely idle instances.</li
            ><li
              >Faster copy/cut detection with near-immediate sound and menu-bar feedback; successful <code>Cmd+C</code> copies inside the ZedLike panel now play the same feedback sound immediately.</li
            ><li
              >Reliable <code>reasoning_content</code> persistence and playback across turns and tool calls.</li
            ><li
              ><strong>IDE Source Anchor 支持 Sublime Text / Zed</strong><br />IDE Source Anchor now covers Sublime Text and Zed by reading Sublime session state and Zed <code>zed-metadata</code>, so copied code can jump back to the original file and line.</li
            ><li
              >Code preview now uses lightweight single-pass token scanning with caching, highlighting strings, comments, keywords, functions, types, properties, numbers, and other common semantics, while reducing the overhead of multiple rounds of regex scanning.</li
            ><li
              >Trace-driven hot-path work reduces main-thread menu construction, Markdown detection, and long-text checking overhead.</li
            ><li
              >Panel presentation now uses a more natural edge-aligned slide path, with tighter horizontal ambient-bar/card spacing to reduce bottom clipping and empty-space feel.</li
            ><li
              >Long-text previews now avoid eager full-document TextKit/CoreText layout and coalesce geometry-driven relayouts, preventing runaway memory growth and menu-bar unresponsiveness on very large text.</li
            ><li
              >Image preview and list thumbnail loading now run at utility priority, avoiding priority-inversion Hang Risk reports when high-priority UI tasks wait on default-priority ImageIO workers.</li
            ><li
              >After image-heavy panel sessions, hiding the panel now releases the hidden SwiftUI tree plus image thumbnails, large preview images, PDF thumbnails, and link-preview artwork caches. Everything is rebuilt at the same quality on the next open, without feature cuts.</li
            ><li
              >Image paste and drag compatibility is improved for Claude Code terminal workflows and Jianying screenshot imports: ZedLike now selects the safer paste shortcut per target host and exports image drags through ZedLike-managed temporary file representations.</li
            ><li
              ><code>PreviewCPU.trace</code> / <code>aitrace</code> guided a multi-file preview fix: ZedLike now lazily builds file entries from the horizontal viewport instead of rendering hundreds of file chips and icons at once.</li
            ><li
              >Recovery backups are more reliable across delete-all flows, security-mode toggles, FTS/vector indexes, and external Blob references.</li
            ></ul
          ><h3>Improvements</h3
          ><ul
            ><li
              >Added a standalone SQLite benchmark that mirrors ZedLike’s real table, composite indexes, FTS5 trigram setup, triggers, WAL/PRAGMAs, lightweight list projection, and startup / panel / search / write / maintenance scenarios. Results are emitted as JSON + CSV with <code>EXPLAIN QUERY PLAN</code>, index/full-scan/temp-B-tree flags, timeouts, throughput, and DB/WAL/Blob storage snapshots. The medium scale uses 25,000 mixed text/code/URL/image/file/rich-text rows and can drive read paths through 36 read-only connections, so database changes are now measured instead of guessed.</li
            ><li
              >FTS5 search no longer fully scores and temp-sorts large match sets with <code>ORDER BY bm25(ClipboardHistory_fts), timestamp DESC, id DESC</code>. Plain searches now pull bounded <code>rowid DESC LIMIT</code> results directly from the virtual table; filtered searches materialize a finite FTS candidate set and then let <code>ClipboardHistory</code> indexes handle type/tag filtering and recency ordering. On the medium benchmark, keyword search improved <strong>1105.0ms → 60.0ms (18.4x)</strong>, date-filtered search <strong>1125.4ms → 85.8ms (13.1x)</strong>, type-filtered search <strong>452.6ms → 111.8ms (4.0x)</strong>, app-filtered search <strong>825.2ms → 169.5ms (4.9x)</strong>, and the worst multi-condition combo <strong>43086.4ms → 154.6ms (278.6x)</strong>. This cuts temp B-trees, long CPU spins, and read-contention energy at the same time.</li
            ><li
              ><strong>私有 pboard/XPC Invalidation Bridge</strong><br />Added a runtime pboard/XPC invalidation bridge: ZedLike connects to <code>com.apple.pasteboard.1</code>, performs <code>create</code> / <code>get-counts</code> / <code>refresh-cache</code>, and wakes the existing capture pipeline as soon as private invalidation pushes arrive.</li
            ><li
              >Once the private event path is validated in the active GUI session, polling is downgraded to a 30s sparse watchdog, preserving responsiveness while cutting idle wakeups.</li
            ><li
              >Read buffer raised from 8KiB to 64KiB (aligned with core) to reduce syscall overhead for large payloads.</li
            ><li
              >Chat stream frames deserialize once at the protocol layer instead of round-tripping through generic JSON values.</li
            ><li
              ><code>deckclip mcp serve</code> now exits if no MCP <code>initialize</code> request arrives within 60 seconds, preventing stale stdio bridge processes after host startup/handshake failures. Initialized sessions are not interrupted by a generic idle timeout, and the guard can be disabled with <code>DECKCLIP_MCP_INITIALIZE_TIMEOUT_SECONDS=0</code>.</li
            ><li
              ><strong>ZedLike MCP doctor / cleanup</strong><br /><code>deckclip mcp doctor</code> now reports running <code>deckclip mcp serve</code> processes with count, PID, PPID, parent process, elapsed time, and command. <code>deckclip mcp cleanup --dry-run --idle-hours &lt;hours&gt;</code> previews cleanup candidates before removing likely idle bridge processes.</li
            ><li
              >Prefers pboard/XPC invalidation events; before validation, after disconnects, or during system lifecycle transitions, ZedLike automatically falls back to adaptive polling plus short copy-shortcut probes.</li
            ><li
              >After the pboard/XPC path is first validated, ZedLike keeps a 120-second warmup window with 5-second health checks before relaxing to the 30-second sparse watchdog, preventing premature low-frequency checks if delivery silently stops after the first event.</li
            ><li
              >Resubscribe work is coalesced for paired <code>invalidate-cache</code> / <code>invalidate-entries</code> pushes: same-generation refreshes are skipped, in-flight requests record a pending generation, and only genuinely newer generations trigger a follow-up refresh.</li
            ><li
              >Markdown table-separator and horizontal-rule checks now use lightweight character scans instead of hot regex/string-replacement paths.</li
            ><li
              >Long-text preview disables automatic data/spell/grammar/text replacement checks while keeping Cmd+F, avoiding DataDetectors string-folding work on the UI path.</li
            ><li
              >Large image decoding in <code>PreviewOverlayView</code> and list thumbnail work in <code>ClipItemRowView</code> now use utility QoS; the existing downsample/cache/fallback behavior is unchanged, with only task priority adjusted to reduce QoS inversion noise in Instruments Hang Risk.</li
            ><li
              >ImageIO paths for card thumbnails, list/preview thumbnails, and write-time preview generation now use local autorelease pools and disable source-level caching while preserving immediate downsampling plus the existing size/format fallbacks, reducing transient object and dirty-page retention after large image decodes.</li
            ><li
              >Once the panel remains hidden, ZedLike unloads the hidden <code>NSHostingView&lt;DeckContentView&gt;</code> and clears rebuildable <code>CGImage</code> / <code>NSImage</code> visual caches, including card thumbnails, large preview images, PDF first-page thumbnails, base64 image thumbnails, and Link Preview favicon/hero images. The next panel open reloads them through the same behavior path.</li
            ><li
              >For copied batches with dozens or hundreds of files, the space preview keeps exact counts and next/previous navigation; the switcher now uses a viewport-driven <code>LazyHStack</code> so only horizontally visible file chips are instantiated, while arrow navigation only scrolls the selected file into view instead of defining the render window.</li
            ><li
              >Frequently used context-menu labels are cached to avoid repeated bundle localization lookups during <code>ClipItemCardView</code> menu construction.</li
            ><li
              ><code>aitrace</code> evidence from <code>DeckGPU.trace</code>, <code>DeckLaunch&amp;Pannel.trace</code>, <code>DeckOpenPannelDisk.trace</code>, and <code>SwiftAnimation.trace</code> guided a focused panel hot-path pass: phone detection now caches results and uses precompiled regexes, template-library menus read lightweight library metadata only, script-plugin scanning is warmed off the interaction path, and <code>deck://paste</code> query lookup is indexed once, preserving behavior while reducing CPU and I/O churn during panel opening, animation, and context-menu construction.</li
            ><li
              >Panel content now slides inside a transparent animation host, preserving the visible screen inset in both horizontal and vertical layouts while allowing the rounded panel to enter and leave as a complete surface. Durations and cubic timing curves were tightened for a snappier feel. The horizontal ambient bar is also shorter and closer to the cards, with a small card-size compensation to keep the bottom area visually compact.</li
            ><li
              >Horizontal cards now use a subtler outer shadow that preserves the header background hierarchy; queue-mode horizontal cards now show a yellow <code>#number</code> marker in the top-right instead of a bright circular badge, while vertical cards remain unchanged.</li
            ><li
              >The <code>Search Clipboard</code> field now uses a lighter translucent recessed fill, with a gray stroke in Light Mode, a white stroke in Dark Mode, and restrained inner light/shade transitions so the search area sits subtly below the Liquid Glass surface without a heavy focus ring.</li
            ><li
              >Horizontal card deletion now uses a two-stage exit: the card content blurs, fades, and scales down first, then its slot collapses so neighboring cards slide into place naturally. Vertical layout keeps the existing behavior.</li
            ><li
              ><code>aitrace</code> evidence from <code>DeckUIMonitorTrace.trace</code>, <code>DeckURLNet.trace</code>, and <code>TimeProfile.trace</code> drove a low-regression energy pass: <code>MultipeerService</code> now lazily creates <code>MCSession</code> only for real connect/invite/send paths and releases only the idle session (not the advertiser/browser), cutting persistent <code>MultipeerConnectivity</code> send/recv worker cost; copy feedback releases <code>AVAudioPlayer</code> after playback so AudioSession workers do not stay resident; LAN-send and script-plugin menus use lightweight snapshots to reduce SwiftUI fanout; <code>SmartTextService</code> JWT detection now uses a single-pass byte scanner instead of heavier regex work; and the change was backed by a new minimal LAN lifecycle regression test plus the existing Multipeer stress experiment to confirm idle session release does not reintroduce discovery-object churn.</li
            ><li
              ><code>DeckCPU.trace</code> / <code>aitrace 0.2.0</code> showed that the low real CPU utilization mostly came from thread waits plus short main-thread SwiftUI diff/layout bursts, while the safe code-level wins were <code>SearchService.exactSearchIds</code> spending time in Swift <code>Substring</code> indexing and <code>SmartTextService.detectMarkdownSignals</code> entering split/regex work for plain text. Exact-search ID ordering now uses <code>NSString.range(of:options:)</code> for case/diacritic-insensitive existence checks, avoiding Swift <code>Range&lt;String.Index&gt;</code> construction when highlight ranges are not needed; Markdown detection now exits early when no Markdown syntax marker exists, keeping plain text out of line-splitting and regex paths. Functionality, ordering, match semantics, and Markdown capabilities remain unchanged.</li
            ><li
              ><strong>IDE Source Anchor：Sublime Text 与 Zed</strong><br />Sublime Text copies now resolve selected sheet/selection from <code>Auto Save Session.sublime_session</code> / <code>Session.sublime_session</code>; Zed copies parse private <code>zed-metadata</code> (<code
                >file_path</code
              > plus 0-based <code>line_range</code>) and persist it as ZedLike <code>source_anchor</code>.</li
            ><li
              >Source Anchor opening prefers the matching IDE CLI (<code>subl</code> / <code>zed</code>) with URL/system-open fallbacks, letting preview clicks return to the original source line.</li
            ><li
              >Replaced the old keyword/string/number/comment regex passes with a lightweight capture-style scanner: comments and strings are isolated first, then language-aware passes color declarations, calls, types, properties, JSON/YAML keys, HTML/XML tags/attributes, Shell variables, and common structural tokens.</li
            ><li
              >The iOS shortcut still exposes only “Upload Clipboard” and “Download Clipboard”, but uploads no longer repeatedly coerce and count clipboard item types on the iPhone. All uploads use the binary endpoint, with the Mac classifying text, images, and files, reducing Shortcuts overhead and frame-stream interruptions during file transfers.</li
            ><li
              >The Mac now responds to iOS uploads as soon as the database insert succeeds; panel refresh, last-sync time, paste, and iCloud sync finish in the background. Non-multipart file uploads prefer moving the temporary upload file instead of copying it again, reducing large-file latency.</li
            ><li
              >Download lookup now stops as soon as a pullable row is found instead of mapping a full 500-row batch first, reducing decryption and object-construction work for large histories or security mode.</li
            ></ul
          ><h3>Fixes</h3
          ><ul
            ><li
              >The private clipboard bridge now handles lock screen, display sleep, system sleep, wake, and pboard daemon lifecycle transitions with suspend / resume / bootstrap; <code>connection invalid</code> is treated as a graceful retry path after cleaning stale uuid/connection state.</li
            ><li
              >After wake, if <code>refresh-cache</code> rejects a stale <code>change</code> token with <code>com.apple.pboard.error = -22</code>, ZedLike now keeps the successful <code>get-counts</code> subscription and retries <code>refresh-cache</code> once without the stale token instead of degrading the bridge.</li
            ><li
              >Fixed a resubscribe race where <code>get-counts</code> could advance to a newer generation while a following <code>refresh-cache</code> returned stale metadata; ZedLike now treats generation as the ordering signal and ignores backward pboard state updates.</li
            ><li
              >The watchdog no longer kills the private event bridge after a single missed change; it first performs fallback polling and requests <code>get-counts</code> / <code>refresh-cache</code> resubscription, only restarting after repeated misses.</li
            ><li
              ><code>invalidate-cache</code>, <code>invalidate-entries</code>, and <code>flush-entries</code> now flow through one private event callback; Swift validates delivery, switches to event-driven mode, and triggers capture after debounce-confirmed changeCount movement.</li
            ><li
              >Private event debounce now uses a bounded 12ms / 35ms / 75ms event-triggered settle window instead of a single 12ms sample, giving <code>NSPasteboard.changeCount</code> time to catch up after wake, promised metadata, or daemon churn without returning to steady high-frequency polling.</li
            ><li
              >Receiving a pboard event alone no longer validates the private bridge; debounce must prove that the event maps to an effective <code>changeCount</code> movement. If three real changes during probing are captured only by fallback polling, ZedLike disables the private bridge and stays on normal adaptive polling so older macOS versions or incompatible protocol behavior cannot fall into a 30-second fallback path.</li
            ><li
              >Nonces map to timestamps with time-window eviction; overflow trims oldest entries instead of clearing the cache, closing a replay window.</li
            ><li
              >Nonces are recorded only after HMAC verification so bogus requests cannot fill the replay cache.</li
            ><li
              >Sound and status feedback fire as soon as a clipboard change is confirmed, not after parsing, rules, or persistence.</li
            ><li
              ><code>Cmd+C</code> inside the ZedLike panel now triggers local copy feedback immediately after a successful copy, so ZedLike-owned pasteboard writes no longer produce an update-only response with no sound.</li
            ><li
              >Shortcuts/AppIntent and Orbit CLI bridge paste paths now explicitly discard the <code>ClipboardService.paste(...)</code> return value, clearing Swift <code>MainActor.run</code> unused-result warnings.</li
            ><li
              >Accumulates <code>reasoning_content</code> from streaming and non-streaming replies, persists it on assistant messages, and sends it back to the API verbatim to avoid thinking-mode HTTP 400s.</li
            ><li
              >Assistant messages that include <code>tool_calls</code> also carry <code>reasoning_content</code> on outbound API calls for multi-turn tool use.</li
            ><li
              >YAML with stronger structured-data evidence is no longer misclassified as Markdown because of <code>---</code> or list-like weak Markdown signals.</li
            ><li
              >Fixed runaway memory growth in long-text previews where clip-view geometry changes repeatedly drove full <code>prewarmScrollableLayout</code>, <code>ensureLayout</code>, and <code>usedRect</code> work, expanding TextKit/CoreText caches and physical footprint. Very large text now uses guarded non-contiguous lazy layout.</li
            ><li
              >Exact search now uses literal matching with newest-copied results first, preventing FTS relevance or title boosting from surfacing older equal matches; equal-score fuzzy hits also keep a stable score-first, recency-tiebreak order.</li
            ><li
              >Deleting a custom tag now moves its items back to the ungrouped state instead of deleting clipboard records, external blobs, or synced data. This also fixes no-keyword rule-filter pagination truncation, stale AI Chat streams clearing newer state, and direct paste firing before the panel fully dismisses.</li
            ><li
              >Fixed security-mode migration failures after creating a recovery backup, deleting all items, restoring the backup, and enabling security mode.</li
            ><li
              >Storage is reinitialized even after failed recovery-restore attempts so disconnected SQL handles do not linger until restart.</li
            ><li
              >Database and <code>Blobs</code> recovery snapshots are committed as a pair; backups are skipped when referenced external Blob files are already missing.</li
            ><li
              >FTS is rebuilt after recovery restore, and stale FTS/vec triggers are cleaned around delete-all and security-migration paths with failure recovery.</li
            ><li
              >Stale <code>blob_path</code> references from legacy DB-only backups are cleared after restore or during security migration to stop repeated missing-Blob warnings.</li
            ><li
              >ZedLike-owned sources such as iOS Sync, ZedLike WLAN, and LAN Sharing now use the ZedLike app icon instead of falling back to a blank or generic document icon across rows, cards, and preview metadata.</li
            ><li
              >Fixed Claude Code image paste in Ghostty when the window title does not contain <code>Claude Code</code> and only shows a title like <code>jerry · 838ff463-eae1-45</code>: ZedLike now matches the Claude Code session-id prefix against <code>~/.claude/session-env</code> before switching to the <code>Ctrl+V</code> image-paste path, preventing the previous <code>Command+V</code> fallback from entering a stray <code>v</code>.</li
            ><li
              >Image drag providers for cards and vertical rows now share the <code>ClipboardItem</code> implementation; screenshots/images are materialized as ZedLike-managed temporary copies and exposed through <code>NSItemProvider</code> file representations to reduce permission errors in stricter sandboxed importers such as Jianying.</li
            ></ul
          ><h3>Notes</h3
          ><ul
            ><li
              >The Biome diagnostic transport has been removed: although <code>BiomeLibrary</code> / <code>BiomeStreams</code> / <code>BMBiomeScheduler</code> / <code>BPSSink</code> could be created, third-party ZedLike processes did not receive <code>Pasteboard.Change</code> inputs; the verified pboard/XPC invalidation path is now the only private transport.</li
            ><li
              >The private pboard/XPC path is used only as a trigger; actual clipboard data still comes from <code>NSPasteboard</code>. If startup validation, runtime connection, lifecycle recovery, or resubscription fails, ZedLike restores standard adaptive polling.</li
            ><li
              >Shared canonical JSON/HMAC vectors keep Rust integration tests and Swift unit tests aligned; the app exposes a test-only canonical JSON helper to lock signing behavior.</li
            ><li
              >Rust sources are formatted to pass <code>cargo fmt</code> / <code>rustfmt --check</code> without spurious drift.</li
            ><li
              >This pass used <code>CPU.trace</code>, <code>UI.trace</code>, and <code>Memory.trace</code>; because <code>Memory.trace</code> did not expose actionable app memory stacks, only trace-backed low-risk CPU/UI changes were shipped.</li
            ><li
              >Legacy DB-only recovery backups cannot restore external large payloads after those files are gone; the app now cleans invalid references while keeping usable metadata and previews.</li
            ></ul
          ><h3>Compatibility &amp; Behavior Notes</h3
          ><ul
            ><li
              >If the private invalidation path is unavailable because of macOS version, session state, or pboard daemon lifecycle, ZedLike keeps or restores adaptive polling; correctness does not depend on private APIs, while supported systems get lower power and faster triggers.</li
            ><li
              >Older chats that never stored <code>reasoning_content</code> before upgrade may still error in rare cases; starting a new conversation fully benefits from the fix.</li
            ></ul
          ><h3>Upgrade Notes</h3
          ><ul
            ><li
              >If you hit reasoning-related API errors, start a new chat first; verify critical legacy threads before relying on them.</li
            ><li
              >After restoring an old DB-only backup, create a fresh recovery backup once the list looks correct so the new <code>.bak</code> and <code>.bak.blobs</code> are saved together.</li
            ></ul
          ></div
        ></article
      ><article id="v1.4.4" class="deck-changelog-card"
        ><header class="deck-changelog-head"
          ><span class="deck-changelog-title"
            ><span class="deck-changelog-node " aria-hidden="true"></span
            ><h2 class="deck-changelog-version"><a href="#v1.4.4">1.4.4</a></h2
            ><span class="deck-changelog-name">perlīmātus</span></span
          ><time datetime="2026-05-05">May 5, 2026</time
          ><span class="deck-changelog-actions"
            ><button
              type="button"
              class="deck-site-button deck-site-primary"
              data-download="/assets/components/zedlike-template.html"
              >Download</button
            ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
              >GitHub<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
              ></span></a></span></header
        ><div class="deck-changelog-notes"
          ><h3>Improvements</h3
          ><ul
            ><li
              >Added LaTeX math rendering: horizontal Markdown card previews plus Markdown/plain-text preview panels now render inline, display, common equation/align/matrix/cases environments, and formula blocks inside TeX source; Markdown “Copy Plain Text” now exports formulas as readable Unicode text while preserving inline code and code blocks verbatim; rendered formulas are cached in memory to reduce repeated work during card and preview switches, preserving the existing preview scrolling behavior.</li
            ><li
              >Improved automatic update-check scheduling by keeping the existing check windows while assigning each device a stable randomized delay, spreading requests across a 30-minute window to smooth backend concurrency spikes and reduce peak-hour update service errors.</li
            ><li
              >Added an in-list survey feedback entry: once history exceeds 99 items in the default All view, ZedLike shows a non-focusable, non-draggable feedback card at the front of the list that never appears in search or tag-filtered results; it supports opening the survey, hiding for the session, or hiding permanently, with tuned horizontal/vertical and dark/light appearances.</li
            ><li
              >Improved the Settings &gt; Statistics page responsiveness by applying statistics updates without unnecessary implicit animation and warming the top-app icon cache before rendering, reducing main-thread stalls while preserving the existing UI, charts, and interactions.</li
            ><li
              >Optimized background database maintenance scans by switching file-search backfill, vector-index backfill, and missing-file checks from OFFSET pagination to id-based keyset batching, keeping large-history maintenance time stable without changing the UI, search semantics, or cleanup behavior.</li
            ><li
              >Improved SQLite read/write scheduling with a dedicated read-only connection and reader queue, allowing history lists, search, statistics, and lightweight reads to avoid waiting behind writes, migrations, checkpoints, or background maintenance in WAL mode; writes and maintenance remain serialized on the writer queue, with automatic fallback if the reader is unavailable.</li
            ><li
              >Improved clipboard parsing and database write hot paths: clipboard monitoring now reads only an NSPasteboard snapshot on the main thread while rich-text, thumbnail, and type parsing run in the background; main-table inserts reuse a cached SQLite UPSERT statement with direct BLOB binding to reduce repeated prepare work and large-payload copies; background semantic embedding writes no longer hop back through the MainActor.</li
            ><li
              >Optimized semantic search and sqlite-vec indexing by storing, recovering, and querying vectors as native Float32 BLOBs instead of JSON strings; vector hits now fetch rows by candidate id and restore semantic-distance ordering without introducing timestamp sorting; security mode continues to disable vector indexing to preserve encryption semantics.</li
            ><li
              >Improved NL Embedding semantic-search quality by keeping Chinese queries and Chinese clipboard text in one CJK word-embedding averaged vector space, avoiding missed or mis-ranked results caused by comparing short queries and longer text across different embedding spaces; exact/contains recall and ranking fallbacks were also added without built-in synonym lists or external embedding models.</li
            ><li
              >Improved semantic embedding backfill scheduling by persisting the schema version immediately after an embedding-model cache reset and treating embedding population as resumable batched maintenance, avoiding repeated cache resets, repeated backups, and long CPU spikes on large histories.</li
            ><li
              >Improved SQLite WAL and read-path maintenance with a low-priority idle passive checkpoint plus <code>journal_size_limit</code> to keep WAL growth bounded after the panel becomes idle; list/export read paths no longer write legacy <code>unique_id</code> or temporary-flag repairs inline, moving those fixes to batched background maintenance to reduce write amplification during scrolling, search, and exports.</li
            ><li
              >Improved mixed-search performance in security mode by reusing decrypted exact matches from the encrypted-search fallback path, avoiding duplicate snapshot ranking and skipping ineffective SQL LIKE fallback queries against encrypted fields to reduce CPU and energy use.</li
            ><li
              >Improved large export and smart-text analysis performance by keeping JSON encoding and U+2028/U+2029 sanitization off the main thread, folding sanitization into a single scan, and using one pass to classify plain text for line length, Chinese ratio, and code markers, reducing CPU use and hitch risk during exports, search, and list scrolling.</li
            ><li
              >Improved LAN folder/app-bundle archive extraction security by allowing safe internal relative symlinks commonly used inside <code>.app</code> bundles and frameworks, while still rejecting absolute paths, <code>../../</code> escapes, duplicate archive entries, and any symlink target that normalizes outside the extraction root.</li
            ><li
              >Improved LAN / iOS sync connectivity under VPN, proxy enhanced mode, and multi-interface setups by discovering and displaying only real private LAN IPv4 candidates, accepting inbound listeners across available LAN interfaces, and constraining outbound direct connections only when the target IP matches the physical interface subnet.</li
            ><li
              >Improved LAN peer and manual direct-connect management by normalizing IPv4 input, merging duplicate manual and remembered peers, and cleaning stale credentials and metadata, reducing duplicate device entries, mismatched remembered ports, and stale peer records.</li
            ><li
              >Improved script-plugin and smart-rule execution performance by scheduling script timeouts independently so long-running scripts do not block the script queue or async callers, and by reusing per-item snapshots, compiled rule metadata, and search-text ranges to reduce repeated parsing during bulk clipboard processing.</li
            ><li
              >Improved script-plugin memory usage by running regular non-network transforms in a short-lived JavaScriptCore <code>jsc</code> subprocess, keeping the 4GB-scale <code>JS VM Gigacage</code> virtual-memory reservation out of ZedLike's long-lived app process while preserving the existing authorized <code>fetch</code> path for network plugins.</li
            ><li
              >Improved AI chat attachment memory usage by capping saved full attachment text and avoiding duplicate storage of the same large text in both message body and attachment content, reducing memory peaks and conversation size when long documents, OCR text, or large files are sent to AI.</li
            ><li
              >Improved the search field and rule picker experience by aligning the horizontal search width and rule popup to the card rhythm, adding a subtler hover state for rule rows, removing distracting rule tooltips, adding reliable Ctrl+U clearing in the search field, and preserving the existing vertical-mode popup spacing.</li
            ><li
              >Improved horizontal PDF card previews by filling the card preview area with the first page content, centering the filename at the bottom, and removing the separate PDF icon for a more continuous document-preview feel.</li
            ><li
              >Improved PDF preview controls by removing the separate zoom toolbar, moving the zoom buttons to the bottom info bar beside the timestamp, and preserving hover feedback to reduce visual layering at the bottom of PDF previews.</li
            ><li
              >Improved the image preview window footer by restoring the solid info-bar style and adding a “Copy OCR Text” button beside the file size; the button appears only when OCR text is available and reuses the context-menu copy behavior plus the footer button hover treatment.</li
            ></ul
          ><h3>Fixes</h3
          ><ul
            ><li
              >Fixed a crash when showing the ZedLike panel where SwiftUI's async DisplayLink renderer could resolve dynamic NSColor providers outside Swift 6 default MainActor isolation and terminate with <code>_dispatch_assert_queue_fail</code> / <code>EXC_BREAKPOINT</code>; dynamic light/dark adaptive colors now use a shared nonisolated helper while preserving the existing appearance.</li
            ><li
              >Fixed a crash when opening the sidebar with PDF file items on the first screen of history, where QuickLook thumbnail callbacks could violate Swift 6 default MainActor isolation and terminate with <code>_dispatch_assert_queue_fail</code> / <code>EXC_BREAKPOINT</code>; PDF thumbnails still use QuickLook, with results safely marshalled back to the main thread before updating cache and UI.</li
            ><li
              >Fixed pale square artifacts appearing in the four rounded corners of the main panel when Delete Confirmation was enabled and the system delete prompt appeared; the confirmation still uses the system NSAlert while avoiding the rectangular dimming layer automatically added by SwiftUI <code>.alert</code>.</li
            ><li
              >Fixed LAN receives of symlink-containing DMG/app-bundle archives where the UI could report failure while extracted files remained on disk; archives now extract into a transactional staging directory and are committed only after extraction and full safety validation succeed, with automatic cleanup on failure, rejection, or missing confirmation UI, plus startup cleanup for stale staging directories.</li
            ><li
              >Fixed AI chat spacing where the assistant's first reply line could sit too close to the user's message, and unified the vertical layout for the thinking dot, first streamed token, and regular messages so the first token no longer jumps upward toward the input field.</li
            ><li
              >Fixed a crash when searching under the Files tag where an FTS filtered query could trigger Swift 6 concurrency isolation checks and fail with <code>_dispatch_assert_queue_fail</code>; search results and filtering behavior are unchanged.</li
            ><li
              >Fixed noisy security-mode startup logs where tolerant reads of mixed plaintext/encrypted history could report expected decrypt-probe failures as errors; real migration, encrypted-blob, and cloud-sync decryption failures still report normally.</li
            ><li
              >Fixed fuzzy, regex, and mixed search reliability in security mode by ranking against decrypted lightweight search snapshots and preserving type/tag filters in the security-mode FTS fallback path, without changing the search UI or result presentation.</li
            ><li
              >Fixed semantic embedding backfill repeatedly rescheduling the same pending rows when encountering textless images, binary items, or temporarily unembeddable records; ZedLike now writes skip markers for those rows and continues advancing so later text items can still rebuild embeddings.</li
            ><li
              >Fixed semantic embedding backfill in security mode potentially indexing Base64 ciphertext as plaintext when background Keychain decryption is temporarily unavailable; decrypt failures are now kept retryable, preventing unusable ciphertext vectors and reducing background CPU churn during repeated retries.</li
            ><li
              >Fixed an unnecessary main-thread <code>NSImage(pasteboard:)</code> decode and PNG re-encode when copying PNG, TIFF, JPEG, or other supported image pasteboard data that already provides primary bytes; ZedLike now uses the image fallback only when primary image data is missing, reducing memory spikes and UI stalls for large image copies.</li
            ><li
              >Fixed legacy rows with empty <code>unique_id</code> potentially receiving a different UUID during background metadata backfill than the one already assigned to the visible item; backfill now reuses the pending UUID from the read path so later delete, sync, and lookup operations by unique id remain consistent.</li
            ><li
              >Fixed the cached UPSERT statement lifecycle when SQLite returns <code>SQLITE_SCHEMA</code>: ZedLike no longer finalizes the statement before the deferred reset / clear runs, and instead resets/clears first, finalizes the cached statement afterward, and prepares a fresh one on the next write to avoid undefined behavior during schema-change scenarios.</li
            ></ul
          ></div
        ></article
      ><article id="v1.4.3" class="deck-changelog-card"
        ><header class="deck-changelog-head"
          ><span class="deck-changelog-title"
            ><span class="deck-changelog-node " aria-hidden="true"></span
            ><h2 class="deck-changelog-version"><a href="#v1.4.3">1.4.3</a></h2
            ><span class="deck-changelog-name">herculean</span></span
          ><time datetime="2026-04-26">April 26, 2026</time
          ><span class="deck-changelog-actions"
            ><button
              type="button"
              class="deck-site-button deck-site-primary"
              data-download="/assets/components/zedlike-template.html"
              >Download</button
            ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
              >GitHub<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
              ></span></a></span></header
        ><div class="deck-changelog-notes"
          ><h3>Improvements</h3
          ><ul
            ><li
              >ZedLike received a minimal P0 SQLite optimization pass for clipboard history. FTS now updates only when <code>search_text</code>, source app name, custom title, or encryption state actually changes, so lightweight operations such as tagging items or toggling temporary state no longer delete and rebuild full-text index entries. This reduces SQLite WAL write amplification, tokenizer work, and checkpoint pressure. In secure mode, ZedLike also stops maintaining unusable ciphertext FTS entries, and FTS rebuilds skip encrypted rows. Batch insert paths no longer run a per-item <code>SELECT count</code>, reducing database load during imports, sync, and restore flows. The secure-mode semantic-vector cache migration now probes encryption state silently as well, preventing expected plaintext-probe misses from being logged repeatedly as <code>authenticationFailure</code> errors.</li
            ><li
              >Based on eight Instruments traces, ZedLike prioritizes the heaviest rule-search, code-language rule-search, encrypted-database rule-search, and SwiftUI update-storm hotspots. Language-rule filtering now narrows candidates with cheaper type, app, date, and size checks before warming the code-language detection cache only for text-like items that can still match, avoiding repeated <code>detectCodeLanguage</code> work for records that other rules will discard anyway. The bottom ambient bar also reduces per-frame string allocation and lowers its decorative animation cadence to a more conservative 10fps, cutting SwiftUI text-layout and AttributeGraph update pressure without changing behavior or functionality. The background-copy / pure-background traces were dominated by MultipeerConnectivity system send/wait threads, so those paths were intentionally left untouched to avoid regression risk in an OS-owned stack.</li
            ><li
              >Based on cold-start panel query and memory traces, ZedLike now commits a smaller first-screen history snapshot first and defers total-count calculation until after the panel has rendered, preventing <code>COUNT(*)</code> from competing with the initial SQLite list query during panel open. Type/tag-filtered history pages also gain composite indexes matching the <code>timestamp DESC, id DESC</code> ordering to reduce extra scans and sorting during filtered pagination. At the same time, horizontal-card thumbnail cache limits have been tightened, while image file-size lookup, Base64 image detection, smart-text analysis, and link metadata loading now run later at lower priority. This avoids triggering image decoding, string scanning, network metadata parsing, and SwiftUI layout pressure all at once, making the cold-start panel appear faster with smoother CPU peaks and more bounded memory usage.</li
            ><li
              >ZedLike has gone through a major Swift 6 concurrency cleanup pass: under <code>SWIFT_STRICT_CONCURRENCY = complete</code> with default <code>MainActor</code> isolation, more than 300 Swift Concurrency compiler diagnostics were eliminated across main-actor isolation, <code>Sendable</code> boundaries, <code>@Sendable</code> closure captures, SQLite background queues, Socket / LAN / iOS Sync / OCR / Script Plugin / Orbit Bridge paths, and other high-risk async code. Many places that previously “worked” but were already flagged by the compiler as potential data-race boundaries have been tightened with clearer actor ownership, immutable snapshots, queue-owned state, or controlled background-safe entry points; the final clean build now reports zero concurrency diagnostics.</li
            ><li
              >After switching the main target to Swift 6, ZedLike received an additional runtime-isolation hardening pass for default <code>MainActor</code> isolation. Background entry points such as clipboard polling, ZedLike sockets, SQLite inserts and statistics queries, semantic-vector table recovery, code highlighting, OCR, NSItemProvider drag/share representations, iOS Sync, the AI OAuth callback server, CloudKit sync, DirectConnect, and Multipeer LAN transfer now avoid creating actor-isolated closures that libdispatch, Network.framework, or CloudKit later execute on background queues. These paths now use nonisolated closure factories, immutable snapshots, explicit <code>Task { @MainActor ... }</code> hops, or queue-owned nonisolated helpers, fixing Swift 6 runtime crashes such as <code>_dispatch_assert_queue_fail</code> / <code>_swift_task_checkIsolatedSwift</code>; the ZedLike socket path also avoids the read-event storm and memory blow-up that could happen when the socket callback returned before consuming data. Both Debug and Release main-target builds now pass under Swift 6.</li
            ><li
              >Continued cleaning up low-risk compiler warnings: Accessibility-related <code>AXUIElement</code> / <code>AXValue</code> / <code>CFArray</code> casts now use the more explicit <code>unsafeDowncast</code> instead of generic <code>unsafeBitCast</code> across clipboard, context-aware ranking, cursor assistant, and IDE Anchor paths. Fixed-size C character buffers for process paths, hardware model names, and LAN addresses are now truncated at the null terminator and decoded as UTF-8 instead of using the deprecated array-based <code>String(cString:)</code>. These changes preserve behavior while keeping Xcode 26 / Swift build output cleaner and making low-level bridging boundaries clearer.</li
            ><li
              >ZedLike’s smart text detection now prioritizes structured Markdown signals such as headings, lists, task lists, tables, and fenced code blocks, preventing Release Notes-style Markdown documents from being misclassified as Shell or TypeScript because of weak English words like <code>source</code>, <code>as</code>, <code>done</code>, or <code>fi</code>. Shell and TypeScript detection has also been tightened so those languages require clearer code evidence such as shebangs, command-line structure, <code>interface {}</code>, <code>type =</code>, or <code>: string;</code>. Long-text detection now uses a more stable sampling and cache strategy, with lightweight prechecks before Markdown regex work to reduce repeated string scanning, CPU spikes, and energy usage while scrolling, previewing, and analyzing content in the background.</li
            ><li
              >Smart-content analysis cache entries are now tied to the content version, item type, and instant-calculation setting instead of only the clipboard item ID, preventing stale Markdown / code-language / calculation results after OCR, rule processing, or content updates. Markdown checks also reuse the code-language result from the same analysis pass to avoid duplicate scans. HTML / XML detection now requires stronger structural tag and attribute evidence, so short snippets, Markdown documents, and angle-bracket-wrapped URLs are less likely to be misclassified by weak HTML signals, improving both accuracy and CPU behavior while scrolling, previewing, and analyzing in the background.</li
            ><li
              >Markdown space-bar previews now use a more efficient TextKit rendering path that preserves original line breaks and supports common syntax such as headings, dividers, lists, blockquotes, code blocks, bold / italic text, and links. Blockquotes are rendered as gray italic body text without an extra left quote bar or marker, avoiding broken or repeated visual noise when narrow previews wrap lines automatically. The preview area also matches the edge-to-edge layout and bottom gradient overlay used by text and code previews. In horizontal mode, Markdown cards render their Markdown content directly instead of exposing raw markers like <code>**</code>, remove the extra MD badge, and keep the bottom character-count metadata so the body starts higher with more readable space; the preview footer also adds a localized “Copy Plain Text” action with a tooltip so Markdown can be copied in a more readable plain-text form.</li
            ><li
              >Markdown previews can now detect and render GitHub-style tables, including headers, separator rows, left / center / right alignment, escaped pipes, and pipes inside inline code, with lightweight truncation guards for large tables and localized labels for hidden rows and columns. Space-bar previews show tables as readable grids with horizontal scrolling and bottom scroll padding, while horizontal cards keep their existing Markdown card rendering instead of being converted into table cards, preventing list content from being rewritten incorrectly. Divider rendering has also been changed to a true single-line visual rule, fixing cases where <code>---</code> wrapped into several long lines, and spacing around tables and dividers has been tuned; table rows now adapt their height based on per-row content so short rows stay compact and longer rows can grow modestly, while the table layout is calculated once to avoid repeated column-width, row-height, and plain-text fallback work that could spike CPU during preview.</li
            ><li
              >The Markdown preview footer’s “Copy Plain Text” action now uses a lightweight Markdown-to-text path instead of rerendering the document through the full rich-text pipeline just to extract plain text, reducing CPU churn from fonts, paragraph styles, AttributedString conversion, and table fallback rendering. The converted text is marked as ZedLike-derived when written to the system pasteboard so the clipboard poller does not reprocess it as an external copy and rerun type detection, smart-text analysis, or semantic-vector generation; ZedLike also inserts the derived plain-text item directly into history so the system pasteboard and ZedLike’s history stay in sync.</li
            ><li
              >The shared custom hover tooltip used by the top-right button group and the vertical bottom button group now gets a stronger gray outline in Light Mode. When the app is docked at the top and the popup background is close to pure white, the outline improves contrast and visual separation. Dark Mode keeps the existing appearance unchanged.</li
            ><li
              >ZedLike’s terminal login form now supports Ctrl+U and Command+Delete / Command+Backspace to clear the current input line instantly, so pasted API keys or base URLs no longer need to be deleted character by character; AI Chat also adds a new <code>/login</code> slash command that opens the login setup directly from chat, then returns to AI Chat and refreshes the current provider state when the login flow finishes or exits.</li
            ><li
              >ZedLike MCP now adds <code>deck_list_clipboard_items</code> and <code>deck_search_clipboard_items</code>, returning structured <code>items</code> so AI clients can continue working with metadata such as <code>item_id</code>, type, source app, timestamp, tag, and text snippets. <code>deck_read_latest_clipboard</code> has also been upgraded to include full metadata for the latest item instead of text only. These read-only calls use lightweight list/search paths and bounded text payloads to keep large images, long text, and malformed JSON responses from affecting app stability.</li
            ><li
              >ZedLike MCP now adds <code>deck_list_script_plugins</code>, <code>deck_read_script_plugin</code>, and <code>deck_run_script_transform</code>, allowing external agents to discover installed ZedLike script plugins, inspect a plugin’s <code>manifest.json</code> and primary files, then safely run existing script plugins for deterministic text transforms, cleanup, formatting, and templating. Plugin reads reuse ZedLike’s existing file-count, file-size, and total-character guards; script execution uses the async transform path so it does not block the main thread; unauthorized network plugins are refused with an explicit permission response instead of being silently authorized, keeping ZedLike’s local automation capabilities reusable within controlled boundaries.</li
            ><li
              >ZedLike AI Chat now lets you press Shift+Tab to switch between the default Agent approval mode and YOLO auto-approval mode; the current mode stays visible in the header, and tool execution keeps the normal status flow in YOLO mode with an inline “YOLO mode” marker instead of extra approval messages.</li
            ><li
              >ZedLike’s context-aware ranking is now smarter than a simple frontmost-app type preference pass: it expands the candidate window first, then applies weighted ranking using content type, freshness, detected code language, source app / IDE, source anchors, and task keywords extracted from the active window title so items that better match your current work are more likely to surface first. ZedLike now captures a context snapshot before the panel takes focus, and both the history list and Quick Paste reuse that same snapshot to avoid first-frame reorder jumps or mismatched paste order after the active window title drifts; code-language weighting in ranking also uses a lightweight sampled path instead of triggering the full smart-text analysis pipeline for a small scoring bonus.</li
            ><li
              >Based on real profiling of list scrolling and text-analysis hotspots, ZedLike now avoids repeatedly hashing large text blocks for task keys by using a stable content-version token instead; it also caches code-language detection, reuses precompiled regexes for code-snippet checks, and limits long-text code classification to sampled content, reducing repeated string scanning and CPU churn while scrolling, previewing, and quickly browsing history.</li
            ><li
              >ZedLike now reduces wakeups in global shortcut monitoring for copy detection, paste queue shortcuts, and Typing Paste. Normal typing no longer keeps ZedLike awake for every key press; instead, ZedLike first watches modifier changes and temporarily arms <code>keyDown</code> monitoring only while a ZedLike-relevant chord is possible, with current-modifier reconciliation and automatic cleanup as guardrails. On launch, ZedLike logs an <code>InputMonitoringStartup</code> line describing the active copy and ZedLike-shortcut monitoring strategy for easier verification.</li
            ><li
              >Based on Instruments Allocations traces for large-image previews, ZedLike now avoids eagerly loading full image payloads on the main thread. File-based images and blob-backed images prefer background path/blob downsampling through controlled loading paths, while ImageIO source caching, maximum preview decode size, and the global image-preview cache have all been tightened to reduce transient CGImage, CG raster, CoreAnimation, and IOSurface memory. Viewing, zooming, and switching large images should now keep memory growth more bounded while preserving clear previews and reducing repeated decode-related CPU and energy spikes.</li
            ><li
              >Based on a WLAN file-transfer CPU trace, ZedLike no longer resolves full payload data before sending file URLs over LAN sharing. It now snapshots only the file paths and lets the resource-transfer path handle the actual payload, avoiding extra large-file IO, memory pressure, and CPU churn before transfer starts. LAN-received file items also skip semantic-vector generation after being saved, preventing low-value <code>NLEmbedding</code> / CoreNLP work on file-path content while keeping regular filename/path keyword search available. This makes post-transfer CPU spikes and energy usage more controlled for large file transfers.</li
            ><li
              >Regular keyword, fuzzy, and mixed search now rank candidates using lightweight database rows and search snapshots first, only materializing the <code>ClipboardItem</code> objects that are actually needed after the final hit order is known. This avoids building full clipboard-item graphs, type checks, and smart-analysis-related work for candidates that the fuzzy scorer will discard. FTS and SQL LIKE queries also push type and Tag filters down into SQLite where possible, with safer null handling for custom titles; the decrypted search cache now has a total-cost limit, and fuzzy lowercased-text lookup avoids per-search temporary dictionaries, keeping allocation and CPU churn more controlled during search, pagination, and fast typing.</li
            ><li
              >Based on Xcode Instruments traces for encrypted mixed search, ZedLike now reuses the persisted content type from the database when materializing history and search results, instead of rerunning code-language detection, URL classification, and smart-text scans for every row. Secure-mode search also avoids repeated preference checks and redundant decrypt-branch work. Horizontal image cards no longer read or decrypt full-size images from SwiftUI body just to show dimensions; pixel size is collected during background downsampling instead, and both thumbnail decoding and smart-text analysis now use more conservative concurrency gates to reduce main-thread stalls, memory spikes, and energy churn while searching, scrolling, and opening the panel.</li
            ><li
              >Based on Instruments traces for record export, database encryption/decryption, and the statistics page, ZedLike now exports clipboard history directly from persisted database metadata and full payloads instead of rebuilding full clipboard-item objects and rerunning type detection or code-language analysis for every row. Security-mode migration now only touches rows whose encryption state actually needs to change, while reusing a single resolved encryption key and prepared database update statement to reduce Keychain access, SQL compilation, and duplicate detection work. The statistics page also uses fewer aggregate SQL queries to compute total / today / week counts and the last-7-days activity distribution, with cached source-app name resolution to reduce database scanning, Bundle IO, allocations, and CPU churn when opening statistics.</li
            ><li
              >Based on SwiftUI traces of AI Chat streaming replies, ZedLike now reduces the refresh and auto-scroll frequency for streamed text and avoids animating every small bottom-scroll update, cutting repeated <code>LazyVStack</code>, root-geometry, and SwiftUI transaction layout pressure. The streaming text accumulator now appends incrementally instead of rebuilding the full response with repeated <code>joined()</code> work, and the streaming message view no longer creates temporary <code>AIMessage</code> values for every refresh. The ChatGPT subscription SSE path also parses tool calls while reading the stream instead of caching the full response body and parsing it again at the end, keeping memory usage, CPU churn, and energy impact more controlled during long replies.</li
            ><li
              >ZedLike now defers parts of its non-first-frame setup until they are actually needed, while also removing duplicate launch cleanup and redundant event-dispatch startup work for a lighter and more stable startup path.</li
            ><li
              >ZedLike’s DMG installer now applies a custom icon to the final installer file and defaults to the light installer icon, avoiding dark installer shells being shipped to all users when the packaging machine is in Dark Mode.</li
            ><li
              >In the vertical list, URL items now show the source app's icon by default; once the site's favicon loads it replaces the app icon automatically, and falls back gracefully if the favicon cannot be fetched.</li
            ><li
              >URL preview cards now use the same subtle gray globe placeholder as the preview header when a site favicon cannot be fetched, replacing the bright blue link icon for a cleaner and more consistent card grid.</li
            ><li
              >In vertical mode, the search-and-tag area now uses the same layered overlay structure as the bottom toolbar: the history list continues underneath, a stronger gradient blur material creates a soft transition in the middle, and the interactive search/tag controls stay on top; the bottom toolbar also gets a heavier gradient blur, cleaner queue-bar alignment, lighter copy density, and slimmer hover states for a more unified top-to-bottom experience.</li
            ><li
              >ZedLike’s bottom ambient bar has been upgraded from ASCII to a more refined braille-style animation, using different motion effects in each state to create a more fluid and layered visual experience.</li
            ><li
              >Plain-text previews now use the same bottom blurred overlay layout as code previews, creating a more unified and cleaner visual style across the preview area.</li
            ><li
              >Refined the header hierarchy of horizontal cards: the source app icon on the left is now slightly larger, while the spacing between the app name and timestamp has been tightened a bit to make the card header feel clearer, more balanced, and more comfortable to scan.</li
            ><li
              >Refined the Tag context menu alignment and rename flow: the bottom color picker now uses tighter insets, spacing, and dot sizing so its left and right edges align more cleanly with the menu items above; when renaming a Tag, clicking outside the inline text field now commits the edit in addition to Return, while Esc still cancels, making the interaction feel more natural and polished.</li
            ><li
              >Improved the rename experience for history-item titles: the custom-title editor now supports longer names and restores standard editing shortcuts such as Command+A / C / V / X; it also fixes placeholder centering, the occasional invisible first pinyin keystroke when entering rename mode with a Chinese IME, and horizontal offset issues after editing long titles, making title editing feel more stable and natural in both Latin and CJK input methods.</li
            ></ul
          ><h3>Fixes</h3
          ><ul
            ><li
              >Typing Paste is now a cancellable safety session with multiple panic-stop protections. While simulated typing is running, pressing Esc, Ctrl+C / Ctrl+X, Command+C / Command+X, Command+., triggering the Typing Paste shortcut again, or pressing ZedLike’s main-panel / AI Chat hotkeys immediately stops the active simulated input. Mouse clicks, scrolling, screen lock, display sleep, system sleep, and session switching also hard-stop the session. ZedLike marks and ignores its own synthetic input events so automated keystrokes do not cancel themselves, and oversized text is blocked before starting so an accidental shortcut no longer leaves the system stuck in a long, uncontrollable typing run.</li
            ><li
              >ZedLike history reads now require the system authentication prompt in secure mode, so <code>read</code>, <code>clipboard.latest</code>, <code>clipboard.list</code>, and <code>clipboard.search</code> can no longer bypass user verification before accessing clipboard history; the new prompts are localized. <code>deck://paste</code> deep-link paste now also requires authentication and fixes a case where, after successful verification, ZedLike could fall back to a stale previous app and jump to or paste into the wrong window. With <code>targetBundleId</code>, ZedLike now pastes only into that explicit running target app and returns a clear error if it is unavailable; without a target, <code>deck://paste</code> safely copies the item to the system pasteboard instead of injecting Cmd+V. In parallel, background crypto now fails closed on Keychain errors and creates a key only when it is definitely missing; context-aware ranking clamps abnormal window-title lengths; ZedLike socket I/O, auth, and HMAC validation have moved off the main thread to keep high-frequency local CLI traffic from stalling the ZedLike UI. ZedLike AI Chat streaming-session state is now lock-protected as well, so disconnects, write failures, cancellation, and chat open/send/close commands no longer read or mutate the current session ID across queues unsafely, preventing leaked chat sessions and possible concurrent <code>String</code> access crashes.</li
            ><li
              >Fixed a CPU hang where Markdown files or Markdown text containing extremely long continuous URLs, long unbroken tokens, or unusually large content could keep CoreText / TextKit busy during preview layout and make the preview window appear frozen. Markdown file preview, horizontal-card preview, and “Copy Plain Text” now all use bounded file reads; inline-link parsing limits label and URL scanning; rendering now display-truncates long unbroken tokens as “head + … + tail” instead of handing hundreds of thousands of characters directly to the system text layout engine. Large Markdown documents also avoid forced full TextKit layout on the main thread, warming only the visible leading range and estimating scroll height so pathological Markdown can still be opened, scrolled, and closed without stalling the UI.</li
            ><li
              >Fixed an issue where a newly copied item might not appear at the top of the panel when the panel was opened immediately after copying, or while the panel was still animating in. ZedLike now treats the data layer as visible as soon as presentation begins; newly saved clipboard items are inserted into the live UI immediately and merged into the prepared first-screen snapshot so the animation-completion commit cannot overwrite fresh content. The sound feedback timing is unchanged.</li
            ><li
              >Fixed an issue where the “Launch at Login” switch in Settings could jitter back and forth and drive high CPU usage after replacing <code>/Applications/ZedLike.app</code>, changing the version metadata, or while macOS was briefly refreshing login-item state. ZedLike now separates user-initiated switch changes from system-state synchronization: <code>SMAppService</code> register / unregister is called only when the user toggles the switch, while programmatic refreshes simply reflect the actual login-item status, preventing a SwiftUI <code>onChange</code> feedback loop. Startup Accessibility permission prompts also get an additional confirmation pass to reduce false “permission lost” alerts while LaunchServices / TCC is catching up after an app replacement.</li
            ><li
              >Fixed an issue where pressing Enter during an AI streaming reply would accidentally clear the input draft; now messages are only sent when the input is not a slash command and the chat is in Ready state. If the reply is still streaming, pressing Enter shows a warning instead of clearing the input.</li
            ><li
              >The ZedLike client now proactively resets broken connections when command execution encounters transport errors (response ID mismatch, read failure, etc.), preventing subsequent commands from reusing a damaged channel; quick commands get a 10-second timeout and regular commands a 30-second timeout to avoid hanging on unresponsive connections, while AI streaming commands remain un-timed to accommodate long replies.</li
            ><li
              >The transport layer now enforces a maximum receive buffer size of 16 MB + 6 bytes (protocol header), preventing unbounded memory growth from abnormally large or malicious frames; exceeding the limit returns a clear protocol error and closes the connection. The App-side send path also adds a matching 16 MB payload-size check so it never sends a frame that exceeds the protocol definition.</li
            ><li
              >Added localized strings for new protocol errors such as "receive buffer too large" across Chinese (Simplified / Traditional), English, Japanese, Korean, and other supported languages, preventing hardcoded Chinese error messages from appearing to non-Chinese users.</li
            ><li
              >The <code>app_support_dir</code> function now falls back to <code>/tmp/deckclip</code> when the <code>HOME</code> environment variable is missing, preventing a crash from an empty path in unusual environments.</li
            ><li
              >Tightened the security boundaries for AI web fetch, script-plugin fetch, and the ZedLike local protocol: plugin IDs can no longer escape the scripts directory through <code>.</code> / <code>..</code> normalization, ZedLike request signatures now cover the full args payload, and AI web_fetch plus plugin fetch now block localhost, private-network, link-local, and <code>.local</code> targets. The related rejection messages are also localized.</li
            ><li
              >The preview window now repositions immediately when the main panel height changes in horizontal or vertical mode, instead of staying anchored to the old height and getting covered by the panel; reopening the preview still lands in the correct position as before.</li
            ><li
              >Fixed a drag-preview cropping issue for the always-on-top panel: when dragging the currently focused clipboard card, ZedLike now captures the full outer shape of the card instead of clipping the selection halo, eliminating the extra edge artifacts that could appear around the four rounded corners.</li
            ><li
              >Fixed a layering issue when dragging cards with the always-on-top panel enabled: ZedLike now temporarily relaxes the panel window level only during the drag so the system drag card can appear above the panel, then immediately restores the original always-on-top level afterward, preserving the normal behavior of staying above the Dock and regular windows.</li
            ><li
              >Fixed a visual flicker affecting clipboard items both when a drag begins and when a cancelled drag animates back into place. ZedLike now removes the extra local opacity transition on the source item, making drag previews, cancel-return animations, and final settle states feel more stable and natural in both the card grid and vertical list layouts.</li
            ><li
              >When quick actions such as “Open in IDE” or “Show QR Code” appear in the preview footer, the footer now keeps a consistent height instead of expanding the bottom area; these actions also now get the same hover highlight feedback as the rest of the panel controls.</li
            ><li
              >The preview footer no longer shows type information for links, code, and other content, and non-image previews no longer show size; only image previews keep the size indicator, while the footer now shows the copied time using the system’s current regional and time preferences and removes the “Space to close” hint for a cleaner overall layout.</li
            ><li
              >The space-bar link preview now uses the same bottom gradient overlay pattern as the code/text previews instead of a gray hard-cut footer; the image preview has also been restructured into three layers: a gray checkerboard transparency background at the bottom, the image content in the middle, and the bottom gradient with the top-right zoom controls on top. This keeps the exposed area visually continuous and softer when the image is scrolled downward or sits close to the footer, while also making transparent regions easier to read.</li
            ><li
              >When switching previews between differently sized content such as images and text, ZedLike now uses a more stable direct transition to avoid incorrect scaling, drifting, or leftover transition artifacts.</li
            ><li
              >Fixed an issue where switching from an image preview to a plain-text preview could cause the footer bar to overlap the last few lines of text. The text preview now preserves its bottom scrolling inset consistently through the first frame and subsequent geometry updates, ensuring the end of long text remains fully reachable and visible.</li
            ><li
              >In vertical mode (left or right docked), expanding the search field no longer pushes the entire panel content horizontally, and content near the screen edge is no longer clipped out of the visible area.</li
            ><li
              >Fixed several scrolling and navigation regressions introduced by layout changes: Ctrl+A / Ctrl+E now correctly scroll to the list head/tail with full visibility; reopening the panel automatically navigates back to the first item; the automatic centering scroll after clicking a history item is now delayed so the first click no longer shifts the target under your cursor and interferes with double-clicking; scroll wheel navigation in both horizontal and vertical modes has been restored.</li
            ><li
              >Fixed a regression where panel shortcuts (such as Command + , to open settings) stopped working after switching between horizontal and vertical layouts. The root cause was that old and new view instances shared the same handler key during the transition, causing the old instance to accidentally remove the new instance’s listener; this is now resolved by using instance-unique keys.</li
            ><li
              >Fixed a crash that occurred immediately after sending messages in all AI modes (assistant, subscription, API, and one-click configuration). The root cause was that the <code>AsyncThrowingStream</code> returned by <code>provider.sendMessage(...)</code> was created within a <code>TaskLocal.withValue</code> scope in <code>AIService.sendUserMessage</code>, causing task lifecycle interleaving and a <code>swift_task_dealloc</code> crash; this unnecessary <code>withExecutionContext</code> wrapper has been removed while preserving the execution context setup for actual tool execution.</li
            ><li
              >Fixed a set of main-thread isolation and timer-boundary issues across the AI chat panel, preview window, and LAN sharing verification alerts, reducing related Swift concurrency build warnings and making panel resizing, scroll observation, and countdown updates more stable.</li
            ><li
              >Continued addressing a batch of low-risk Swift concurrency boundary issues: tightened the clipboard service’s power-state observation, pause-resume timer, and feedback sound paths to avoid crossing non-main-thread boundaries; removed shared <code>ISO8601DateFormatter</code> concurrency risks from AI conversation storage and OAuth persistence; and moved smart rule import/export onto a cleaner codec-only boundary, reducing related build warnings and improving overall stability.</li
            ><li
              >Tightened the IDE path recognition logic to no longer treat the root directory or directory paths as valid file anchors, preventing clicks on "Open in IDE" from unexpectedly opening the Macintosh HD root directory.</li
            ><li
              >Fixed button tooltips being invisible under the always-on-top panel: when the panel is set above other apps, the native system <code>.help(...)</code> tooltips on panel buttons were rendered below the panel window and completely hidden. ZedLike now replaces these with an independent borderless floating window that is always ordered one level above the panel, so it can never be clipped or obscured; the tooltip defaults to showing directly above the button and automatically avoids screen edges. Short labels display in a single line at natural width, while long labels wrap automatically. The rounded bubble has its excess shadow removed and the gray square corners that leaked outside the rounded shape have been eliminated, giving the tooltip a cleaner, tighter edge. Missing localization entries such as "支持 ZedLike 开发" have also been added so tooltips display correctly in the English interface as well.</li
            ></ul
          ></div
        ></article
      ><article id="v1.4.2" class="deck-changelog-card"
        ><header class="deck-changelog-head"
          ><span class="deck-changelog-title"
            ><span class="deck-changelog-node " aria-hidden="true"></span
            ><h2 class="deck-changelog-version"><a href="#v1.4.2">1.4.2</a></h2
            ><span class="deck-changelog-name">Oops</span></span
          ><time datetime="2026-04-18">April 18, 2026</time
          ><span class="deck-changelog-actions"
            ><button
              type="button"
              class="deck-site-button deck-site-primary"
              data-download="/assets/components/zedlike-template.html"
              >Download</button
            ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
              >GitHub<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
              ></span></a></span></header
        ><div class="deck-changelog-notes"
          ><h3>Added</h3
          ><ul
            ><li
              >ZedLike AI can now do more than create Smart Rules. It can also list, read, modify, and delete existing rules, and both the in-app approval sheet and the <code>deckclip chat</code> approval overlay now show rule previews, change summaries, and delete warnings.</li
            ><li
              ><code>deckclip chat</code> now shows an approval overlay for actions that require authorization, including creating, modifying, or deleting script plugins, writing or deleting clipboard items, and generating Smart Rules. You can review the summary and preview in the terminal, then approve with <code>Y / Enter</code> or reject with <code>N / Esc</code>.</li
            ><li
              >Patch previews for script plugin changes are now structured by file, hunk, and added or removed lines. Both regular diffs and <code>*** Begin Patch</code> style patches are supported, and file moves are recognized with old-to-new path mapping.</li
            ><li
              >The approval overlay now applies basic syntax highlighting to <code>manifest.json</code>, JSON, and JavaScript blocks, and long previews can be scrolled independently.</li
            ></ul
          ><h3>Improvements</h3
          ><ul
            ><li
              >“Auto delete after” now supports a minimum of 1 minute. Within the first 5 minutes, you can choose 1 / 2 / 3 / 4 / 5 minutes directly, while values above 5 minutes continue to use the original 5-minute step cadence. AI-generated or AI-modified rules now support the same 1-minute minimum.</li
            ><li
              >During clipboard search, memory saving, session context reads or writes, script plugin execution, and similar steps, the chat UI now shows clearer in-progress status text in both the header and transcript tail. Repeated searches also display an incrementing count to reduce the feeling that the session is stuck.</li
            ><li
              >When the approval overlay opens on macOS, ZedLike temporarily switches to an ASCII-capable keyboard layout and restores the previous input source afterward, making <code>Y / N</code> approval shortcuts more reliable under Chinese IMEs and similar input methods.</li
            ><li
              >The <code>deckclip chat</code> implementation has been split into <code>app_impl</code>, <code>approval</code>, <code>render</code>, and <code>tests</code> modules, making future iteration on chat and approval features easier to maintain.</li
            ><li
              >Rebalanced LAN sharing discovery behavior across background, display sleep, and connection state transitions. Instead of frequently pausing, resuming, or rebuilding networking objects, ZedLike now prefers to keep the discovery path stable, reducing crash risk first while also avoiding the overhead caused by repeated teardown and rebuild churn.</li
            ><li
              >Clipboard fallback polling now adapts its interval to user inactivity, Low Power Mode, and thermal state, and avoids redundant rescheduling when nothing changes, reducing unnecessary wakeups while ZedLike is idle in the background.</li
            ></ul
          ><h3>Changes</h3
          ><ul
            ><li
              >Changes to the LAN sharing device name now take effect externally the next time LAN sharing is turned back on, and “Refresh Search” now preserves the current session and discovery path instead of rebuilding the entire LAN sharing stack just to refresh the list.</li
            ><li
              >ZedLike now automatically scans for app binary architectures that are unnecessary for the current Mac right after launch and immediately cleans them up when removable content is found. This no longer depends on running database cleanup or one-click maintenance first. The related Settings copy has been updated to reflect automatic cleanup on launch, while the one-click maintenance path now serves as a fallback and secondary pass.</li
            ><li
              >When you clearly express an intent like delete, modify, write, or create, ZedLike AI now proceeds directly with the matching tool call and leaves the final confirmation to the system approval sheet. It no longer asks you to repeat yourself, type a fixed confirmation phrase, or go through extra rounds of verbal confirmation. Actions such as deleting a script plugin, deleting clipboard content, or overwriting an existing plugin now continue immediately when the target is clear and uniquely identified, and only ask follow-up questions when the target is ambiguous or has duplicate or near-matching candidates.</li
            ></ul
          ><h3>Fixes</h3
          ><ul
            ><li
              >Fixed an issue where Shortcuts / App Intents metadata could disappear, stop registering, or even crash during launch when complete strict concurrency checking was enabled together with default <code>MainActor</code> isolation. The related static metadata is now explicitly marked as nonisolated, and clipboard entity mapping only hops back to the main actor when reading truly UI-isolated properties, preserving both Swift 6 concurrency safety and stable Shortcuts registration.</li
            ><li
              >Updated and completed localization coverage for the binary slimming settings so the new semantics—automatic cleanup on launch and fallback slimming during one-click maintenance—stay consistent across languages, while removing the old wording that described launch-time scan-only behavior or slimming as part of maintenance only.</li
            ><li
              >Resolved <code>rand</code> and <code>lru</code> related security advisories in <code>deckclip</code> by replacing the aggregate <code>ratatui</code> dependency with direct <code>ratatui-core</code>, <code>ratatui-crossterm</code>, and <code>ratatui-widgets</code> dependencies, removing the old <code>termwiz</code> transitive chain. This is an internal security and compatibility update only and does not change the Swift app integration contract, runtime behavior, or UI.</li
            ><li
              >Fixed an issue where the ZedLike CLI PATH installer could guess the wrong zsh startup file, mistake a plain directory string for an existing PATH setup, or even create a new shell startup file when falling back to <code>~/.local/bin</code>. It now resolves the actual zsh startup file first and only appends ZedLike’s managed PATH line to an existing writable file; if the target cannot be determined safely, it skips the update instead of touching the user’s shell config.</li
            ><li
              >Fixed an abnormal memory growth issue in a specific background scheduling path, reducing memory usage from 56GB+ to around 30MB.</li
            ><li
              >Fixed a concurrency issue where Smart Rule auto-delete could retrigger during cancellation and rescheduling, preventing background task storms and abnormal resource usage.</li
            ><li
              >Improved the stability of update hash record write, read, and tamper-validation flows to reduce the risk of sporadic update verification issues.</li
            ><li
              >In <code>deckclip chat</code>, Command + Delete and Control + U now follow normal terminal behavior by deleting only the text before the cursor on the current line instead of wiping the whole line. If the cursor is already at the start of the line, the previous newline is no longer removed by mistake.</li
            ><li
              >Fixed an issue in <code>deckclip chat</code>/<code>deckclip</code> where switching input sources during unfinished Chinese IME composition after opening the <code>/</code> command palette could trigger an empty terminal paste event and incorrectly inject the latest clipboard text into the input field. When the terminal actually pastes normal text, ZedLike now prefers the terminal's real pasted content instead of the internal chat clipboard fallback. Slash suggestions now stay intact, and the newest clipboard entry is no longer pasted unexpectedly.</li
            ><li
              >In <code>deckclip chat</code>/<code>deckclip</code>, very large pasted text is now collapsed into a compact placeholder block inside the composer with a small summary card shown above the input, preventing the editor from being flooded by the full payload. The full original text is automatically restored on submit, so no context is lost and normal editing around the pasted block remains intact.</li
            ><li
              >Fixed an issue where <code>deckclip chat</code>/<code>deckclip</code> could intermittently hit a protocol error and abort the first reply in terminal follow-output mode when local models responded very quickly. ZedLike now completes the session acknowledgment before consuming later streaming events, making fast local setups such as LM Studio more reliable.</li
            ><li
              >Wrapper markers in machine-generated patches are now filtered out, so the approval overlay no longer dumps large blocks of raw patch wrapper text and is easier to read overall.</li
            ><li
              >Streaming output, approval waiting states, and short status prompts now stay aligned more consistently near the bottom of the viewport, and existing conversation content no longer shifts upward unexpectedly while generating.</li
            ><li
              >Fixed the double-scroll behavior in Space-triggered code previews and rebuilt the top language header. Code previews now use a single scrolling path, while the language strip has been refined into a tighter frosted bar with a more natural blur transition. Labels such as <code>TypeScript</code> were also fine-tuned to reduce hard clipping and visible edge artifacts near the top.</li
            ><li
              >Fixed an issue where LAN sharing could repeatedly cancel and rebuild the underlying system discovery chain after backgrounding, display sleep, manual refresh, or peer state changes, which could lead to unexpected exits or crashes. This update prioritizes reducing that high-risk lifecycle churn.</li
            ></ul
          ><h3>Tests</h3
          ><ul
            ><li
              >Added Smart Rule AI tool lifecycle tests covering list, read, modify, and delete flows, plus validation for the 1-minute <code>auto_delete</code> minimum to reduce regression risk around rule editing and auto-delete behavior.</li
            ><li
              >Added regression coverage for render performance, input layout, input history, attachment restoration, slash command normalization, approval overlays, streaming states, and line-deletion behavior to strengthen <code>deckclip chat</code> test coverage.</li
            ><li
              >Added regression tests for terminal paste handling to ensure that empty paste events triggered while switching input sources during unfinished Chinese IME composition do not corrupt slash queries, and that normal text pastes prefer the terminal's actual pasted text over the internal chat clipboard fallback text.</li
            ><li
              >Added regression tests for large paste handling in <code>deckclip chat</code>, covering placeholder collapse for oversized pasted text, full-text restoration before submit, whole-block deletion at placeholder boundaries, history restoration, and input panel height changes to reduce regression risk in both editing and submission flows.</li
            ><li
              >Added regression coverage for Smart Rule auto-delete scheduling and strengthened update hash record read/write and tamper-validation tests to reduce future regression risk.</li
            ></ul
          ></div
        ></article
      ><article id="v1.4.1" class="deck-changelog-card"
        ><header class="deck-changelog-head"
          ><span class="deck-changelog-title"
            ><span class="deck-changelog-node " aria-hidden="true"></span
            ><h2 class="deck-changelog-version"><a href="#v1.4.1">1.4.1</a></h2
            ><span class="deck-changelog-name">contrite</span></span
          ><time datetime="2026-04-13">April 13, 2026</time
          ><span class="deck-changelog-actions"
            ><button
              type="button"
              class="deck-site-button deck-site-primary"
              data-download="/assets/components/zedlike-template.html"
              >Download</button
            ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
              >GitHub<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
              ></span></a></span></header
        ><div class="deck-changelog-notes"
          ><h3>Added</h3
          ><ul
            ><li
              >Add <code>/model</code> to <code>deckclip chat</code> to open the current provider’s model editor and change the model name directly; after saving, the next message uses the new model immediately. You can also press <code>Ctrl+O</code> to open the model editor directly.</li
            ></ul
          ><h3>Fixes</h3
          ><ul
            ><li
              >When the slash command list exceeds the visible rows, it now scrolls with the current selection so every command remains reachable via arrow keys, mouse wheel, and mouse clicks.</li
            ><li
              >The CLI installer now safely appends only to existing writable shell startup files; if <code>.zshrc</code> is read-only, it falls back to a writable <code>.zprofile</code>; missing files are created only when needed, and existing shell config files are no longer overwritten.</li
            ></ul
          ></div
        ></article
      ><article id="v1.4.0" class="deck-changelog-card"
        ><header class="deck-changelog-head"
          ><span class="deck-changelog-title"
            ><span class="deck-changelog-node " aria-hidden="true"></span
            ><h2 class="deck-changelog-version"><a href="#v1.4.0">1.4.0</a></h2
            ><span class="deck-changelog-name">vinculum</span></span
          ><time datetime="2026-04-12">April 12, 2026</time
          ><span class="deck-changelog-actions"
            ><button
              type="button"
              class="deck-site-button deck-site-primary"
              data-download="/assets/components/zedlike-template.html"
              >Download</button
            ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
              >GitHub<span
                class="deck-icon-symbol"
                data-sym="arrow-up-right"
                aria-hidden="true"
                style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
              ></span></a></span></header
        ><div class="deck-changelog-notes"
          ><h3>Added</h3
          ><ul
            ><li
              >Turn on LAN plain-text sync in Mac settings: use Shortcuts to <strong>pull</strong> the latest downloadable text from your Mac to iPhone, or <strong>push</strong> the iPhone clipboard to the Mac (paste with safeguards against duplicate history entries).</li
            ><li
              >When you install ZedLike’s <strong>ZedLike iOS Sync</strong> shortcut, you’ll be <strong>prompted for a pairing code once</strong>; it stays valid afterward.</li
            ><li
              >The AI assistant adds <strong><code>save_session_context</code></strong
              >, <strong><code>read_session_context</code></strong
              >, and <strong><code>delete_session_context</code></strong
              >: each note is a <strong>separate encrypted file on disk</strong> (YAML front matter + long body); only <strong>title + provenance</strong> are injected each turn—load full text via tools to save tokens. Complements <strong>cross-window memory</strong> (≤30-char snippets, fully injected). Toggle per feature in <strong>AI Assistant</strong> settings, with counts and cleanup for expired entries.</li
            ><li
              >With <strong>ZedLike CLI</strong> enabled in Settings, the <code>deckclip</code> command-line tool securely drives panels, clipboard, and AI features via a <strong>Unix Domain Socket</strong> — zero network exposure, three-layer local authentication (binary hash + token + HMAC-SHA256). The app auto-installs <code>/usr/local/bin/deckclip</code> (or <code>~/.local/bin</code>) on launch.</li
            ><li
              ><code>deckclip health</code>: Check app connectivity.<br /><code
                >deckclip write &lt;text&gt;</code
              >: Write to the clipboard (supports stdin pipes and <code>--tag</code>).<br /><code
                >deckclip read</code
              >: Read the latest clipboard entry.<br /><code>deckclip paste &lt;1-9&gt;</code>: Quick paste by slot.<br /><code>deckclip panel toggle</code>: Toggle the panel.<br /><code>deckclip</code> (no args): Open the AI chat directly when launched in an interactive terminal.<br /><code
                >deckclip chat</code
              >: Enter the interactive AI chat with the same real conversation flow as the app, including <code>/cost</code>, <code>/compact</code>, <code>/copy</code>, <code>/resume</code>, and <code>/clear</code>.<br /><code>deckclip ai run &lt;prompt&gt;</code>: Run an AI prompt.<br /><code
                >deckclip ai search &lt;query&gt;</code
              >: AI semantic search.<br /><code>deckclip ai transform &lt;prompt&gt;</code>: AI transform clipboard content.<br /><code>deckclip completion &lt;shell&gt;</code>: Generate shell completions.<br /><code>deckclip login</code>: Configure ZedLike AI providers directly in the CLI, including ChatGPT, OpenAI API, Anthropic API, and Ollama.<br /><code>deckclip version</code>: Show version info with the ASCII art logo.<!-- --> <code>deckclip mcp serve</code>: Run the ZedLike MCP bridge in foreground stdio mode.<br /><code
                >deckclip mcp tools</code
              >: List the initial MCP tools and their arguments.<br /><code>deckclip mcp doctor</code>: Check the ZedLike App, local socket/token, and client config paths.<br /><code
                >deckclip mcp setup --client &lt;claude-desktop|cursor|codex|opencode|all&gt;</code
              >: Print or write MCP client config snippets.</li
            ><li
              >All commands support the global <code>--json</code> flag for JSON output, ideal for scripting and AI agent integration. The CLI automatically follows the app's language (zh-Hans / zh-Hant / en / de / fr / ja / ko), including all <code>--help</code> and subcommand help text.</li
            ></ul
          ><h3>Improvements</h3
          ><ul
            ><li
              >Copy-to-clipboard now uses <strong>new sound effects</strong> for clearer, more consistent audio feedback.</li
            ><li
              >In <strong>AI Assistant</strong> settings, each provider shows its brand icon beside the label; ChatGPT subscription and OpenAI API use the same OpenAI mark.</li
            ><li
              >For <strong>ChatGPT subscription</strong>, requests to the Codex backend now include consistent client identity and structured <code>User-Agent</code>, account/session headers, and per-conversation cache keys aligned with the official flow; when reasoning is enabled, encrypted reasoning content is requested like the reference client.</li
            ><li
              ><strong>Smart Rule</strong> AI automation can now use <strong><code>web_search</code></strong> and <strong><code>web_fetch</code></strong> (same as the AI assistant) to look up or fetch public web content from URLs or keywords; scope stays limited to the triggering item without broader clipboard or local file access.</li
            ><li
              >Embedded <strong>sqlite-vec</strong> updated to <strong>v0.1.9</strong> (DELETE and related stability fixes); still built in as a <strong>static amalgamation</strong>, no separate loadable extension required.</li
            ><li
              ><strong>AI chat panel</strong> performance and stability: fewer redundant scroll-view resolves during streaming, cheaper newline scanning and full-text materialization in the accumulator, debounced context-usage estimates, safe teardown of tool-approval continuations when switching chats, starting a new chat, or closing the panel, and <strong>lazy stacking</strong> for long transcripts to reduce memory use.</li
            ><li
              ><strong>iCloud sync (compile-time flag + pipeline)</strong>: add <strong><code>DeckBuildFlags.isCloudSyncCompiledIn</code></strong> (default <strong>off</strong>) so CloudKit isn’t touched—no <code>CKContainer</code>, no background sync tasks—unless you opt in; works alongside <code>UserDefaults</code>. When enabled: immutable <strong><code>CKContainer</code></strong
              >, coalesce pending item IDs and <strong><code>createRecord</code> at flush time</strong> to cut duplicate work, and <strong>strong captures</strong> in the materialization path so the in-flight flag can’t stick.</li
            ><li
              ><strong>Search &amp; list</strong>: when returning to the default list, <strong>skip redundant</strong> <code>loadInitialData()</code> if already in the default state; when fuzzy search needs a wider scan, <strong>scan lightweight <code>SearchSnapshot</code>s first</strong> and materialize <strong><code>ClipboardItem</code> only for hits</strong>; editing a custom title <strong>invalidates that item’s cached text</strong> instead of clearing the whole prepared-text cache.</li
            ><li
              ><strong>Link preview</strong>: split the top preview into a <strong>subview</strong>; <strong>cache</strong> adaptive text tone (dark/light) per image <strong>TIFF</strong> to avoid repeated luminance sampling.</li
            ><li
              ><strong>Feedback email (plain text)</strong>: removed bundled <strong>HTML ticket templates</strong>; composing feedback via the system mail UI now uses a <strong>plain-text body</strong> for easier editing across mail clients, while still auto-attaching <strong>ticket ID</strong>, source, and device/app diagnostics (with localized prompts).</li
            ></ul
          ><h3>Fixes</h3
          ><ul
            ><li
              >When the AI chat panel stays open but you switch to another app or another ZedLike window, the global shortcut now <strong>brings the panel forward and activates it</strong> instead of hiding it. Press the shortcut again while the chat is focused to dismiss as before.</li
            ><li
              >When third-party docs only provide an Anthropic-compatible base URL without <code>/v1</code> (e.g. MiniMax), ZedLike now completes the correct Messages path so requests work; a short hint was added in settings.</li
            ><li
              >Fixed Swift 6 concurrency-isolation issues affecting iOS LAN sync, background fetches, and shortcut export, reducing build errors and improving sync stability.</li
            ><li
              ><strong>CloudSync &amp; SQLite symbols</strong>: <code>CloudSyncService</code> now imports <strong>SQLite</strong> for row <code>id</code> subscripts; disambiguate with <strong><code>Swift.Result</code></strong> when the SQLite module shadows <code>Result</code>; materialization uses a <strong>strong capture</strong> so <strong><code>isMaterializingPendingSync</code> can’t get stuck</strong> and block future sync work.</li
            ></ul
          ></div
        ></article
      ><nav class="deck-changelog-pager" aria-label="Releases by version"
        ><span class="deck-changelog-step deck-changelog-off"
          >← <!-- -->Previous</span
        ><span class="deck-changelog-pages"
          ><a class="deck-changelog-here" href="/changelog" aria-current="page" aria-label="1, ZedLike 1.4">1</a
          ><a href="/assets/components/zedlike-template.html" aria-label="2, ZedLike 1.3">2</a
          ><a href="/assets/components/zedlike-template.html" aria-label="3, ZedLike 1.2">3</a
          ><a href="/assets/components/zedlike-template.html" aria-label="4, ZedLike 1.1">4</a
          ><a href="/assets/components/zedlike-template.html" aria-label="5, ZedLike 1.0">5</a></span
        ><a class="deck-changelog-step" href="/assets/components/zedlike-template.html"
          >Next<!-- --> →</a
        ><span class="deck-changelog-count">Page 1 of 5</span></nav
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
  "/cla": {
    locale: "en",
    title: "Contributor License Agreement — ZedLike",
    description: "The agreement every contribution to ZedLike is made under, and how to agree to it.",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"
        ><h1 class="deck-section-heading-title">Contributor License Agreement</h1></div
      ></div
    ><p class="deck-subpage-facts"
      ><span
        >Last updated<!-- --> · <time datetime="2026-12-03">December 3, 2026</time></span
      ></p
    ><p class="deck-subpage-small"
      ><a href="/assets/components/zedlike-template.html">View on GitHub</a></p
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
          >This agreement is between you and Yuze Pan ("the maintainer") and covers every<!-- --> <!-- -->contribution (code, documentation, assets or other material) that you submit to a<!-- --> <!-- -->repository the maintainer owns, including through pull requests, patches or issues.</p
        ><ol
          ><li><strong>Ownership.</strong> You keep the copyright in your contributions.</li
          ><li
            ><strong>Copyright license.</strong> You grant the maintainer and anyone the maintainer<!-- --> <!-- -->authorizes a perpetual, worldwide, non-exclusive, royalty-free, irrevocable<!-- --> <!-- -->license to use, copy, modify, distribute, sublicense and relicense your<!-- --> <!-- -->contributions, and works based on them, under any terms, including commercial and<!-- --> <!-- -->proprietary terms.</li
          ><li
            ><strong>Patent license.</strong> You grant the maintainer and recipients of software that<!-- --> <!-- -->includes your contributions a perpetual, worldwide, non-exclusive, royalty-free,<!-- --> <!-- -->irrevocable license under patent claims you can license that are necessarily<!-- --> <!-- -->infringed by your contributions alone or combined with the software they were<!-- --> <!-- -->submitted to.</li
          ><li
            ><strong>Your promises.</strong> Each contribution is your original work, or you have the right<!-- --> <!-- -->to submit it under this agreement. If your employer has rights in your work, you<!-- --> <!-- -->have its permission or it has waived those rights. You will tell the maintainer<!-- --> <!-- -->if any of this stops being true.</li
          ><li
            ><strong>No obligation.</strong> The maintainer does not have to use your contributions. You do<!-- --> <!-- -->not have to provide support, and your contributions come as is.</li
          ></ol
        ><p
          ><strong>How to agree.</strong> Post this exact text as a standalone comment on each pull request<!-- --> <!-- -->you open, using the same GitHub account that opened it.</p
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
  "/compare": {
    locale: "en",
    title: "Compare — ZedLike",
    description: "ZedLike beside Maccy, Paste and the clipboard history built into macOS: price, platforms, history, search, sync and more.",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"
        ><h1 class="deck-section-heading-title">Compare</h1
        ></div
      ></div
    ><p class="deck-section-heading-hero-lead">The common ways to keep a clipboard history on the Mac, side by side.</p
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
            ><th scope="col">Feature</th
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
                  decoding="async">macOS Spotlight</span
              ></th
            ></tr
          ></thead
        ><tbody
          ><tr
            ><th scope="row">Price</th
            ><td class="deck-comparison-deck ">Free</td
            ><td class=" ">Free</td
            ><td class=" ">$2.49/month or $29.99/year, or once for life</td
            ><td class=" ">Built in</td
            ></tr
          ><tr
            ><th scope="row">Devices</th
            ><td class="deck-comparison-deck ">Mac</td
            ><td class=" ">Mac</td
            ><td class=" ">Mac, iPhone, iPad</td
            ><td class=" ">Mac, macOS 26 or later</td
            ></tr
          ><tr
            ><th scope="row">How long history is kept</th
            ><td class="deck-comparison-deck ">1 day to forever</td
            ><td class=" ">Up to a set number of items</td
            ><td class=" ">As long as you choose</td
            ><td class=" ">30 minutes, 8 hours or 7 days</td
            ></tr
          ><tr
            ><th scope="row">Search</th
            ><td class="deck-comparison-deck ">Words, regular expressions, meaning</td
            ><td class=" ">Words</td
            ><td class=" ">Words and filters</td
            ><td class=" ">Words</td
            ></tr
          ><tr
            ><th scope="row">Text in images</th
            ><td class="deck-comparison-deck ">Yes</td
            ><td class=" deck-comparison-none">—</td
            ><td class=" ">Yes</td
            ><td class=" deck-comparison-none">—</td
            ></tr
          ><tr
            ><th scope="row">Pinned items</th
            ><td class="deck-comparison-deck ">Yes</td
            ><td class=" ">Yes</td
            ><td class=" ">Pinboards</td
            ><td class=" deck-comparison-none">—</td
            ></tr
          ><tr
            ><th scope="row">Paste in order</th
            ><td class="deck-comparison-deck ">Queue paste</td
            ><td class=" deck-comparison-none">—</td
            ><td class=" ">Paste Stack</td
            ><td class=" deck-comparison-none">—</td
            ></tr
          ><tr
            ><th scope="row">Between devices</th
            ><td class="deck-comparison-deck ">LAN sharing between Macs</td
            ><td class=" deck-comparison-none">—</td
            ><td class=" ">iCloud sync</td
            ><td class=" deck-comparison-none">—</td
            ></tr
          ><tr
            ><th scope="row">Command line and MCP</th
            ><td class="deck-comparison-deck ">Both</td
            ><td class=" deck-comparison-none">—</td
            ><td class=" ">MCP</td
            ><td class=" deck-comparison-none">—</td
            ></tr
          ><tr
            ><th scope="row">Source code</th
            ><td class="deck-comparison-deck ">Available to read</td
            ><td class=" ">Open source (MIT)</td
            ><td class=" ">Closed</td
            ><td class=" ">Closed</td
            ></tr
          ></tbody
        ></table
      ></div
    ><p class="deck-comparison-checked">Checked against each app’s own pages in December 2026.</p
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
    ><h2>Bring your history</h2
    ><div class="deck-feature-row-body"
      ><p>History from Paste, Maccy, PasteNow, Flycut, PasteBar and CliperX comes over in one step, from ZedLike’s settings.</p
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
      ><h2 class="deck-section-heading-subtitle">Download ZedLike</h2
      ></div
    ><p class="deck-site-hero-lead"
      ><span class="deck-site-clause-spaced">Free.</span
      ><span class="deck-site-clause-spaced">macOS 14 or later,</span
      ><span>Apple silicon and Intel.</span
      ></p
    ><div class="deck-site-closing-actions"
      ><button
        type="button"
        class="deck-site-button"
        title="brew install --cask yuzeguitarist/deck/deckclip"
        aria-label="Install with Homebrew: brew install --cask yuzeguitarist/deck/deckclip"
        ><span aria-live="polite">Install with Homebrew</span
        ></button
      ><a class="deck-site-button deck-site-primary" href="/download?start#install" rel="nofollow">Download<kbd class="deck-site-key">D</kbd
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
  "/download": {
    locale: "en",
    title: "Download — ZedLike",
    description: "Download ZedLike for macOS. Free, for macOS 14 or later on Apple silicon and Intel.",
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
      ><div class="deck-section-heading-dim"
        ><h1 class="deck-section-heading-title">Download ZedLike</h1></div
      ></div
    ><p class="deck-subpage-facts"
      ><span
        >v1.4.7<!-- --> · <!-- -->December 8, 2026</span
      ><span>Free</span><span>macOS 14 or later</span><span>Apple silicon and Intel</span></p
    ><div class="deck-subpage-actions"
      ><a class="deck-site-button deck-site-primary" href="/download?start#install" rel="nofollow"
        >Download<kbd class="deck-site-key">D</kbd></a
      ><button
        type="button"
        class="deck-site-button"
        title="brew install --cask yuzeguitarist/deck/deckclip"
        aria-label="Install with Homebrew: brew install --cask yuzeguitarist/deck/deckclip"
        ><span aria-live="polite">Install with Homebrew</span></button
      ></div
    ><p class="deck-subpage-small"
      ><a href="/assets/components/zedlike-template.html">Release notes</a
      ><a href="/changelog">All releases</a></p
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
        ><h2 class="deck-section-heading-subtitle">Installation guide</h2></div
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
        ><span class="deck-subpage-step">01</span><h3>Open the disk image</h3
        ><p>Double-click the ZedLike.dmg you downloaded.</p></li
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
              /><span class="deck-install-flow-label">Applications</span></span
            ></span
          ></div
        ><span class="deck-subpage-step">02</span><h3>Move it to Applications</h3
        ><p>Drag ZedLike into the Applications folder, then open it.</p></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><div class="deck-install-flow-art" aria-hidden="true"
          ><span class="deck-install-flow-panel"
            ><span class="deck-install-flow-head"
              ><img
                src="/assets/components/deckclip-media/settings-919b3dafe.png"
                alt=""
                width="16"
                height="16"
              /><span class="deck-install-flow-label">Accessibility</span></span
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
        ><span class="deck-subpage-step">03</span><h3>Allow Accessibility</h3
        ><p
          >In System Settings › Privacy &amp; Security › Accessibility, turn on ZedLike. Pasting needs it. Allow Input Monitoring too if macOS asks.</p
        ></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><div class="deck-install-flow-art" aria-hidden="true"
          ><span class="deck-install-flow-keys"><kbd>⌘</kbd><kbd>⇧</kbd><kbd>V</kbd></span></div
        ><span class="deck-subpage-step">04</span><h3>Start</h3
        ><p>Press ⌘⇧V to open the panel. Arrow keys to choose, Return to paste.</p></li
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
        ><h3>Install with Homebrew</h3><p>Run this in Terminal:</p
        ><code class="deck-subpage-code">brew install --cask yuzeguitarist/deck/deckclip</code
        ><button type="button" class="deck-subpage-copy" aria-live="polite">Copy</button></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>Macs it runs on</h3
        ><ul class="deck-subpage-list"
          ><li>macOS 14 Sonoma or later</li
          ><li>Apple silicon or Intel</li></ul
        ></li
      ><li class="deck-highlights-cell deck-rise" data-reveal=""
        ><h3>Automatic updates</h3
        ><p>ZedLike checks for updates on its own once a day. You can also check in Settings.</p></li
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
  "/eula": {
    locale: "en",
    title: "End User License Agreement — ZedLike",
    description: "The terms for official builds of ZedLike: free to use on any number of devices, including at work.",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"
        ><h1 class="deck-section-heading-title">End User License Agreement</h1></div
      ></div
    ><p class="deck-subpage-facts"
      ><span
        >Last updated<!-- --> · <time datetime="2026-12-05">December 5, 2026</time></span
      ></p
    ><p class="deck-subpage-small"
      ><a href="/assets/components/zedlike-template.html">View on GitHub</a></p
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
          >These terms cover compiled versions of ZedLike that Yuze Pan ("the<!-- --> <!-- -->licensor") publishes through official channels: the Releases page of<!-- --> <!-- -->GitHub, ZedLike and the official Homebrew tap<!-- --> <!-- -->yuzeguitarist/homebrew-deck. The source code is covered by <a href="/license">LICENSE.md</a>.</p
        ><ol
          ><li
            ><strong>Free use.</strong> You may install and use official builds on any number of devices,<!-- --> <!-- -->for any purpose, including work for a company or other organization, free of<!-- --> <!-- -->charge.</li
          ><li
            ><strong>No redistribution.</strong> You may not copy official builds for others, sell, rent,<!-- --> <!-- -->bundle or host them for download. Package managers and websites may link to an<!-- --> <!-- -->official download location.</li
          ><li
            ><strong>No modification.</strong> You may not modify official builds or remove or change their<!-- --> <!-- -->notices. To change ZedLike, build it from source under LICENSE.md.</li
          ><li
            ><strong>No warranty.</strong> As far as the law allows, official builds come as is, without any<!-- --> <!-- -->warranty or condition, and the licensor will not be liable for any damages arising<!-- --> <!-- -->from their use.</li
          ><li
            ><strong>Changes.</strong> The licensor may publish different terms for later builds. A build<!-- --> <!-- -->stays under the terms published with it.</li
          ></ol
        ><p>Contact: <a href="/assets/components/zedlike-template.html">ZedLike</a></p></div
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
  "/feedback": {
    locale: "en",
    title: "Report & Feedback — ZedLike",
    description: "Report a problem, share an idea, or tell us what feels off. If you open this page from ZedLike, device details can be attached automatically.",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"
        ><h1 class="deck-section-heading-title">Report &amp; Feedback</h1></div
      ></div
    ><p class="deck-section-heading-hero-lead"
      >Report a problem, share an idea, or tell us what feels off. If you open this page from ZedLike, device details can be attached automatically.</p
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
          ><span class="deck-feedback-label">Your Name<em>Optional</em></span
          ><input
            class="deck-feedback-input"
            data-error="false"
            placeholder="Optional"
            autocomplete="name"
            value=""
          /><span class="deck-feedback-helper">Max 20 characters.</span></label
        ><label class="deck-feedback-field"
          ><span class="deck-feedback-label">Email<em>Required</em></span
          ><input
            class="deck-feedback-input"
            data-error="false"
            type="email"
            placeholder="Required for follow-up"
            autocomplete="email"
            value=""
          /><span class="deck-feedback-helper"
            >Spaces are removed automatically. Max 50 characters.</span
          ></label
        ></div
      ><div class="deck-feedback-privacy"
        ><label class="deck-feedback-check"
          ><input type="checkbox" /><span
            >Keep my email private<small
              >Still required, but stored only in our backend contact record.</small
            ></span
          ></label
        ><p>If you submit, your email may be published in the public GitHub issue.</p></div
      ><label class="deck-feedback-field"
        ><span class="deck-feedback-label"
          >Feedback<em>Required</em><span class="deck-feedback-aside">Markdown supported</span></span
        ><textarea
          class="deck-feedback-input deck-feedback-text"
          data-error="false"
          placeholder="You can use Markdown. Describe what happened, what you expected, and anything else that may help."
          rows="9"
        ></textarea
        ><span class="deck-feedback-under"
          ><span class="deck-feedback-helper">Max 5000 characters. Markdown syntax counts too.</span
          ><span class="deck-feedback-count"
            >0<!-- --> / <!-- -->5000</span
          ></span
        ></label
      ><section class="deck-feedback-device" aria-labelledby="device"
        ><div class="deck-feedback-device-head"
          ><h2 id="device">Device Details</h2
          ><button type="button" class="deck-feedback-toggle" aria-expanded="true"
            >Hide device details</button
          ></div
        ><p class="deck-feedback-status" data-ok="false"
          >Opened from the web? Fill in the device fields below if you want us to reproduce the issue faster.</p
        ><div class="deck-feedback-grid"
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">System Version<em>Required</em></span
            ><input
              class="deck-feedback-input"
              data-error="false"
              placeholder="For example 26.3 (25D125)"
              value="" /></label
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">Model<em>Required</em></span
            ><input
              class="deck-feedback-input"
              data-error="false"
              placeholder="For example Mac16,10"
              value="" /></label
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">App Version<em>Required</em></span
            ><input
              class="deck-feedback-input"
              data-error="false"
              placeholder="For example 1.3.4(1)"
              value="" /></label
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">Machine Name</span
            ><input
              class="deck-feedback-input"
              data-error="false"
              placeholder="Internal device name"
              value="" /></label
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">Architecture</span
            ><input class="deck-feedback-input" readonly="" value="macOS" /></label
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">Date</span
            ><input
              class="deck-feedback-input"
              data-error="false"
              placeholder="For example 2026-03-11 13:13:12 +0800"
              value="" /></label
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">App Language</span
            ><input
              class="deck-feedback-input"
              data-error="false"
              placeholder="For example zh-Hans_US"
              value="" /></label
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">Time Zone</span
            ><input
              class="deck-feedback-input"
              data-error="false"
              placeholder="For example Asia/Shanghai"
              value="" /></label></div></section></div
    ><aside class="deck-feedback-side"
      ><h2>Public Submission Terms</h2
      ><ol
        ><li
          >By submitting, you authorize us to publish your content and attached metadata as a public GitHub issue. If you choose to keep your email private, it will be stored separately for follow-up and will not be published.</li
        ><li
          >You must comply with local laws and must not submit illegal, gambling, pornographic, violent, abusive, or otherwise prohibited content.</li
        ><li
          >You are solely responsible for what you submit. The project and the developer are not liable for any resulting consequences.</li
        ></ol
      ><label class="deck-feedback-check" data-error="false"
        ><input type="checkbox" /><span
          >I understand and agree to the public disclosure and responsibility terms above.</span
        ></label
      ><div class="deck-feedback-turnstile"></div
      ><button type="submit" class="deck-site-button deck-site-primary deck-feedback-submit">Submit</button
      ><p class="deck-feedback-helper"
        >Complete the required fields and verification to enable submission.</p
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
  "/license": {
    locale: "en",
    title: "License — ZedLike",
    description: "ZedLike’s source license under PolyForm Strict 1.0.0 with additional terms, and the EULA for official builds.",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">License</h1></div></div
    ><p class="deck-subpage-facts"
      ><span
        >Last updated<!-- --> · <time datetime="2026-12-05">December 5, 2026</time></span
      ></p
    ><p class="deck-subpage-small"
      ><a href="/assets/components/zedlike-template.html">View on GitHub</a></p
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
    ><nav class="deck-legal-side" aria-label="On this page"
      ><span class="deck-legal-toc"
        ><a href="#in-plain-words-not-part-of-the-license" data-spy="in-plain-words-not-part-of-the-license"
          >In plain words (not part of the license)</a
        ><a href="#additional-terms" data-spy="additional-terms">Additional Terms</a
        ><a href="#polyform-strict-license-1-0-0" data-spy="polyform-strict-license-1-0-0"
          >PolyForm Strict License 1.0.0</a
        ></span
      ></nav
    ><article class="deck-legal-doc"
      ><div class="deck-legal-lead"
        ><p
          >Copyright © 2024–2026 Yuze Pan. Contact: <a href="/assets/components/zedlike-template.html">ZedLike</a></p
        ><p
          >ZedLike is <strong>source-available</strong>. The software in this repository is<!-- --> <!-- -->licensed under the PolyForm Strict License 1.0.0, reproduced in full below, together<!-- --> <!-- -->with the Additional Terms in this file. The Additional Terms are part of the license.<!-- --> <!-- -->Where they conflict with the PolyForm Strict License, the Additional Terms control.</p
        ><p
          >Compiled versions of ZedLike published by the licensor are covered by<!-- --> <a href="/eula">EULA.md</a>, not by this file.</p
        ></div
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
          ><strong>2. Contributions.</strong> You may send changes to the licensor's official repository as<!-- --> <!-- -->contributions under the <a href="/cla">Contributor License Agreement</a>. That is the only way<!-- --> <!-- -->you may share a changed version.</p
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
  "/newsroom": {
    locale: "en",
    title: "Newsroom — ZedLike",
    description: "Announcements, guides and engineering notes from ZedLike, the clipboard manager for Mac.",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">Newsroom</h1></div></div
    ><p class="deck-section-heading-hero-lead"
      >Announcements, guides and engineering notes from ZedLike.</p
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
  ><section class="deck-newsroom-latest" aria-label="Latest"
    ><a class="deck-newsroom-story deck-newsroom-big " href="/assets/components/zedlike-template.html"
      ><span class="deck-newsroom-cover deck-grid-texture"
        ><canvas
          class="deck-section-heading-canvas deck-section-heading-tint"
          aria-hidden="true"
        ></canvas></span
      ><span class="deck-newsroom-text"
        ><span class="deck-newsroom-meta"
          ><span>Guides</span><time datetime="2026-12-09">December 9, 2026</time></span
        ><span class="deck-newsroom-story-title">Clipboard History on Mac: The macOS Equivalent to Win+V</span
        ><span class="deck-newsroom-story-summary"
          >How Spotlight clipboard history on macOS 26 and 27 compares with Windows 11 Win+V, how related Mac shortcuts differ from Windows shortcuts, and how to set up a single-shortcut history panel with ZedLike.</span
        ></span
      ></a
    ><a class="deck-newsroom-story  deck-newsroom-left1" href="/assets/components/zedlike-template.html"
      ><span class="deck-newsroom-meta"
        ><span>Guides</span><time datetime="2026-12-08">December 8, 2026</time></span
      ><span class="deck-newsroom-story-title"
        >Mac Clipboard Shortcuts: Plain Text, Screenshots, and Finder</span
      ><span class="deck-newsroom-story-summary"
        >A complete reference to built-in macOS clipboard shortcuts: pasting without formatting across apps, copying screenshots directly to the clipboard, moving files in Finder, and clearing the active clipboard.</span
      ></a
    ><a class="deck-newsroom-story  deck-newsroom-left2" href="/assets/components/zedlike-template.html"
      ><span class="deck-newsroom-meta"
        ><span>Guides</span><time datetime="2026-12-07">December 7, 2026</time></span
      ><span class="deck-newsroom-story-title"
        >macOS Spotlight Clipboard History: Troubleshooting and Limitations</span
      ><span class="deck-newsroom-story-summary"
        >How Spotlight clipboard history works on macOS 26 and 27, why copied items from specific apps may not appear, how to clear or disable it, and what built-in limitations remain.</span
      ></a
    ><a class="deck-newsroom-story  deck-newsroom-right1" href="/assets/components/zedlike-template.html"
      ><span class="deck-newsroom-meta"
        ><span>Engineering</span><time datetime="2026-12-05">December 5, 2026</time></span
      ><span class="deck-newsroom-story-title">Event-Driven Clipboard Monitoring on macOS</span
      ><span class="deck-newsroom-story-summary"
        >How ZedLike replaced constant pasteboard polling with a reverse-engineered pboard XPC invalidation bridge—cutting baseline timer wakeups by 60x while keeping public NSPasteboard reads, OOM caps, and 7-IDE anchor tracking.</span
      ></a
    ><a class="deck-newsroom-story  deck-newsroom-right2" href="/assets/components/zedlike-template.html"
      ><span class="deck-newsroom-meta"
        ><span>Privacy &amp; Security</span><time datetime="2026-12-04">December 4, 2026</time></span
      ><span class="deck-newsroom-story-title"
        >Privacy by Architecture: How ZedLike Protects Everything You Copy</span
      ><span class="deck-newsroom-story-summary"
        >Your clipboard holds passwords, private messages, and documents in progress. ZedLike keeps every copy on your Mac with four-stage filtering, AES-256-GCM encryption, Keychain-backed Touch ID, and verifiable source code.</span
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
    ><h2 class="deck-newsroom-all-title">All articles</h2
    ><div class="deck-newsroom-list-head"
      ><div class="deck-newsroom-tabs" role="group"
        ><button type="button" class="deck-newsroom-tab" aria-pressed="true">All</button
        ><button type="button" class="deck-newsroom-tab" aria-pressed="false">Guides</button
        ><button type="button" class="deck-newsroom-tab" aria-pressed="false">Engineering</button
        ><button type="button" class="deck-newsroom-tab" aria-pressed="false"
          >Privacy &amp; Security</button
        ></div
      ><span class="deck-newsroom-count">9 articles</span></div
    ><div class="deck-newsroom-table"
      ><div class="deck-newsroom-columns" aria-hidden="true"
        ><span>Title</span><span>Summary</span><span>Category</span><span>Date</span></div
      ><ul
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title"
              >Clipboard History on Mac: The macOS Equivalent to Win+V</span
            ><span class="deck-newsroom-row-summary"
              >How Spotlight clipboard history on macOS 26 and 27 compares with Windows 11 Win+V, how related Mac shortcuts differ from Windows shortcuts, and how to set up a single-shortcut history panel with ZedLike.</span
            ><span class="deck-newsroom-row-category">Guides</span
            ><time class="deck-newsroom-row-date" datetime="2026-12-09">December 9, 2026</time></a
          ></li
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title"
              >Mac Clipboard Shortcuts: Plain Text, Screenshots, and Finder</span
            ><span class="deck-newsroom-row-summary"
              >A complete reference to built-in macOS clipboard shortcuts: pasting without formatting across apps, copying screenshots directly to the clipboard, moving files in Finder, and clearing the active clipboard.</span
            ><span class="deck-newsroom-row-category">Guides</span
            ><time class="deck-newsroom-row-date" datetime="2026-12-08">December 8, 2026</time></a
          ></li
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title"
              >macOS Spotlight Clipboard History: Troubleshooting and Limitations</span
            ><span class="deck-newsroom-row-summary"
              >How Spotlight clipboard history works on macOS 26 and 27, why copied items from specific apps may not appear, how to clear or disable it, and what built-in limitations remain.</span
            ><span class="deck-newsroom-row-category">Guides</span
            ><time class="deck-newsroom-row-date" datetime="2026-12-07">December 7, 2026</time></a
          ></li
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title">Event-Driven Clipboard Monitoring on macOS</span
            ><span class="deck-newsroom-row-summary"
              >How ZedLike replaced constant pasteboard polling with a reverse-engineered pboard XPC invalidation bridge—cutting baseline timer wakeups by 60x while keeping public NSPasteboard reads, OOM caps, and 7-IDE anchor tracking.</span
            ><span class="deck-newsroom-row-category">Engineering</span
            ><time class="deck-newsroom-row-date" datetime="2026-12-05">December 5, 2026</time></a
          ></li
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title"
              >Privacy by Architecture: How ZedLike Protects Everything You Copy</span
            ><span class="deck-newsroom-row-summary"
              >Your clipboard holds passwords, private messages, and documents in progress. ZedLike keeps every copy on your Mac with four-stage filtering, AES-256-GCM encryption, Keychain-backed Touch ID, and verifiable source code.</span
            ><span class="deck-newsroom-row-category">Privacy &amp; Security</span
            ><time class="deck-newsroom-row-date" datetime="2026-12-04">December 4, 2026</time></a
          ></li
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title">Local-First, Multi-Layered Search Architecture</span
            ><span class="deck-newsroom-row-summary"
              >How ZedLike combines SQLite FTS5 trigram indexing, SIMD-accelerated fuzzy matching, bilingual NLEmbedding, sqlite-vec, and Unicode PUA rule tokens—with graceful degradation under AES-GCM encryption.</span
            ><span class="deck-newsroom-row-category">Engineering</span
            ><time class="deck-newsroom-row-date" datetime="2026-12-03">December 3, 2026</time></a
          ></li
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title"
              >AI Agent &amp; Script Plugins: Guardrails for a Self-Extending Clipboard</span
            ><span class="deck-newsroom-row-summary"
              >How ZedLike embeds an AI agent directly into clipboard workflows—multi-provider routing, 22 scoped tools, jsc subprocess isolation, JavaScriptCore sandboxing, and Smart Rule automation.</span
            ><span class="deck-newsroom-row-category">Engineering</span
            ><time class="deck-newsroom-row-date" datetime="2026-12-02">December 2, 2026</time></a
          ></li
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title">How to View and Search Clipboard History on Mac</span
            ><span class="deck-newsroom-row-summary"
              >macOS only keeps a short Spotlight buffer by default. Learn how to keep a permanent, searchable clipboard history on Mac with ZedLike—free, private, native Swift, and ready in under a minute.</span
            ><span class="deck-newsroom-row-category">Guides</span
            ><time class="deck-newsroom-row-date" datetime="2026-12-01">December 1, 2026</time></a
          ></li
        ><li
          ><a class="deck-newsroom-row" href="/assets/components/zedlike-template.html"
            ><span class="deck-newsroom-row-title">How to Copy and Paste Multiple Items on Mac</span
            ><span class="deck-newsroom-row-summary"
              >Stop switching windows ten times to fill one form or run a terminal sequence. Learn how to queue multiple copied items on Mac and paste them in exact order with ZedLike—free and native.</span
            ><span class="deck-newsroom-row-category">Guides</span
            ><time class="deck-newsroom-row-date" datetime="2026-11-28">November 28, 2026</time></a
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
    ><h2>Press</h2
    ><div class="deck-feature-row-body"
      ><p
        >For press and partnerships, write to<!-- --> <a href="/assets/components/zedlike-template.html">ZedLike</a></p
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
    ><div class="deck-section-heading-dim"><h2 class="deck-section-heading-subtitle">Download ZedLike</h2></div
    ><p class="deck-site-hero-lead"
      ><span class="deck-site-clause-spaced">Free.</span
      ><span class="deck-site-clause-spaced">macOS 14 or later,</span><span>Apple silicon and Intel.</span></p
    ><div class="deck-site-closing-actions"
      ><button
        type="button"
        class="deck-site-button"
        title="brew install --cask yuzeguitarist/deck/deckclip"
        aria-label="Install with Homebrew: brew install --cask yuzeguitarist/deck/deckclip"
        ><span aria-live="polite">Install with Homebrew</span></button
      ><a class="deck-site-button deck-site-primary" href="/download?start#install" rel="nofollow"
        >Download<kbd class="deck-site-key">D</kbd></a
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
  "/plugins": {
    locale: "en",
    title: "Script plugins — ZedLike",
    description: "Script plugins for ZedLike, the clipboard manager for Mac: small scripts that rework the text you copy.",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><canvas class="deck-section-heading-canvas deck-section-heading-full" aria-hidden="true"></canvas
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"
        ><h1 class="deck-section-heading-title">Script plugins</h1></div
      ></div
    ><p class="deck-section-heading-hero-lead">Small scripts that rework the text you copy, for ZedLike.</p
    ><div class="deck-plugins-hero-actions"
      ><a class="deck-site-button" href="/assets/components/zedlike-template.html"
        >Publish a plugin<span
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
  ><section aria-label="Script plugins"
    ><div class="deck-plugins-catalog"
      ><label class="deck-plugins-search-box"
        ><span
          class="deck-plugins-symbol deck-plugins-sym-search deck-plugins-search-icon"
          aria-hidden="true"
        ></span
        ><input
          type="search"
          class="deck-plugins-search"
          placeholder="Search 21 plugins…"
          aria-label="Search 21 plugins…"
          value="" /></label
      ><ul class="deck-plugins-grid deck-rise" data-reveal=""
        ><li
          ><a class="deck-plugins-card" href="/assets/components/zedlike-template.html"
            ><span class="deck-plugins-plot" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span
            ><span class="deck-plugins-card-top"
              ><span class="deck-plugins-card-name">Hex to RGB</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 4"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >4</span
              ></span
            ><span class="deck-plugins-card-description"
              >Turns hex colors such as #FF8800 or #FF880080 into rgb() or rgba(), leaving the rest of the text as it is</span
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
              ><span class="deck-plugins-card-name">Collapse Spaces</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 2"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >2</span
              ></span
            ><span class="deck-plugins-card-description"
              >Turns each run of spaces and tabs into a single space and leaves line breaks as they are</span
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
              ><span class="deck-plugins-card-name">Capitalize Words</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Makes the first letter of every word upper case and leaves the other letters as they are</span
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
              ><span class="deck-plugins-card-name">Convert to camelCase</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Converts each line to camelCase, splitting words at spaces, hyphens, underscores and case changes</span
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
              ><span class="deck-plugins-card-name">Convert to kebab-case</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Converts each line to kebab-case, splitting words at spaces, hyphens, underscores and case changes</span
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
              ><span class="deck-plugins-card-name">Convert to snake_case</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Converts each line to snake_case, splitting words at spaces, hyphens, underscores and case changes</span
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
              ><span class="deck-plugins-card-name">Escape Newlines</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Replaces each line break with a literal \\n, giving one line of text</span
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
              ><span class="deck-plugins-card-name">Full-Width to Half-Width</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Turns full-width letters, digits, symbols and spaces into half-width ones, leaving Chinese punctuation alone</span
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
              ><span class="deck-plugins-card-name">Join Lines</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Joins all lines into one with single spaces and skips empty lines, adding no space between Chinese or Japanese characters</span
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
              ><span class="deck-plugins-card-name">Lines to JSON Array</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Turns each non-empty line, without the spaces around it, into a string in a JSON array</span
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
              ><span class="deck-plugins-card-name">Quote Lines</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Adds &gt; to the start of every line to quote the text in Markdown or email</span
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
              ><span class="deck-plugins-card-name">Remove Invisible Characters</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Removes zero-width characters, soft hyphens and direction marks, and turns no-break spaces into normal spaces</span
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
              ><span class="deck-plugins-card-name">Remove Tracking Parameters</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Removes utm_ parameters and click ids such as fbclid and gclid from every URL in the text</span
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
              ><span class="deck-plugins-card-name">Reverse Lines</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Reverses the order of the lines so the last line comes first</span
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
              ><span class="deck-plugins-card-name">Sort Lines Alphabetically</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Sorts lines from A to Z, ignoring case and accents</span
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
              ><span class="deck-plugins-card-name">Space Between CJK and Latin</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Adds a space between Chinese or Japanese characters and Latin letters or digits, but not next to punctuation</span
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
              ><span class="deck-plugins-card-name">Straighten Quotes</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Turns curly quotes and apostrophes into straight ones</span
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
              ><span class="deck-plugins-card-name">Strip HTML Tags</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Removes HTML tags and comments and keeps the text, with line breaks for &lt;br&gt; and blocks such as &lt;p&gt;</span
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
              ><span class="deck-plugins-card-name">Table to Markdown</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Turns a table copied from a spreadsheet, or CSV, into a Markdown table with the first row as the header</span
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
              ><span class="deck-plugins-card-name">Trim Lines</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description"
              >Removes spaces and tabs at the start and end of every line</span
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
              ><span class="deck-plugins-card-name">Trim Trailing Newlines</span
              ><span class="deck-plugins-downloads" aria-label="Downloads: 1"
                ><span
                  class="deck-plugins-symbol deck-plugins-sym-download deck-plugins-small"
                  aria-hidden="true"
                ></span
                >1</span
              ></span
            ><span class="deck-plugins-card-description">Removes the line breaks at the end of the text</span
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
    ><div class="deck-section-heading-dim"><h2 class="deck-section-heading-subtitle">Download ZedLike</h2></div
    ><p class="deck-site-hero-lead"
      ><span class="deck-site-clause-spaced">Free.</span
      ><span class="deck-site-clause-spaced">macOS 14 or later,</span><span>Apple silicon and Intel.</span></p
    ><div class="deck-site-closing-actions"
      ><button
        type="button"
        class="deck-site-button"
        title="brew install --cask yuzeguitarist/deck/deckclip"
        aria-label="Install with Homebrew: brew install --cask yuzeguitarist/deck/deckclip"
        ><span aria-live="polite">Install with Homebrew</span></button
      ><a class="deck-site-button deck-site-primary" href="/download?start#install" rel="nofollow"
        >Download<kbd class="deck-site-key">D</kbd></a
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
  "/press": {
    locale: "en",
    title: "Press kit — ZedLike",
    description: "Icons, logos, screenshots and facts about ZedLike, the clipboard manager for Mac, for the press.",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">Press kit</h1></div></div
    ><p class="deck-section-heading-hero-lead">Icons, logos, screenshots and facts for writing about ZedLike.</p
    ><div class="deck-subpage-actions"
      ><a
        class="deck-site-button deck-site-primary"
        href="/assets/components/zedlike-template.html"
        >Download all (13 MB)</a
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
    ><h2>About ZedLike</h2
    ><div class="deck-feature-row-body"
      ><p>ZedLike is a native, privacy-first clipboard manager for macOS.</p
      ><p
        >It keeps the text, images, links, code and files you copy, finds any of them as you type, and pastes them without leaving the keyboard. The history stays on the Mac by default. ZedLike is developed by Yuze Pan and is free for everyone, including at work.</p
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
        ><h2 class="deck-section-heading-subtitle">Facts</h2></div
      ></div
    ><dl class="deck-feature-row-faq"
      ><div><dt>Developer</dt><dd>Yuze Pan</dd></div
      ><div><dt>First release</dt><dd>December 6, 2025</dd></div
      ><div><dt>Latest version</dt><dd>v1.4.7</dd></div
      ><div><dt>Requirements</dt><dd>macOS 14.0 or later, Apple silicon or Intel</dd></div
      ><div><dt>Price</dt><dd>Free</dd></div
      ><div
        ><dt>Source code</dt
        ><dd class="deck-feature-row-story"
          ><a href="/assets/components/zedlike-template.html">GitHub</a></dd
        ></div
      ><div
        ><dt>Press contact</dt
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
        ><h2 class="deck-section-heading-subtitle">Icon and logo</h2></div
      ></div
    ><div class="deck-press-kit-grid"
      ><figure class="deck-press-kit-cell"
        ><a
          class="deck-press-kit-mark deck-press-kit-on-dark"
          href="/assets/components/zedlike-template.html"
          ><img
            src="/assets/components/deckclip-media/deck-icon-light-934cad39b.png"
            alt="Light icon"
            width="1024"
            height="1024"
            loading="lazy"
            decoding="async" /></a
        ><figcaption
          ><span>Light icon</span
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
            alt="Dark icon"
            width="1024"
            height="1024"
            loading="lazy"
            decoding="async" /></a
        ><figcaption
          ><span>Dark icon</span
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
          ><span>Logo for light backgrounds</span
          ><span class="deck-press-kit-files"
            ><a href="/assets/components/zedlike-template.html">PNG</a
            ><a href="/assets/components/zedlike-template.html"
              >Name only, SVG</a
            ></span
          ></figcaption
        ></figure
      ><figure class="deck-press-kit-cell"
        ><a
          class="deck-press-kit-mark deck-press-kit-on-dark"
          href="/assets/components/zedlike-template.html"
          ><span class="deck-press-kit-lockup"><img src="/assets/components/deckclip-media/deck-icon-light-934cad39b.png" alt="" width="72" height="72" loading="lazy" decoding="async" /><span>ZedLike</span></span></a
        ><figcaption
          ><span>Logo for dark backgrounds</span
          ><span class="deck-press-kit-files"
            ><a href="/assets/components/zedlike-template.html">PNG</a
            ><a href="/assets/components/zedlike-template.html"
              >Name only, SVG</a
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
        ><h2 class="deck-section-heading-subtitle">Screenshots</h2></div
      ></div
    ><div class="deck-press-kit-grid"
      ><figure class="deck-press-kit-cell deck-press-kit-wide"
        ><a href="/assets/components/zedlike-template.html"
          ><span class="deck-press-kit-cover"><span class="deck-press-kit-lockup"><img src="/assets/components/deckclip-media/deck-icon-128-a9aa63f1d.webp" alt="" width="72" height="72" loading="lazy" decoding="async" /><span>ZedLike</span></span><span>A native, privacy-first clipboard manager for macOS.</span></span></a
        ><figcaption
          ><span>ZedLike name and tagline</span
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
            alt="Clipboard history in dark mode"
            loading="lazy"
            decoding="async" /></a
        ><figcaption
          ><span>Clipboard history in dark mode</span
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
            alt="Clipboard history in light mode"
            loading="lazy"
            decoding="async" /></a
        ><figcaption
          ><span>Clipboard history in light mode</span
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
            alt="Search across text, code and files"
            loading="lazy"
            decoding="async" /></a
        ><figcaption
          ><span>Search across text, code and files</span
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
            alt="Queue mode, pasting several items in order"
            loading="lazy"
            decoding="async" /></a
        ><figcaption
          ><span>Queue mode, pasting several items in order</span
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
            alt="AI chat, answering from the clipboard history"
            loading="lazy"
            decoding="async" /></a
        ><figcaption
          ><span>AI chat, answering from the clipboard history</span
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
            alt="deckclip, the same chat in the terminal"
            loading="lazy"
            decoding="async" /></a
        ><figcaption
          ><span>deckclip, the same chat in the terminal</span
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
    ><h2>Using these files</h2
    ><div class="deck-feature-row-body"
      ><p>These files may be used to write about ZedLike. Please leave the icon and the logo as they are.</p
      ><p
        >The painting in the screenshots is Alaskan Coast Range by Albert Bierstadt, about 1889, from the Smithsonian American Art Museum. It is in the public domain.</p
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
  "/privacy": {
    locale: "en",
    title: "Privacy Policy — ZedLike",
    description: "ZedLike privacy policy: local-first data storage, AES-GCM encryption, Touch ID biometric protection, network access controls, and data deletion options.",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"
        ><h1 class="deck-section-heading-title">Privacy Policy</h1></div
      ></div
    ><p class="deck-subpage-facts"
      ><span
        >Last updated<!-- --> · <time datetime="2026-12-05">December 5, 2026</time></span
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
    ><nav class="deck-legal-side" aria-label="On this page"
      ><span class="deck-legal-toc"
        ><a href="#introduction" data-spy="introduction">Introduction</a
        ><a href="#information-we-do-not-collect" data-spy="information-we-do-not-collect"
          >Information We Do Not Collect</a
        ><a href="#local-data-storage" data-spy="local-data-storage">Local Data Storage</a
        ><a href="#data-encryption" data-spy="data-encryption">Data Encryption</a
        ><a href="#biometric-security" data-spy="biometric-security">Biometric Security</a
        ><a href="#sensitive-content-protection" data-spy="sensitive-content-protection"
          >Sensitive Content Protection</a
        ><a href="#network-access" data-spy="network-access">Network Access</a
        ><a href="#ai-features-and-third-party-models" data-spy="ai-features-and-third-party-models"
          >AI Features and Third-Party Models</a
        ><a href="#third-party-services" data-spy="third-party-services">Third-Party Services</a
        ><a href="#data-retention-and-deletion" data-spy="data-retention-and-deletion"
          >Data Retention and Deletion</a
        ><a href="#children-s-privacy" data-spy="children-s-privacy">Children’s Privacy</a
        ><a href="#international-users" data-spy="international-users">International Users</a
        ><a href="#changes-to-this-policy" data-spy="changes-to-this-policy">Changes to This Policy</a
        ><a href="#transparency" data-spy="transparency">Transparency</a
        ><a href="#contact-us" data-spy="contact-us">Contact Us</a></span
      ></nav
    ><article class="deck-legal-doc"
      ><section id="introduction" class="deck-legal-section"
        ><h2><a href="#introduction">Introduction</a></h2
        ><p
          >ZedLike (“the Software”) is committed to protecting your privacy. This Privacy Policy explains how ZedLike handles information when you use the Software. ZedLike is designed with a local-first architecture — your clipboard data stays on your device by default, and we do not operate servers that collect or store your personal data.</p
        ></section
      ><section id="information-we-do-not-collect" class="deck-legal-section"
        ><h2><a href="#information-we-do-not-collect">Information We Do Not Collect</a></h2
        ><p
          >ZedLike does not collect, transmit, or store personal information on external servers by default. Specifically:</p
        ><ul
          ><li>We do not require account registration or sign-in;</li
          ><li>We do not collect names, email addresses, or demographic information through the Software;</li
          ><li>We do not track your usage patterns, browsing habits, or clipboard contents;</li
          ><li>We do not use advertising SDKs, third-party analytics frameworks, or tracking pixels;</li
          ><li>We do not sell, share, or monetize your data in any form.</li></ul
        ></section
      ><section id="local-data-storage" class="deck-legal-section"
        ><h2><a href="#local-data-storage">Local Data Storage</a></h2
        ><p>All clipboard data processed by ZedLike is stored locally on your Mac. This includes:</p
        ><ul
          ><li>Clipboard history entries stored in a local SQLite database;</li
          ><li>Images, files, and rich content stored in local application data directories;</li
          ><li>Search indexes generated and maintained locally;</li
          ><li>User preferences and settings saved in macOS UserDefaults.</li></ul
        ></section
      ><section id="data-encryption" class="deck-legal-section"
        ><h2><a href="#data-encryption">Data Encryption</a></h2
        ><p>ZedLike provides encryption capabilities to protect sensitive clipboard entries:</p
        ><ul
          ><li
            >Protected entries are encrypted using AES‑GCM (Advanced Encryption Standard — Galois/Counter Mode);</li
          ><li>Encryption keys are securely stored in the macOS Keychain;</li
          ><li>You may encrypt specific clipboard entries on demand;</li
          ><li>LAN sharing transmissions are protected with end-to-end encryption.</li></ul
        ></section
      ><section id="biometric-security" class="deck-legal-section"
        ><h2><a href="#biometric-security">Biometric Security</a></h2
        ><p>ZedLike integrates with macOS biometric authentication:</p
        ><ul
          ><li
            >Optional Touch&nbsp;ID or Face&nbsp;ID may be used to unlock the application or access protected content;</li
          ><li
            >Biometric data is processed exclusively by the macOS Secure Enclave and LocalAuthentication framework;</li
          ><li
            >ZedLike does not access, store, or transmit biometric data. Authentication is handled entirely by the operating system.</li
          ></ul
        ></section
      ><section id="sensitive-content-protection" class="deck-legal-section"
        ><h2><a href="#sensitive-content-protection">Sensitive Content Protection</a></h2
        ><p>ZedLike includes features designed to automatically avoid capturing sensitive content:</p
        ><ul
          ><li>Password manager clipboard entries are recognized and excluded;</li
          ><li>Windows with titles containing sensitive keywords may be skipped;</li
          ><li
            >You may manually designate applications as ignored so their clipboard activity is never recorded;</li
          ><li
            >Configurable Smart Rules allow automatic filtering based on app, content type, or keywords.</li
          ></ul
        ></section
      ><section id="network-access" class="deck-legal-section"
        ><h2><a href="#network-access">Network Access</a></h2
        ><p>ZedLike’s network access is minimal, feature-driven, and transparent:</p
        ><ul
          ><li
            >LAN Sharing — Peer-to-peer connections within your local network. No external servers are involved.</li
          ><li
            >Link Previews — When enabled, ZedLike may fetch webpage metadata (title, description, favicon) to generate previews. This feature is optional and can be disabled.</li
          ><li
            >iCloud Sync (Optional) — When enabled by you, encrypted clipboard records sync through your private iCloud database (CloudKit). Apple’s <a href="/assets/components/zedlike-template.html" rel="noopener">iCloud terms</a> apply to this data.</li
          ><li
            >Diagnostics (Optional) — Off by default. When enabled, limited non-personal diagnostics data may be uploaded to help improve software stability. No clipboard content is included.</li
          ><li>AI Features — See “AI Features and Third-Party Models” below.</li
          ><li>No advertising SDKs or third-party tracking of any kind.</li></ul
        ></section
      ><section id="ai-features-and-third-party-models" class="deck-legal-section"
        ><h2><a href="#ai-features-and-third-party-models">AI Features and Third-Party Models</a></h2
        ><p
          >When you enable or use AI-related features in the Software, you represent that you have read and agree to the privacy policies, terms of use, and terms of service of the AI model provider you configure (and of any proxy or relay service you use, if applicable).</p
        ><p
          >If personal or other data is disclosed, misused, or lost in connection with your use of these features, the Software and its rights holders disclaim responsibility to the fullest extent permitted by applicable law. Principal reasons include:</p
        ><ul
          ><li
            >The primary processing party is your chosen AI provider and/or relay: you direct the Software to send content to third parties you specify; we do not control how those parties or their infrastructure handle data, and incidents typically arise from those services.</li
          ><li
            >Clipboard-related sensitivity: AI features may access text or other content from your clipboard, which may include passwords, tokens, or personal information. We encourage you to prefer vendors that offer zero data retention (or equivalent) and to send only what is necessary.</li
          ><li
            >Relay, logging, and training risks: if you use public or third-party gateways that log prompts, use content to improve models, or reshare data, your information may be retained, analyzed, or passed on. Those outcomes are governed by the service you choose, not by the Software.</li
          ></ul
        ><p
          >Because you choose which AI provider or relay to use, and by using these features you accept those parties’ policies and how they allocate risk, the Software is not responsible for third-party conduct in this process, except where mandatory law provides otherwise.</p
        ></section
      ><section id="third-party-services" class="deck-legal-section"
        ><h2><a href="#third-party-services">Third-Party Services</a></h2
        ><p
          >ZedLike may interact with the following categories of third-party services at your direction: AI model providers for AI-assisted clipboard processing; Apple iCloud (CloudKit) for optional cloud synchronization; and macOS system services for Shortcuts integration, accessibility, and notifications.</p
        ><p
          >Your use of third-party services is subject to those services’ own terms and privacy policies. The Developer is not responsible for the privacy practices of third-party services.</p
        ></section
      ><section id="data-retention-and-deletion" class="deck-legal-section"
        ><h2><a href="#data-retention-and-deletion">Data Retention and Deletion</a></h2
        ><p>You have full control over your data:</p
        ><ul
          ><li>Delete individual clipboard entries at any time;</li
          ><li>Clear all clipboard history with a single action;</li
          ><li>Export your data before deletion if you need a backup;</li
          ><li
            >Uninstalling ZedLike may not automatically remove all local data. For complete removal, manually delete ~/Library/Application Support/ZedLike.</li
          ></ul
        ></section
      ><section id="children-s-privacy" class="deck-legal-section"
        ><h2><a href="#children-s-privacy">Children’s Privacy</a></h2
        ><p
          >ZedLike is not directed at children under the age of 13 (or the applicable age of digital consent in your jurisdiction). We do not knowingly collect information from children. Since ZedLike does not collect personal information by default, no special mechanisms for parental consent are required.</p
        ></section
      ><section id="international-users" class="deck-legal-section"
        ><h2><a href="#international-users">International Users</a></h2
        ><p
          >ZedLike processes and stores data locally on your device. No data is transferred across borders by the Software unless you choose to enable features that communicate with third-party services (such as AI providers or iCloud), in which case the data handling practices of those services apply.</p
        ></section
      ><section id="changes-to-this-policy" class="deck-legal-section"
        ><h2><a href="#changes-to-this-policy">Changes to This Policy</a></h2
        ><p
          >We may update this Privacy Policy from time to time. Changes will be reflected by updating the last-updated date at the top of this page. Your continued use of the Software after changes become effective constitutes your acceptance of the updated policy. We encourage you to review this page periodically.</p
        ></section
      ><section id="transparency" class="deck-legal-section"
        ><h2><a href="#transparency">Transparency</a></h2
        ><p
          >You can inspect ZedLike’s public source code to independently verify its privacy practices. The <a href="/license">ZedLike License</a> explains how you may use the source code.</p
        ></section
      ><section id="contact-us" class="deck-legal-section"
        ><h2><a href="#contact-us">Contact Us</a></h2
        ><p
          >If you have questions or concerns about this Privacy Policy, you may reach us at <a href="/assets/components/zedlike-template.html">Privacy contact</a> or through GitHub Issues at <a href="/assets/components/zedlike-template.html" rel="noopener"
            >GitHub/issues</a
          >.</p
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
  "/security": {
    locale: "en",
    title: "Security — ZedLike",
    description: "How ZedLike protects your clipboard data, and how to report a vulnerability.",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">Security</h1></div></div
    ><p class="deck-subpage-facts"
      ><span
        >Last updated<!-- --> · <time datetime="2026-12-05">December 5, 2026</time></span
      ></p
    ><p class="deck-subpage-small"
      ><a href="/assets/components/zedlike-template.html">View on GitHub</a></p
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
    ><nav class="deck-legal-side" aria-label="On this page"
      ><span class="deck-legal-toc"
        ><a href="#how-deck-protects-your-data" data-spy="how-deck-protects-your-data"
          >How ZedLike protects your data</a
        ><a href="#what-deck-does-not-do" data-spy="what-deck-does-not-do">What ZedLike does not do</a
        ><a href="#sensitive-content-handling" data-spy="sensitive-content-handling"
          >Sensitive content handling</a
        ><a href="#supported-versions" data-spy="supported-versions">Supported Versions</a
        ><a href="#reporting-a-vulnerability" data-spy="reporting-a-vulnerability"
          >Reporting a Vulnerability</a
        ><a href="#security-best-practices-for-users" data-spy="security-best-practices-for-users"
          >Security Best Practices for Users</a
        ><a href="#frequently-asked-questions" data-spy="frequently-asked-questions"
          >Frequently asked questions</a
        ></span
      ></nav
    ><article class="deck-legal-doc"
      ><div class="deck-legal-lead"
        ><p
          >ZedLike is built with a defense-in-depth approach to clipboard security: your history stays on your Mac by default, with optional layers like biometrics, encryption, and screen-share awareness.</p
        ></div
      ><section id="how-deck-protects-your-data" class="deck-legal-section"
        ><h2><a href="#how-deck-protects-your-data">How ZedLike protects your data</a></h2
        ><h3>Local-first storage</h3
        ><p
          >Clipboard history is stored in a local SQLite database on your Mac — not uploaded to ZedLike servers by default.</p
        ><h3>Touch&nbsp;ID protection</h3
        ><p
          >Lock sensitive clips behind biometric authentication so they are harder to access if someone else uses your Mac.</p
        ><h3>AES‑GCM encryption</h3
        ><p
          >Protected entries use modern authenticated encryption; encryption keys are stored in the macOS Keychain.</p
        ><h3>Screen-share protection</h3
        ><p
          >ZedLike can hide its window during screen recording and sharing so your clipboard UI does not appear on stream.</p
        ></section
      ><section id="what-deck-does-not-do" class="deck-legal-section"
        ><h2><a href="#what-deck-does-not-do">What ZedLike does not do</a></h2
        ><ul
          ><li>No clipboard upload to servers by default</li
          ><li>No ad or third-party tracker SDKs</li
          ><li>No server storage of your AI API keys</li
          ><li>No account or sign-up required</li
          ><li>No selling or monetizing clipboard data</li></ul
        ></section
      ><section id="sensitive-content-handling" class="deck-legal-section"
        ><h2><a href="#sensitive-content-handling">Sensitive content handling</a></h2
        ><ul
          ><li>Detects sensitive patterns (e.g. cards, passwords)</li
          ><li>Per-app exclusion — skip capture entirely</li
          ><li>Password-manager clipboard type awareness</li
          ><li>Smart Rules for automatic filtering</li></ul
        ></section
      ><section id="supported-versions" class="deck-legal-section"
        ><h2><a href="#supported-versions">Supported Versions</a></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>Version</th><th>Supported</th></tr></thead
            ><tbody
              ><tr><td>All versions</td><td>Yes</td></tr></tbody
            ></table
          ></div
        ></section
      ><section id="reporting-a-vulnerability" class="deck-legal-section"
        ><h2><a href="#reporting-a-vulnerability">Reporting a Vulnerability</a></h2
        ><p
          >Use <a href="/assets/components/zedlike-template.html" rel="noopener"
            >GitHub's Report a vulnerability form</a
          > <!-- -->to submit a private report to the ZedLike maintainers. You can also find the form<!-- --> <!-- -->under <strong>Security → Advisories → Report a vulnerability</strong>. If you cannot use<!-- --> <!-- -->GitHub, email <a href="/assets/components/zedlike-template.html">security@deckclip.app</a>.</p
        ><h3>Please do not</h3
        ><ul
          ><li>Open a public GitHub issue for security reports.</li
          ><li>Disclose the issue publicly before a fix is released.</li
          ><li>Attempt to exploit the issue.</li></ul
        ><h3>Please do</h3
        ><ul
          ><li>Identify the affected ZedLike version, component, and platform.</li
          ><li
            >Describe the issue, the steps needed to reproduce it, and its potential impact.<!-- --> <!-- -->Include a suggested fix if you have one.</li
          ><li>Remove personal data and secrets from any attachments.</li></ul
        ><h3>What to expect</h3
        ><ol
          ><li><strong>Acknowledgment</strong>: We confirm receipt within 48 hours.</li
          ><li><strong>Assessment</strong>: We evaluate impact and severity.</li
          ><li><strong>Fix</strong>: We develop and test a patch.</li
          ><li><strong>Release</strong>: We ship a fixed version.</li
          ><li
            ><strong>Disclosure</strong>: After release, we may publicly acknowledge the report and credit you (if you want).</li
          ></ol
        ><h3>In Scope</h3
        ><ul
          ><li>ZedLike macOS application and the ZedLike CLI and MCP server</li
          ><li>ZedLike-operated diagnostics and update services maintained in this repository</li
          ><li>Data handling and storage mechanisms</li></ul
        ><h3>Out of Scope</h3
        ><ul
          ><li>Social engineering attacks</li
          ><li>Physical attacks</li
          ><li>Denial-of-service attacks</li
          ><li
            >Vulnerabilities in third-party dependencies (please report to the dependency maintainer)</li
          ></ul
        ></section
      ><section id="security-best-practices-for-users" class="deck-legal-section"
        ><h2><a href="#security-best-practices-for-users">Security Best Practices for Users</a></h2
        ><ol
          ><li>Download ZedLike only from official sources (GitHub Releases or our official website).</li
          ><li>Verify SHA256 checksums before installation.</li
          ><li>Keep ZedLike updated to the latest version.</li
          ><li>Grant only the permissions ZedLike actually needs.</li></ol
        ></section
      ><section id="frequently-asked-questions" class="deck-legal-section"
        ><h2><a href="#frequently-asked-questions">Frequently asked questions</a></h2
        ><h3>Is ZedLike safe to use with passwords?</h3
        ><p
          >Yes — for typical workflows. You can use Touch&nbsp;ID on sensitive clips, exclude high-risk apps entirely, and lean on password-manager clipboard detection and Smart Rules. Passwords are still sensitive: combine exclusions and rules with your own judgment.</p
        ><h3>Does ZedLike send data to the cloud?</h3
        ><p
          >Not by default. Core clipboard history stays on your Mac in local storage. Network-related features (such as optional AI assistance) are separate and designed to be clearly scoped.</p
        ><h3>How does Touch&nbsp;ID protection work?</h3
        ><p
          >You can require Touch&nbsp;ID to view or paste protected items. That adds a biometric gate so sensitive clips are not visible from the history list without authentication.</p
        ><h3>What encryption does ZedLike use?</h3
        ><p
          >Protected entries use AES‑GCM. Keys are stored in the macOS Keychain rather than plain text in app files.</p
        ><h3>Can I exclude sensitive apps?</h3
        ><p
          >Yes. Use the app exclusion list to skip clipboard capture from specific applications — useful for banking tools, password managers, or anything you never want in history.</p
        ><h3>Is ZedLike audited?</h3
        ><p
          >ZedLike has not published an independent third-party security audit. The codebase is source-available on GitHub for transparency; whether that meets your requirements depends on your environment and policy.</p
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
  "/support": {
    locale: "en",
    title: "Support & Help — ZedLike",
    description: "Get help with ZedLike: troubleshooting common issues, documentation, bug reports, feature requests, and direct contact channels.",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"
        ><h1 class="deck-section-heading-title">Get Help</h1
        ></div
      ></div
    ><p class="deck-section-heading-hero-lead">Need help with ZedLike? Pick a channel below to reach us.</p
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
      ><p>Report bugs or request features on our GitHub repository.</p
      ><a class="deck-feature-row-link" href="/assets/components/zedlike-template.html">Open an Issue<span
          class="deck-icon-symbol"
          data-sym="arrow-up-right"
          aria-hidden="true"
          style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
        ></span
        ></a
      ></li
    ><li class="deck-highlights-cell deck-rise" data-reveal=""
      ><h2>GitHub</h2
      ><p>View the project source code and contribute.</p
      ><a class="deck-feature-row-link" href="/assets/components/zedlike-template.html">Visit Repository<span
          class="deck-icon-symbol"
          data-sym="arrow-up-right"
          aria-hidden="true"
          style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
        ></span
        ></a
      ></li
    ><li class="deck-highlights-cell deck-rise" data-reveal=""
      ><h2>Web Feedback</h2
      ><p>Use the built-in feedback form when email is unavailable or inconvenient.</p
      ><a class="deck-feature-row-link" href="/feedback">Open Feedback Form</a
      ></li
    ><li class="deck-highlights-cell deck-rise" data-reveal=""
      ><h2>Email Support</h2
      ><p>For private inquiries or partnership opportunities.</p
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
        ><h2 class="deck-section-heading-subtitle">Common Issues</h2
        ></div
      ></div
    ><dl class="deck-feature-row-faq"
      ><div
        ><dt>ZedLike doesn't open or show in menu bar</dt
        ><dd>Make sure you've granted Accessibility permissions in System Settings &gt; Privacy &amp; Security &gt; Accessibility. If prompted, also enable Input Monitoring. Restart ZedLike after granting permissions.</dd
        ></div
      ><div
        ><dt>Clipboard history is not being recorded</dt
        ><dd>Check whether recording is paused and whether the source app is in the exclusion list. ZedLike also skips password managers and sensitive windows by design.</dd
        ></div
      ><div
        ><dt>Search results don't match expectations</dt
        ><dd>Try keyword/regex/type filters first, then semantic matching. Adding source app or time range usually improves recall.</dd
        ></div
      ><div
        ><dt>LAN sharing cannot find other devices</dt
        ><dd>Ensure both devices have LAN sharing enabled, are on the same local network, and complete TOTP verification if secure pairing is enabled.</dd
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
        ><a class="deck-feature-row-plain" href="/docs">Documentation</a
        ></h3
      ><p>Comprehensive guides for all features.</p
      ></li
    ><li class="deck-highlights-cell deck-rise" data-reveal=""
      ><h3
        ><a class="deck-feature-row-plain" href="/assets/components/zedlike-template.html">Known Issues<span
            class="deck-icon-symbol"
            data-sym="arrow-up-right"
            aria-hidden="true"
            style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
          ></span
          ></a
        ></h3
      ><p>Check if your issue is already reported.</p
      ></li
    ><li class="deck-highlights-cell deck-rise" data-reveal=""
      ><h3
        ><a class="deck-feature-row-plain" href="/assets/components/zedlike-template.html">Feature Requests<span
            class="deck-icon-symbol"
            data-sym="arrow-up-right"
            aria-hidden="true"
            style="width:9.792px;height:8.958px;-webkit-mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;);mask-image:url(&quot;/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png&quot;)"
          ></span
          ></a
        ></h3
      ><p>Vote on or suggest new features.</p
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
    ><h2>Love ZedLike?</h2
    ><div class="deck-feature-row-body"
      ><p>The best way to support ZedLike is to share it. Star us on GitHub, or tell a friend who might find it useful.</p
      ><p class="deck-feature-row-actions"
        ><a class="deck-site-button deck-site-github" href="/assets/components/zedlike-template.html"
          ><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"
            ><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
            ></path
            ></svg>Star on GitHub<span class="deck-site-count"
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
        ><a class="deck-site-button" href="/support-development">Support development</a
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
  "/support-development": {
    locale: "en",
    title: "Support Development — ZedLike",
    description: "ZedLike is free, but building and maintaining it takes time and effort. If ZedLike saves you time, consider supporting its continued development.",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"
        ><h1 class="deck-section-heading-title">Support Development</h1></div
      ></div
    ><p class="deck-section-heading-hero-lead"
      >ZedLike is free, but building and maintaining it takes time and effort. If ZedLike saves you time, consider supporting its continued development.</p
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
  ><section class="deck-support-pair"
    ><div class="deck-support-block"
      ><h2>Ko-fi</h2><p>International supporters</p
      ><a
        class="deck-site-button deck-site-primary deck-support-button"
        href="/assets/components/zedlike-template.html"
        rel="noopener"
        data-track="support_coffee_click"
        data-track-destination="kofi"
        >Buy Me a Coffee<span
          class="deck-icon-symbol"
          data-sym="arrow-up-right"
          aria-hidden="true"
          style='width:9.792px;height:8.958px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png");mask-image:url("/assets/components/deckclip-media/arrow-up-right-6ef2ffa5a.png")'
        ></span></a></div
    ><div class="deck-support-block"
      ><h2>WeChat Pay / Alipay</h2><p>China mainland</p
      ><details class="deck-support-fold"
        ><summary data-track="support_coffee_click" data-track-destination="qr_codes"
          ><span class="deck-support-show">Show QR codes</span
          ><span class="deck-support-hide">Hide QR codes</span></summary
        ><img
          src="/assets/components/deckclip-media/wechat-alipay-9c71941c8.webp"
          alt="WeChat Pay and Alipay QR code"
          width="1577"
          height="1124" /></details></div></section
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
  "/survey": {
    locale: "en",
    title: "User Survey — ZedLike",
    description: "Help us improve ZedLike by sharing your experience. Your feedback shapes future updates.",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"
        ><h1 class="deck-section-heading-title">User Survey</h1></div
      ></div
    ><p class="deck-section-heading-hero-lead"
      >Help us improve ZedLike by sharing your experience. Your feedback shapes future updates.</p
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
        ><h2 class="deck-survey-group-title"><span class="deck-survey-num">1</span>Basic Info</h2
        ><div class="deck-feedback-pair"
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">Your Name<em>Optional</em></span
            ><input
              class="deck-feedback-input"
              maxlength="100"
              placeholder="How should we call you?"
              autocomplete="name"
              value="" /></label
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">Email<em>Optional</em></span
            ><input
              class="deck-feedback-input"
              type="email"
              maxlength="200"
              placeholder="For follow-up (optional)"
              autocomplete="email"
              value="" /></label></div
        ><fieldset class="deck-survey-question"
          ><legend class="deck-feedback-label">How long have you been using ZedLike?</legend
          ><div class="deck-survey-options"
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="usage" /><span>Less than 1 week</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="usage" /><span>1 – 4 weeks</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="usage" /><span>1 – 3 months</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="usage" /><span>3 – 6 months</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="usage" /><span>More than 6 months</span></label
            ></div
          ></fieldset
        ><fieldset class="deck-survey-question"
          ><legend class="deck-feedback-label">How often do you use ZedLike per day?</legend
          ><div class="deck-survey-options"
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="daily" /><span>Occasionally</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="daily" /><span>Less than 10 times</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="daily" /><span>10 – 50 times</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="daily" /><span>More than 50 times</span></label
            ></div
          ></fieldset
        ></section
      ><section class="deck-survey-group"
        ><h2 class="deck-survey-group-title"><span class="deck-survey-num">2</span>Experience</h2
        ><fieldset class="deck-survey-question"
          ><legend class="deck-feedback-label">How satisfied are you with these features?</legend
          ><div class="deck-survey-ratings"
            ><div class="deck-survey-rating" role="radiogroup" aria-label="Clipboard History"
              ><span class="deck-survey-feature">Clipboard History</span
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
                ><input type="radio" name="rating-0" /><span>Not used</span></label
              ></div
            ><div class="deck-survey-rating" role="radiogroup" aria-label="Smart Search"
              ><span class="deck-survey-feature">Smart Search</span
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
                ><input type="radio" name="rating-1" /><span>Not used</span></label
              ></div
            ><div class="deck-survey-rating" role="radiogroup" aria-label="AI Agent Plugins"
              ><span class="deck-survey-feature">AI Agent Plugins</span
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
                ><input type="radio" name="rating-2" /><span>Not used</span></label
              ></div
            ><div class="deck-survey-rating" role="radiogroup" aria-label="Script Plugins"
              ><span class="deck-survey-feature">Script Plugins</span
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
                ><input type="radio" name="rating-3" /><span>Not used</span></label
              ></div
            ><div class="deck-survey-rating" role="radiogroup" aria-label="Privacy &amp; Security"
              ><span class="deck-survey-feature">Privacy &amp; Security</span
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
                ><input type="radio" name="rating-4" /><span>Not used</span></label
              ></div
            ></div
          ></fieldset
        ><fieldset class="deck-survey-question"
          ><legend class="deck-feedback-label">What new features would you most like to see?</legend
          ><div class="deck-survey-options deck-survey-wide"
            ><label class="deck-survey-option" data-on="false"
              ><input type="checkbox" name="features" /><span>Cloud sync across devices</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="checkbox" name="features" /><span>iOS / iPhone companion app</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="checkbox" name="features" /><span>More AI processing capabilities</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="checkbox" name="features" /><span>Team collaboration features</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="checkbox" name="features" /><span>Browser extension</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="checkbox" name="features" /><span>Richer text formatting</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="checkbox" name="features" /><span>More automation options</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="checkbox" name="features" /><span>Widget / Quick Actions</span></label
            ></div
          ><input
            class="deck-feedback-input"
            maxlength="200"
            placeholder="Other features you'd like..."
            value="" /></fieldset
        ><fieldset class="deck-survey-question"
          ><legend class="deck-feedback-label"
            >If ZedLike charged in the future, which pricing model would feel best to you?</legend
          ><p class="deck-feedback-helper"
            >Optional — answer only if you want. This helps us understand what would feel most reasonable.</p
          ><div class="deck-survey-options"
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="pricing" /><span>One-time purchase</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="pricing" /><span>Free trial, then subscription</span></label
            ><label class="deck-survey-option" data-on="false"
              ><input type="radio" name="pricing" /><span>Other</span></label
            ></div
          ><label class="deck-feedback-field"
            ><span class="deck-feedback-label">What price would feel fair to you?</span
            ><input
              class="deck-feedback-input"
              maxlength="100"
              placeholder="For example: $19.99 one-time, $3/month, or any range you think is fair"
              value="" /></label></fieldset></section
      ><section class="deck-survey-group"
        ><h2 class="deck-survey-group-title"><span class="deck-survey-num">3</span>Feedback</h2
        ><fieldset class="deck-survey-question"
          ><legend class="deck-feedback-label"
            >How likely are you to recommend ZedLike to a friend or colleague?</legend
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
            ><span>Not likely</span><span>Very likely</span></p
          ></fieldset
        ><label class="deck-feedback-field"
          ><span class="deck-feedback-label">Any other suggestions or feedback?</span
          ><textarea
            class="deck-feedback-input deck-feedback-text"
            maxlength="5000"
            rows="7"
            placeholder="Share your thoughts, ideas, or issues you've encountered..."
          ></textarea></label></section></div
    ><aside class="deck-feedback-side"
      ><p class="deck-survey-progress">0 of 13 answered</p
      ><div class="deck-survey-progress-bar" aria-hidden="true"><i></i></div
      ><div class="deck-feedback-turnstile"></div
      ><button type="submit" class="deck-site-button deck-site-primary deck-feedback-submit"
        >Submit</button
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
  "/terms": {
    locale: "en",
    title: "Terms of Service — ZedLike",
    description: "ZedLike terms of service: copyright notice, permitted use, restrictions, disclaimers, and policy updates.",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"
        ><h1 class="deck-section-heading-title">Terms of Service</h1></div
      ></div
    ><p class="deck-subpage-facts"
      ><span
        >Last updated<!-- --> · <time datetime="2026-12-05">December 5, 2026</time></span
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
    ><nav class="deck-legal-side" aria-label="On this page"
      ><span class="deck-legal-toc"
        ><a href="#acceptance-of-terms" data-spy="acceptance-of-terms">Acceptance of Terms</a
        ><a href="#description-of-service" data-spy="description-of-service">Description of Service</a
        ><a href="#intellectual-property" data-spy="intellectual-property">Intellectual Property</a
        ><a href="#permitted-use" data-spy="permitted-use">Permitted Use</a
        ><a href="#restrictions" data-spy="restrictions">Restrictions</a
        ><a href="#disclaimer-of-warranties" data-spy="disclaimer-of-warranties">Disclaimer of Warranties</a
        ><a href="#limitation-of-liability" data-spy="limitation-of-liability">Limitation of Liability</a
        ><a href="#privacy" data-spy="privacy">Privacy</a
        ><a href="#third-party-services" data-spy="third-party-services">Third-Party Services</a
        ><a href="#updates-and-modifications" data-spy="updates-and-modifications"
          >Updates and Modifications</a
        ><a href="#changes-to-these-terms" data-spy="changes-to-these-terms">Changes to These Terms</a
        ><a href="#governing-law" data-spy="governing-law">Governing Law</a
        ><a href="#severability" data-spy="severability">Severability</a
        ><a href="#contact" data-spy="contact">Contact</a></span
      ></nav
    ><article class="deck-legal-doc"
      ><section id="acceptance-of-terms" class="deck-legal-section"
        ><h2><a href="#acceptance-of-terms">Acceptance of Terms</a></h2
        ><p
          >By downloading, installing, accessing, or using ZedLike (“the Software”), you acknowledge that you have read, understood, and agree to be bound by these Terms of Service (“Terms”). If you do not agree to these Terms, you must not download, install, or use the Software.</p
        ></section
      ><section id="description-of-service" class="deck-legal-section"
        ><h2><a href="#description-of-service">Description of Service</a></h2
        ><p
          >ZedLike is a clipboard management application designed exclusively for macOS. The Software provides clipboard history management, search, encryption, AI-assisted processing, and local area network sharing capabilities. ZedLike is developed and maintained by Yuze Pan (“the Developer”).</p
        ></section
      ><section id="intellectual-property" class="deck-legal-section"
        ><h2><a href="#intellectual-property">Intellectual Property</a></h2
        ><p
          >ZedLike, including but not limited to its source code, object code, user interface design, icons, documentation, website content, and all associated materials, is the intellectual property of the Developer and is protected by applicable copyright laws. All rights not expressly granted by the applicable terms are reserved.</p
        ><p
          >The <a href="/license">ZedLike License</a> governs use of the ZedLike source code and explains how to contribute under the Contributor License Agreement.</p
        ></section
      ><section id="permitted-use" class="deck-legal-section"
        ><h2><a href="#permitted-use">Permitted Use</a></h2
        ><p
          >You may install and use official builds for free, including at work, under the <a href="/eula">End User License Agreement (EULA)</a>. The EULA governs your rights to install and use official builds and takes precedence over these Terms for matters it covers.</p
        ></section
      ><section id="restrictions" class="deck-legal-section"
        ><h2><a href="#restrictions">Restrictions</a></h2
        ><p
          >Subject to the EULA, you agree to observe these restrictions on official builds and to ensure others you permit to use them do the same.</p
        ><ul
          ><li
            >Copy, redistribute, sublicense, lease, lend, or transfer an official build to any third party;</li
          ><li>Modify, adapt, translate, reverse-engineer, decompile, or disassemble an official build;</li
          ><li>Create derivative works based on an official build or any of its components;</li
          ><li>Use the Software for any unlawful, unauthorized, or prohibited purpose;</li
          ><li>Remove, alter, or obscure any copyright notice or proprietary marking;</li
          ><li>Use the Software in a manner that interferes with its proper functioning.</li></ul
        ></section
      ><section id="disclaimer-of-warranties" class="deck-legal-section"
        ><h2><a href="#disclaimer-of-warranties">Disclaimer of Warranties</a></h2
        ><p
          >The Software is provided “as is” and “as available,” without warranty of any kind, express or implied, including but not limited to the implied warranties of merchantability, fitness for a particular purpose, and non-infringement. The Developer does not warrant that the Software will be uninterrupted, error-free, secure, or free of viruses or other harmful components.</p
        ></section
      ><section id="limitation-of-liability" class="deck-legal-section"
        ><h2><a href="#limitation-of-liability">Limitation of Liability</a></h2
        ><p
          >To the maximum extent permitted by applicable law, the Developer shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits, data, goodwill, or other intangible losses, resulting from: (a)&nbsp;your access to or use of, or inability to access or use, the Software; (b)&nbsp;any conduct or content of any third party in connection with the Software; (c)&nbsp;any unauthorized access, use, or alteration of your data; or (d)&nbsp;any other matter relating to the Software.</p
        ></section
      ><section id="privacy" class="deck-legal-section"
        ><h2><a href="#privacy">Privacy</a></h2
        ><p
          >Your privacy is important to us. Please review our <a href="/privacy">Privacy Policy</a>, which describes how ZedLike handles your data. By using the Software, you acknowledge and agree to the data practices described therein.</p
        ></section
      ><section id="third-party-services" class="deck-legal-section"
        ><h2><a href="#third-party-services">Third-Party Services</a></h2
        ><p
          >Certain features of ZedLike may interact with third-party services, including AI model providers and Apple iCloud. Your use of such services is subject to the respective terms and privacy policies of those third parties. The Developer is not responsible for the availability, accuracy, or reliability of third-party services.</p
        ></section
      ><section id="updates-and-modifications" class="deck-legal-section"
        ><h2><a href="#updates-and-modifications">Updates and Modifications</a></h2
        ><p
          >The Developer may release updates, patches, or new versions of the Software from time to time. These Terms apply to all such updates unless a separate set of terms is provided. The Developer reserves the right to modify, suspend, or discontinue the Software or any feature thereof at any time without prior notice.</p
        ></section
      ><section id="changes-to-these-terms" class="deck-legal-section"
        ><h2><a href="#changes-to-these-terms">Changes to These Terms</a></h2
        ><p
          >The Developer reserves the right to modify these Terms at any time. Material changes will be reflected by updating the last-updated date at the top of this page. Your continued use of the Software after such changes constitutes your acceptance of the revised Terms. You are encouraged to review this page periodically.</p
        ></section
      ><section id="governing-law" class="deck-legal-section"
        ><h2><a href="#governing-law">Governing Law</a></h2
        ><p
          >These Terms shall be governed by and construed in accordance with the laws of the People’s Republic of China, without regard to conflict of law provisions.</p
        ></section
      ><section id="severability" class="deck-legal-section"
        ><h2><a href="#severability">Severability</a></h2
        ><p
          >If any provision of these Terms is found to be invalid or unenforceable by a court of competent jurisdiction, the remaining provisions shall continue in full force and effect.</p
        ></section
      ><section id="contact" class="deck-legal-section"
        ><h2><a href="#contact">Contact</a></h2
        ><p
          >If you have questions about these Terms, you may contact the Developer at <a href="/assets/components/zedlike-template.html">ZedLike</a> or through GitHub Issues at <a href="/assets/components/zedlike-template.html" rel="noopener"
            >GitHub/issues</a
          >.</p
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
  "/use-cases": {
    locale: "en",
    title: "Use cases — ZedLike",
    description: "How developers, writers, designers and anyone handling sensitive data use ZedLike, the clipboard manager for Mac.",
    main: `
<main
  ><section class="deck-subpage-hero  deck-grid-texture"
    ><div class="deck-subpage-title"
      ><div class="deck-section-heading-dim"><h1 class="deck-section-heading-title">Use cases</h1></div></div
    ><p class="deck-section-heading-hero-lead">Whatever you copy all day, ZedLike keeps it close.</p></section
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
      ><h2>Developers</h2
      ><p>Code, logs and commands move between the editor, the terminal and the browser all day.</p></div
    ><ul class="deck-use-case-points"
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="chevron-left-forwardslash-chevron-right"
            aria-hidden="true"
            style='width:35.75px;height:24.2924px;-webkit-mask-image:url("/assets/components/deckclip-media/chevron-left-forwardslash-chevron-right-abc8aed5d.png");mask-image:url("/assets/components/deckclip-media/chevron-left-forwardslash-chevron-right-abc8aed5d.png")'
          ></span></span
        ><h3>Back to the source</h3
        ><p
          >Copy from VS Code, Xcode, JetBrains or Cursor and ZedLike keeps the file and line. One click takes you back.</p
        ></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="asterisk"
            aria-hidden="true"
            style='width:24.75px;height:26.125px;-webkit-mask-image:url("/assets/components/deckclip-media/asterisk-2ec18603f.png");mask-image:url("/assets/components/deckclip-media/asterisk-2ec18603f.png")'
          ></span></span
        ><h3>Regular expressions</h3
        ><p>Find log lines, IDs and config values in your history with a pattern.</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="apple-terminal"
            aria-hidden="true"
            style='width:31.1674px;height:23.8326px;-webkit-mask-image:url("/assets/components/deckclip-media/apple-terminal-63f7db07c.png");mask-image:url("/assets/components/deckclip-media/apple-terminal-63f7db07c.png")'
          ></span></span
        ><h3>Command line and MCP</h3
        ><p
          >Scripts read and write the clipboard with deckclip. Claude, Cursor and other AI tools reach it through MCP.</p
        ></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="arrow-triangle-2-circlepath"
            aria-hidden="true"
            style='width:27.0424px;height:25.6674px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-triangle-2-circlepath-9c8493966.png");mask-image:url("/assets/components/deckclip-media/arrow-triangle-2-circlepath-9c8493966.png")'
          ></span></span
        ><h3>Text transforms</h3
        ><p>Format JSON, encode Base64 and URLs, read timestamps, right after you copy.</p></li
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
      ><h2>Writing and research</h2
      ><p>Material comes from web pages, PDFs and screenshots, and ends up everywhere.</p></div
    ><ul class="deck-use-case-points"
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="text-magnifyingglass"
            aria-hidden="true"
            style='width:26.125px;height:25.2076px;-webkit-mask-image:url("/assets/components/deckclip-media/text-magnifyingglass-2ffb37409.png");mask-image:url("/assets/components/deckclip-media/text-magnifyingglass-2ffb37409.png")'
          ></span></span
        ><h3>Semantic search</h3
        ><p>Find a passage by what it says, even when the exact words are gone. It runs offline.</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="text-viewfinder"
            aria-hidden="true"
            style='width:26.5826px;height:24.75px;-webkit-mask-image:url("/assets/components/deckclip-media/text-viewfinder-f60670629.png");mask-image:url("/assets/components/deckclip-media/text-viewfinder-f60670629.png")'
          ></span></span
        ><h3>Text in images</h3
        ><p>Words in screenshots are recognized, so a picture can be found by what is in it.</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="tag"
            aria-hidden="true"
            style='width:29.3326px;height:28.4174px;-webkit-mask-image:url("/assets/components/deckclip-media/tag-a42a91561.png");mask-image:url("/assets/components/deckclip-media/tag-a42a91561.png")'
          ></span></span
        ><h3>Titles and tags</h3><p>Name and tag what matters, and it is there the next time you look.</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="link"
            aria-hidden="true"
            style='width:27.9576px;height:27.9576px;-webkit-mask-image:url("/assets/components/deckclip-media/link-587a6ea92.png");mask-image:url("/assets/components/deckclip-media/link-587a6ea92.png")'
          ></span></span
        ><h3>Clean links</h3><p>Tracking parameters come off every link you copy.</p></li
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
      ><h2>Designers</h2><p>Colors, images and Figma layers are what you copy most.</p></div
    ><ul class="deck-use-case-points"
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="rectangle-3-group"
            aria-hidden="true"
            style='width:35.75px;height:23.375px;-webkit-mask-image:url("/assets/components/deckclip-media/rectangle-3-group-74dbd1ba6.png");mask-image:url("/assets/components/deckclip-media/rectangle-3-group-74dbd1ba6.png")'
          ></span></span
        ><h3>Figma</h3><p>ZedLike recognizes what you copy from Figma and shows it in its own preview.</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="paintpalette"
            aria-hidden="true"
            style='width:29.7924px;height:25.2076px;-webkit-mask-image:url("/assets/components/deckclip-media/paintpalette-83bf495a3.png");mask-image:url("/assets/components/deckclip-media/paintpalette-83bf495a3.png")'
          ></span></span
        ><h3>Colors</h3><p>Copied color values are kept with their swatch.</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="photo-on-rectangle"
            aria-hidden="true"
            style='width:32.5424px;height:25.6674px;-webkit-mask-image:url("/assets/components/deckclip-media/photo-on-rectangle-860f19f21.png");mask-image:url("/assets/components/deckclip-media/photo-on-rectangle-860f19f21.png")'
          ></span></span
        ><h3>Images and files</h3><p>Images and files go into the history too. Press Space to preview.</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="eye-slash"
            aria-hidden="true"
            style='width:34.375px;height:27.0424px;-webkit-mask-image:url("/assets/components/deckclip-media/eye-slash-64670904b.png");mask-image:url("/assets/components/deckclip-media/eye-slash-64670904b.png")'
          ></span></span
        ><h3>Hidden on screen share</h3><p>The panel stays out of recordings and shared screens.</p></li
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
      ><h2>Sensitive work</h2><p>Passwords, ID numbers and client data deserve care.</p></div
    ><ul class="deck-use-case-points"
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="internaldrive"
            aria-hidden="true"
            style='width:31.1674px;height:22.4576px;-webkit-mask-image:url("/assets/components/deckclip-media/internaldrive-bbdb31fa8.png");mask-image:url("/assets/components/deckclip-media/internaldrive-bbdb31fa8.png")'
          ></span></span
        ><h3>Local by default</h3><p>Your history is stored on your Mac.</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="touchid"
            aria-hidden="true"
            style='width:27.5px;height:27.0424px;-webkit-mask-image:url("/assets/components/deckclip-media/touchid-b2645009d.png");mask-image:url("/assets/components/deckclip-media/touchid-b2645009d.png")'
          ></span></span
        ><h3>Touch ID</h3><p>Open the panel with Touch ID or Face ID.</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="creditcard"
            aria-hidden="true"
            style='width:31.1674px;height:22.4576px;-webkit-mask-image:url("/assets/components/deckclip-media/creditcard-b882da23f.png");mask-image:url("/assets/components/deckclip-media/creditcard-b882da23f.png")'
          ></span></span
        ><h3>Sensitive data filter</h3
        ><p>Card numbers and ID or passport numbers are recognized and never recorded.</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="person-badge-key"
            aria-hidden="true"
            style='width:26.5826px;height:27.9576px;-webkit-mask-image:url("/assets/components/deckclip-media/person-badge-key-b7253afc1.png");mask-image:url("/assets/components/deckclip-media/person-badge-key-b7253afc1.png")'
          ></span></span
        ><h3>Window awareness</h3><p>Recording pauses on password fields and sign-in pages.</p></li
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
      ><h2>More than one Mac</h2><p>Work moves between a desk and a laptop.</p></div
    ><ul class="deck-use-case-points"
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="arrow-left-arrow-right"
            aria-hidden="true"
            style='width:26.5826px;height:29.3326px;-webkit-mask-image:url("/assets/components/deckclip-media/arrow-left-arrow-right-c99c2a0a1.png");mask-image:url("/assets/components/deckclip-media/arrow-left-arrow-right-c99c2a0a1.png")'
          ></span></span
        ><h3>LAN sharing</h3
        ><p>Send items across your network, encrypted with AES-GCM and paired with TOTP.</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="network"
            aria-hidden="true"
            style='width:25.6674px;height:25.6674px;-webkit-mask-image:url("/assets/components/deckclip-media/network-fc37918e1.png");mask-image:url("/assets/components/deckclip-media/network-fc37918e1.png")'
          ></span></span
        ><h3>Direct connection</h3><p>Connect by IP address when a VPN or Bonjour gets in the way.</p></li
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
      ><h2>Repetitive work</h2><p>The same pieces of text, pasted again and again, in order.</p></div
    ><ul class="deck-use-case-points"
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="list-number"
            aria-hidden="true"
            style='width:27.5px;height:22px;-webkit-mask-image:url("/assets/components/deckclip-media/list-number-bab436ec5.png");mask-image:url("/assets/components/deckclip-media/list-number-bab436ec5.png")'
          ></span></span
        ><h3>Queue paste</h3><p>Collect several items, then paste them one after another.</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="wand-and-stars"
            aria-hidden="true"
            style='width:27.5px;height:25.2076px;-webkit-mask-image:url("/assets/components/deckclip-media/wand-and-stars-5751b6802.png");mask-image:url("/assets/components/deckclip-media/wand-and-stars-5751b6802.png")'
          ></span></span
        ><h3>Smart rules</h3
        ><p>Match conditions and run actions on what you copy, with JavaScript plugins.</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="keyboard"
            aria-hidden="true"
            style='width:32.5424px;height:21.0826px;-webkit-mask-image:url("/assets/components/deckclip-media/keyboard-1a92d82de.png");mask-image:url("/assets/components/deckclip-media/keyboard-1a92d82de.png")'
          ></span></span
        ><h3>Type to paste</h3><p>ZedLike types the text out for fields that refuse a paste.</p></li
      ><li class="deck-rise" data-reveal=""
        ><span class="deck-use-case-glyph"
          ><span
            class="deck-icon-symbol"
            data-sym="bolt"
            aria-hidden="true"
            style='width:21.5424px;height:28.875px;-webkit-mask-image:url("/assets/components/deckclip-media/bolt-56b96de4e.png");mask-image:url("/assets/components/deckclip-media/bolt-56b96de4e.png")'
          ></span></span
        ><h3>Shortcuts</h3><p>Read recent clipboard items from Siri Shortcuts.</p></li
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
    ><div class="deck-section-heading-dim"><h2 class="deck-section-heading-subtitle">Download ZedLike</h2></div
    ><p class="deck-site-hero-lead"
      ><span class="deck-site-clause-spaced">Free.</span
      ><span class="deck-site-clause-spaced">macOS 14 or later,</span><span>Apple silicon and Intel.</span></p
    ><div class="deck-site-closing-actions"
      ><button
        type="button"
        class="deck-site-button"
        title="brew install --cask yuzeguitarist/deck/deckclip"
        aria-label="Install with Homebrew: brew install --cask yuzeguitarist/deck/deckclip"
        ><span aria-live="polite">Install with Homebrew</span></button
      ><a class="deck-site-button deck-site-primary" href="/download?start#install" rel="nofollow"
        >Download<kbd class="deck-site-key">D</kbd></a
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
