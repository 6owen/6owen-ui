// Page markup captured from Deck. Keep links, content, and responsive styling together.
// Simplified Chinese documentation

import type { DeckPage } from "../../components/deck-content"

const pages: Record<string, DeckPage> = {
  "/zh-cn/docs": {
    locale: "zh",
    title: "文档 — ZedLike",
    description: "ZedLike 是 macOS 上的剪贴板管理器：记录、搜索并粘贴你复制过的内容。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2><a href="/zh-cn/docs" aria-current="page">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
        ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
      ><div class="deck-docs-group"
        ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>文档目录</span><span class="deck-docs-current">ZedLike 使用指南</span></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2><a href="/zh-cn/docs" aria-current="page">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
          ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
        ><div class="deck-docs-group"
          ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>ZedLike 使用指南</h1><p>ZedLike 是 macOS 上的剪贴板管理器：记录、搜索并粘贴你复制过的内容。</p></header
    ><div class="deck-docs-body"
      ><p
        >ZedLike 是 macOS 上的剪贴板管理器。它记录你复制过的内容，支持搜索历史，并能把任意一条粘贴到当前使用的应用里。</p
      ><section id="入门"
        ><h2><a href="#入门">入门</a></h2
        ><ul
          ><li><a href="/zh-cn/docs/get-started/installation">安装</a>：系统要求、权限、更新与卸载。</li
          ><li><a href="/zh-cn/docs/get-started/quick-start">快速上手</a>：几分钟内学会复制、搜索和粘贴。</li
          ><li
            ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a>：导入其他剪贴板工具的历史记录。</li
          ></ul
        ></section
      ><section id="使用指南"
        ><h2><a href="#使用指南">使用指南</a></h2
        ><ul
          ><li
            ><a href="/zh-cn/docs/guides/history">历史记录与整理</a
            >：记录的内容、标签、保留时长、存储位置和导出。</li
          ><li><a href="/zh-cn/docs/guides/search">搜索</a>：搜索模式、正则表达式和搜索规则。</li
          ><li
            ><a href="/zh-cn/docs/guides/paste">粘贴</a
            >：纯文本、快速粘贴、队列模式、模拟键盘输入粘贴和光标助手。</li
          ><li><a href="/zh-cn/docs/guides/previews">预览与智能识别</a>：预览、OCR、计算、链接和代码。</li
          ><li
            ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a>：ZedLike 会跳过什么，以及如何保护你的历史记录。</li
          ><li
            ><a href="/zh-cn/docs/guides/lan-sharing">局域网共享</a>：把内容发送到同一网络里的其他设备。</li
          ></ul
        ></section
      ><section id="自动化"
        ><h2><a href="#自动化">自动化</a></h2
        ><ul
          ><li><a href="/zh-cn/docs/automation/smart-rules">智能规则</a>：在复制时自动处理内容。</li
          ><li><a href="/zh-cn/docs/automation/shortcuts">快捷指令</a>：在 Siri 快捷指令中使用 ZedLike。</li
          ><li><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a>：在终端里控制 ZedLike。</li
          ><li><a href="/zh-cn/docs/automation/mcp">MCP</a>：把 ZedLike 接入 MCP 客户端。</li
          ><li><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a>：就你的历史记录提问。</li></ul
        ></section
      ><section id="参考"
        ><h2><a href="#参考">参考</a></h2
        ><ul
          ><li><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a>：所有默认快捷键。</li
          ><li><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a>：搜索规则与正则表达式。</li
          ><li><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a>：常见问题与解决办法。</li></ul
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a class="deck-docs-next" href="/zh-cn/docs/get-started/installation"
          ><span>下一页</span>安装</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#入门" data-spy="入门">入门</a><a href="#使用指南" data-spy="使用指南">使用指南</a
      ><a href="#自动化" data-spy="自动化">自动化</a><a href="#参考" data-spy="参考">参考</a></span
    ></aside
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
  "/zh-cn/docs/automation/ai-assistant": {
    locale: "zh",
    title: "AI 助手 — 文档 — ZedLike",
    description: "与可以搜索剪贴板历史的 AI 对话，并选择账户和模型。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2
        ><a href="/zh-cn/docs">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a
        ></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2
        ><a href="/zh-cn/docs/guides/history">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search">搜索</a
        ><a href="/zh-cn/docs/guides/paste">粘贴</a
        ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a
        ></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2
        ><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a
        ><a href="/zh-cn/docs/automation/mcp">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant" aria-current="page">AI 助手</a
        ></div
      ><div class="deck-docs-group"
        ><h2>参考</h2
        ><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a
        ></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary
        ><span>文档目录</span
        ><span class="deck-docs-current">AI 助手</span
        ></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2
          ><a href="/zh-cn/docs">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a
          ></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2
          ><a href="/zh-cn/docs/guides/history">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search">搜索</a
          ><a href="/zh-cn/docs/guides/paste">粘贴</a
          ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a
          ></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2
          ><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a
          ><a href="/zh-cn/docs/automation/mcp">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant" aria-current="page">AI 助手</a
          ></div
        ><div class="deck-docs-group"
          ><h2>参考</h2
          ><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a
          ></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>AI 助手</h1
      ><p>与可以搜索剪贴板历史的 AI 对话，并选择账户和模型。</p
      ></header
    ><div class="deck-docs-body"
      ><p>你可以在聊天窗口中与 AI 对话。AI 可以搜索剪贴板历史、使用工具，并在你允许后更改 ZedLike 中的内容。</p
      ><section id="添加账户"
        ><h2
          ><a href="#添加账户">添加账户</a
          ></h2
        ><aside data-alert="warning"
          ><strong>警告</strong
          ><p>使用 AI 时，你的消息、附件以及 AI 读取的剪贴板内容会发送到服务商的服务器，其中可能包含个人信息。添加账户前，请先 <a href="#查看服务商的数据政策">查看服务商的数据政策</a>。</p
          ></aside
        ><p>打开 <strong>设置 › AI 助手</strong>，然后在 <strong>账户</strong> 下点击 <strong>添加账户</strong>。每种账户可以添加一个。ZedLike 使用你添加的第一个账户进行对话。</p
        ><p>你也可以在终端中运行 <code>deckclip login</code>。ZedLike 与 <a href="/zh-cn/docs/automation/cli">命令行</a> 使用相同的账户、模型和对话。</p
        ><h3>查看服务商的数据政策</h3
        ><p>ZedLike 无法控制服务商如何处理收到的内容。添加账户前，请仔细阅读服务商的隐私政策和数据保留政策，并确认以下几点：</p
        ><ul
          ><li
            ><strong>数据保留</strong>：服务商会保留哪些内容、保留多久，以及谁可以访问。</li
          ><li
            ><strong>数据用途</strong>：除了生成回复，服务商是否会将内容用于其他用途，或提供给第三方。</li
          ><li
            ><strong>模型训练</strong>：服务商是否会使用你的内容训练模型。如果有相关选项，请务必关闭。否则，你的剪贴板内容和个人信息可能会被用于训练。</li
          ></ul
        ><p>如果服务商没有清楚说明如何处理你的数据，请不要添加。转发请求的第三方服务也会收到你的内容，请同样检查。</p
        ><p>同一服务商的订阅和 API 可能适用不同的政策，请分别查看。政策也可能会更改，请定期重新检查。</p
        ><p>如果不希望内容离开你的 Mac，请使用 <a href="#本机">本机</a> 上运行的模型。</p
        ><h3>订阅</h3
        ><p>使用现有的 AI 订阅。</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>账户</th
                ><th>登录方式</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>Claude</strong
                  ></td
                ><td>通过 Claude Code 登录。</td
                ></tr
              ><tr
                ><td
                  ><strong>ChatGPT</strong
                  ></td
                ><td>在浏览器中登录。ZedLike 不会保存你的密码。</td
                ></tr
              ><tr
                ><td
                  ><strong>Cursor</strong
                  ></td
                ><td>通过 Cursor CLI 登录。</td
                ></tr
              ><tr
                ><td
                  ><strong>Gemini</strong
                  ></td
                ><td>通过 Antigravity CLI 登录，使用 Google AI 订阅。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>Claude、Cursor 和 Gemini 需要安装命令行工具并登录：</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>工具</th
                ><th>登录命令</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td>Claude Code</td
                ><td
                  ><code>claude auth login --claudeai</code
                  ></td
                ></tr
              ><tr
                ><td>Cursor CLI</td
                ><td
                  ><code>cursor-agent login</code
                  ></td
                ></tr
              ><tr
                ><td>Antigravity CLI</td
                ><td
                  ><code>agy</code
                  ></td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>安装命令依次为：</p
        ><pre tabindex="0"
          ><code>curl -fsSL https://claude.ai/install.sh | bash
curl -fsSL https://cursor.com/install | bash
curl -fsSL https://antigravity.google/cli/install.sh | bash</code
          ></pre
        ><ul
          ><li>如果账户显示“未安装 Claude Code”或其他工具，请点击 <strong>安装</strong>。ZedLike 会在终端中运行安装命令。</li
          ><li>如果账户显示“请在终端中完成登录”，请在打开的终端窗口中登录。ZedLike 最多等待十分钟。若要停止等待，请点击 <strong>取消</strong>。</li
          ><li>若要重新登录，请从账户菜单中选择 <strong>在终端中登录</strong>。</li
          ></ul
        ><p>ZedLike 在单独的空文件夹中运行这些工具，不使用你的环境变量中的 API 密钥。工具只能使用 ZedLike 提供的功能，不能使用自带的文件、命令和网络功能。</p
        ><h3>API 密钥</h3
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>账户</th
                ><th>需要填写的内容</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>Anthropic API</strong
                  ></td
                ><td>API 密钥。若要使用兼容 Anthropic 的服务，请更改 <strong>API 地址</strong>。</td
                ></tr
              ><tr
                ><td
                  ><strong>OpenAI API</strong
                  ></td
                ><td>API 密钥。若要通过代理连接，请更改 <strong>API 地址</strong>。</td
                ></tr
              ><tr
                ><td
                  ><strong>OpenRouter</strong
                  ></td
                ><td>API 密钥。</td
                ></tr
              ><tr
                ><td
                  ><strong>OpenAI 兼容 API</strong
                  ></td
                ><td>服务的 <strong>API 地址</strong> 和 API 密钥。适用于 DeepSeek、Groq 或 Together 等服务，可与 OpenAI API 同时使用。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>API 密钥保存在钥匙串中。</p
        ><h3>本机</h3
        ><p>选择 <strong>Ollama</strong>、<strong>LM Studio</strong> 或 <strong>其他 OpenAI 兼容服务</strong>，然后检查 <strong>API 地址</strong>。请求会发送到你填写的地址。仅在服务器要求时填写 <strong>密钥</strong>。如果账户显示“无法连接”，请确保服务器正在运行，然后点击 <strong>重试</strong>。</p
        ><h3>管理账户</h3
        ><p>打开账户的菜单，然后选择：</p
        ><ul
          ><li
            ><strong>刷新</strong>：检查登录状态并更新模型列表。</li
          ><li
            ><strong>编辑</strong>：更改 API 密钥或本地服务器。</li
          ><li
            ><strong>在终端中登录</strong>：重新登录 Claude、Cursor 或 Gemini。</li
          ><li
            ><strong>退出登录</strong> 或 <strong>移除</strong>：从 ZedLike 中移除账户。API 密钥会从钥匙串中删除。Claude、Cursor 和 Gemini 的命令行工具会保持登录状态。</li
          ></ul
        ></section
      ><section id="选择默认模型"
        ><h2
          ><a href="#选择默认模型">选择默认模型</a
          ></h2
        ><p>添加账户后，你可以在 <strong>默认模型</strong> 下更改：</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>设置</th
                ><th>用途</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>对话</strong
                  ></td
                ><td>聊天窗口和命令行中的对话。</td
                ></tr
              ><tr
                ><td
                  ><strong>智能规则</strong
                  ></td
                ><td>智能规则中的 AI 动作。选择 <strong>与对话相同</strong> 可使用对话的模型。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>部分模型支持思考强度。你可以在模型旁的菜单中选择 <strong>自动</strong> 或其他级别。</p
        ></section
      ><section id="查看订阅用量"
        ><h2
          ><a href="#查看订阅用量">查看订阅用量</a
          ></h2
        ><p>Claude、ChatGPT 和 Gemini 账户旁的圆环显示订阅用量。达到上限时，圆环变为红色。点击圆环可查看每项限额的用量和重置时间。</p
        ></section
      ><section id="对话"
        ><h2
          ><a href="#对话">对话</a
          ></h2
        ><p>按 <strong>⌥⇧Space</strong> 打开聊天窗口。若要更改快捷键，请打开 <strong>设置 › AI 助手</strong>，然后在 <strong>快捷键</strong> 下录制新的组合键。若要询问某条记录，请在面板中右键点击该记录，然后选择 <strong>询问 AI</strong>。</p
        ><p>拖移窗口顶部可移动窗口，拖移边缘可调整大小。按 <strong>Esc</strong> 可关闭窗口，回复会在后台继续生成。如果十分钟后再次打开窗口，ZedLike 会开始新对话。以往的对话保留在历史对话中。</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>位置</th
                ><th>操作</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>+</strong
                  ></td
                ><td>附加文件、文件夹或最近复制的内容，或者显示历史对话。</td
                ></tr
              ><tr
                ><td>输入框</td
                ><td>粘贴或拖入文件、文件夹、图片或长文本。支持文本、PDF、Word 和图片。如果模型不支持图片，ZedLike 会发送图片中的文字。</td
                ></tr
              ><tr
                ><td>模型名称</td
                ><td>更改模型、思考强度和操作权限，或者查看用量。</td
                ></tr
              ><tr
                ><td>回复下方</td
                ><td>复制回复、将其粘贴到其他 App、保存到剪贴板历史，或者重新生成。</td
                ></tr
              ><tr
                ><td>你的消息</td
                ><td>将指针移到消息上可复制或编辑。重新发送后，该消息之后的内容会被替换。</td
                ></tr
              ><tr
                ><td>历史对话</td
                ><td>搜索、打开、重命名或删除对话。若要恢复刚删除的对话，请点击 <strong>撤销</strong>。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>有关快捷键，请参阅 <a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a>。对话仅保存在你的 Mac 上。</p
        ><h3>较长的对话</h3
        ><p>当对话接近模型的上下文上限时，ZedLike 会为较早的消息生成摘要，并保留最近的消息。你仍可以查看所有消息。若要查看已用的上下文，请点击模型名称，然后选择 <strong>用量</strong>。在命令行中，你可以随时使用 <code>/compact</code> 生成摘要。</p
        ><p>对于 Claude、Cursor 和 Gemini 账户，摘要由各自的命令行工具生成。</p
        ></section
      ><section id="ai-可以使用的内容"
        ><h2
          ><a href="#ai-可以使用的内容">AI 可以使用的内容</a
          ></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>内容</th
                ><th>AI 可以执行的操作</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td>剪贴板历史</td
                ><td>搜索、读取和统计记录，保存文本，设置标签和标题，复制记录，将记录添加到 <a href="/zh-cn/docs/guides/paste">粘贴队列</a>，以及删除记录。</td
                ></tr
              ><tr
                ><td>模版库和文本转换</td
                ><td>查看和保存模版，转换文本。</td
                ></tr
              ><tr
                ><td>智能规则和脚本插件</td
                ><td>查看、创建、修改和删除，以及运行插件。</td
                ></tr
              ><tr
                ><td>网页</td
                ><td>搜索网页和读取网页内容。</td
                ></tr
              ><tr
                ><td>附加的文件夹</td
                ><td>列出、搜索和读取其中的文件。</td
                ></tr
              ><tr
                ><td>记忆</td
                ><td>记住你的偏好和习惯，并用于以后的对话。</td
                ></tr
              ><tr
                ><td>工作笔记</td
                ><td>为进行中的工作保存加密笔记，并在以后的对话中继续。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>若要停止保存和使用记忆或工作笔记，请在 <strong>设置 › AI 助手</strong> 中关闭 <strong>启用记忆</strong> 或 <strong>启用工作笔记</strong>。</p
        ><h3>文件夹</h3
        ><p>附加文件夹后，AI 可以搜索其中的文本、PDF 和 Word 文档，并读取文件和图片中的文字。AI 不能更改文件，也不能访问其他文件夹。ZedLike 会跳过隐藏文件、<code>node_modules</code> 和 <code>build</code> 等自动生成的文件夹，以及通常包含密钥或密码的文件。</p
        ><h3>脚本</h3
        ><p>处理大量记录或文件时，AI 可以运行脚本，一次完成多个步骤。只有结果会发送给服务商。若要查看代码、步骤和结果，请在对话中点击脚本。</p
        ><p>脚本只能使用上表中的内容，并遵循相同的操作权限。</p
        ></section
      ><section id="哪些操作需要批准"
        ><h2
          ><a href="#哪些操作需要批准">哪些操作需要批准</a
          ></h2
        ><p>你可以在 <strong>设置 › AI 助手</strong> 中更改 <strong>操作权限</strong>：</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>操作权限</th
                ><th>说明</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>每次询问</strong
                  ></td
                ><td>在更改任何内容前询问。</td
                ></tr
              ><tr
                ><td
                  ><strong>自动</strong
                  ></td
                ><td>仅在操作无法撤销时询问。这是默认设置。</td
                ></tr
              ><tr
                ><td
                  ><strong>始终允许</strong
                  ></td
                ><td>执行所有操作而不询问。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>选择 <strong>自动</strong> 时：</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>操作</th
                ><th>是否询问</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td>搜索和读取剪贴板历史或附加的文件夹、转换文本、搜索网页</td
                ><td>否</td
                ></tr
              ><tr
                ><td>保存文本、设置标签和标题、复制记录、添加到粘贴队列、保存模版</td
                ><td>否</td
                ></tr
              ><tr
                ><td>保存或删除记忆和工作笔记</td
                ><td>否</td
                ></tr
              ><tr
                ><td>打开网页</td
                ><td>仅当对话包含私人内容，而网址并非来自你、搜索结果或 AI 读取的内容时</td
                ></tr
              ><tr
                ><td>创建或修改脚本插件</td
                ><td>仅当会替换其他插件时</td
                ></tr
              ><tr
                ><td>运行脚本插件</td
                ><td>仅当插件需要访问网络且尚未允许时</td
                ></tr
              ><tr
                ><td>创建或修改智能规则</td
                ><td>仅当规则会删除或忽略记录、使用 AI，或运行访问网络的插件时</td
                ></tr
              ><tr
                ><td>删除记录、脚本插件或智能规则</td
                ><td>是</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>询问时，ZedLike 会显示将要更改的内容。你可以允许一次、在此对话中始终允许，或者拒绝。</p
        ><aside data-alert="note"
          ><strong>注意</strong
          ><p>网页或剪贴板内容可能包含误导 AI 的指令。为保护私人信息，ZedLike 会在打开网页前检查网址。</p
          ></aside
        ><p>若要在其他 AI App 中使用剪贴板历史，请参阅 <a href="/zh-cn/docs/automation/mcp">MCP</a>。若要自动处理记录，请参阅 <a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a>。</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html">在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/zh-cn/docs/automation/mcp"
          ><span>上一页</span>MCP</a
        ><a class="deck-docs-next" href="/zh-cn/docs/reference/keyboard-shortcuts"
          ><span>下一页</span>键盘快捷键</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#添加账户" data-spy="添加账户">添加账户</a
      ><a href="#选择默认模型" data-spy="选择默认模型">选择默认模型</a
      ><a href="#查看订阅用量" data-spy="查看订阅用量">查看订阅用量</a
      ><a href="#对话" data-spy="对话">对话</a
      ><a href="#ai-可以使用的内容" data-spy="ai-可以使用的内容">AI 可以使用的内容</a
      ><a href="#哪些操作需要批准" data-spy="哪些操作需要批准">哪些操作需要批准</a
      ></span
    ></aside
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
  "/zh-cn/docs/automation/cli": {
    locale: "zh",
    title: "deckclip 命令行 — 文档 — ZedLike",
    description: "在终端中与 AI 对话、搜索和更改剪贴板历史，以及编写脚本。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2
        ><a href="/zh-cn/docs">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a
        ></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2
        ><a href="/zh-cn/docs/guides/history">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search">搜索</a
        ><a href="/zh-cn/docs/guides/paste">粘贴</a
        ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a
        ></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2
        ><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli" aria-current="page">deckclip 命令行</a
        ><a href="/zh-cn/docs/automation/mcp">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a
        ></div
      ><div class="deck-docs-group"
        ><h2>参考</h2
        ><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a
        ></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary
        ><span>文档目录</span
        ><span class="deck-docs-current">deckclip 命令行</span
        ></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2
          ><a href="/zh-cn/docs">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a
          ></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2
          ><a href="/zh-cn/docs/guides/history">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search">搜索</a
          ><a href="/zh-cn/docs/guides/paste">粘贴</a
          ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a
          ></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2
          ><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli" aria-current="page">deckclip 命令行</a
          ><a href="/zh-cn/docs/automation/mcp">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a
          ></div
        ><div class="deck-docs-group"
          ><h2>参考</h2
          ><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a
          ></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>deckclip 命令行</h1
      ><p>在终端中与 AI 对话、搜索和更改剪贴板历史，以及编写脚本。</p
      ></header
    ><div class="deck-docs-body"
      ><p>使用 <code>deckclip</code> 可在终端中访问剪贴板历史、与 AI 对话，以及在脚本中使用 ZedLike。<code>deckclip</code> 与 ZedLike 共享账户、模型、操作权限和对话。</p
      ><section id="安装和启用"
        ><h2
          ><a href="#安装和启用">安装和启用</a
          ></h2
        ><p
          ><code>deckclip</code> 随 ZedLike 一起安装。首次打开 ZedLike 时，它会链接到 <code>/usr/local/bin</code>；如果该位置不可写入，则链接到 <code>~/.local/bin</code>。</p
        ><ol
          ><li>在 ZedLike 中打开 <strong>设置 › ZedLike CLI</strong>。</li
          ><li>打开 <strong>启用 ZedLike CLI</strong>。</li
          ><li>打开新的终端窗口，然后运行 <code>deckclip</code>。</li
          ></ol
        ><p>使用 <code>deckclip</code> 时，ZedLike 必须处于打开状态。</p
        ></section
      ><section id="开始使用"
        ><h2
          ><a href="#开始使用">开始使用</a
          ></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>命令</th
                ><th>说明</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>deckclip</code
                  ></td
                ><td>开始对话。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip -p "查找我的航班号"</code
                  ></td
                ><td>提问并输出回复。</td
                ></tr
              ><tr
                ><td>\`git diff \\</td
                ><td>deckclip -p "撰写提交信息" --copy\`</td
                ><td>将命令的输出发送给 AI，并复制回复。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip search app:Safari 发票</code
                  ></td
                ><td>搜索剪贴板历史。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip pick</code
                  ></td
                ><td>选择一条记录并输出。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>若要查看所有命令，请运行 <code>deckclip -h</code>。若要查看某个命令的帮助，请运行 <code>deckclip help &lt;命令&gt;</code>。若要检查与 ZedLike 的连接，请运行 <code>deckclip health</code>。</p
        ></section
      ><section id="对话"
        ><h2
          ><a href="#对话">对话</a
          ></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>命令</th
                ><th>说明</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>deckclip</code
                  ></td
                ><td>开始新对话。你可以在命令后输入第一条消息：<code>deckclip "解释此错误"</code>。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip -c</code
                  ></td
                ><td>继续最近的对话。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip -r</code
                  ></td
                ><td>从列表中选择要继续的对话。若要继续特定对话，请使用 <code>deckclip -r &lt;id&gt;</code>。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>新对话会显示建议和最近的对话。按 <strong>↓</strong> 可选择其中一项。AI 回复时，你可以输入下一条消息，它会在回复完成后发送。</p
        ><h3>撰写消息</h3
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>按键</th
                ><th>说明</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>/</code
                  ></td
                ><td>显示命令。按 <strong>⌃P</strong> 可显示所有操作。</td
                ></tr
              ><tr
                ><td
                  ><code>@</code
                  ></td
                ><td>提及剪贴板记录。</td
                ></tr
              ><tr
                ><td
                  ><code>!</code
                  ></td
                ><td>运行命令并附加输出。</td
                ></tr
              ><tr
                ><td
                  ><strong>⇧Return</strong>、<strong>⌥Return</strong> 或 <strong>⌃J</strong
                  ></td
                ><td>换行。你也可以输入 <code>\\</code>，然后按 <strong>Return</strong>。</td
                ></tr
              ><tr
                ><td
                  ><strong>↑</strong> 和 <strong>↓</strong
                  ></td
                ><td>浏览以往的消息。按 <strong>⌃R</strong> 可搜索。</td
                ></tr
              ><tr
                ><td
                  ><strong>⌃V</strong
                  ></td
                ><td>粘贴图片。你也可以将文件和文件夹拖到窗口中。</td
                ></tr
              ><tr
                ><td
                  ><strong>⌃G</strong
                  ></td
                ><td>在 <code>VISUAL</code> 或 <code>EDITOR</code> 指定的编辑器中撰写。</td
                ></tr
              ><tr
                ><td
                  ><strong>⌃S</strong
                  ></td
                ><td>暂存或恢复消息。</td
                ></tr
              ><tr
                ><td
                  ><strong>⇧Tab</strong
                  ></td
                ><td>切换操作权限。</td
                ></tr
              ><tr
                ><td
                  ><strong>Esc</strong
                  ></td
                ><td>停止回复。</td
                ></tr
              ><tr
                ><td
                  ><strong>?</strong
                  ></td
                ><td>显示键盘快捷键。</td
                ></tr
              ><tr
                ><td
                  ><strong>⌃D</strong>，或连按两次 <strong>⌃C</strong
                  ></td
                ><td>退出。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><h3>浏览对话</h3
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>按键</th
                ><th>说明</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>Page Up</strong> 和 <strong>Page Down</strong
                  ></td
                ><td>滚动。按 <strong>⌥↑</strong> 或 <strong>⌥↓</strong> 可跳到上一个或下一个问题。</td
                ></tr
              ><tr
                ><td
                  ><strong>Tab</strong
                  ></td
                ><td>使用方向键浏览。按 <strong>Return</strong> 可展开工具或编辑消息，按 <strong>C</strong> 可复制，按 <strong>Esc</strong> 可返回。</td
                ></tr
              ><tr
                ><td
                  ><strong>⌃F</strong
                  ></td
                ><td>在对话中查找。</td
                ></tr
              ><tr
                ><td
                  ><strong>⌃O</strong
                  ></td
                ><td>显示或隐藏所有详细信息。</td
                ></tr
              ><tr
                ><td>连按两次 <strong>Esc</strong
                  ></td
                ><td>编辑并重新发送消息。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>你也可以使用鼠标滚动、点击工具以显示详细信息，以及拖移以复制文本。若要使用终端自带的选择功能，请在拖移时按住 <strong>⌥</strong> 或 <strong>⇧</strong>。</p
        ><p>AI 请求批准时，按 <strong>1</strong> 可允许，按 <strong>2</strong> 可在此对话中始终允许，按 <strong>3</strong> 可拒绝并提供反馈，按 <strong>Esc</strong> 可拒绝。</p
        ><h3>命令</h3
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>命令</th
                ><th>说明</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>/new</code
                  ></td
                ><td>开始新对话。</td
                ></tr
              ><tr
                ><td
                  ><code>/resume</code
                  ></td
                ><td>继续以往的对话。</td
                ></tr
              ><tr
                ><td
                  ><code>/model [名称]</code
                  ></td
                ><td>更改模型和思考强度。</td
                ></tr
              ><tr
                ><td
                  ><code>/permissions</code
                  ></td
                ><td>更改操作权限。请参阅 <a href="/zh-cn/docs/automation/ai-assistant#哪些操作需要批准">哪些操作需要批准</a>。</td
                ></tr
              ><tr
                ><td
                  ><code>/compact [重点]</code
                  ></td
                ><td>为对话生成摘要以释放上下文。</td
                ></tr
              ><tr
                ><td
                  ><code>/copy</code
                  ></td
                ><td>复制最后一条回复。</td
                ></tr
              ><tr
                ><td
                  ><code>/retry</code
                  ></td
                ><td>重新生成最后一条回复。</td
                ></tr
              ><tr
                ><td
                  ><code>/edit</code
                  ></td
                ><td>编辑并重新发送消息。</td
                ></tr
              ><tr
                ><td
                  ><code>/find</code
                  ></td
                ><td>在对话中查找。</td
                ></tr
              ><tr
                ><td
                  ><code>/details</code
                  ></td
                ><td>显示或隐藏所有详细信息。</td
                ></tr
              ><tr
                ><td
                  ><code>/attach [路径]</code
                  ></td
                ><td>附加文件或文件夹。</td
                ></tr
              ><tr
                ><td
                  ><code>/paste</code
                  ></td
                ><td>附加剪贴板内容。</td
                ></tr
              ><tr
                ><td
                  ><code>/editor</code
                  ></td
                ><td>在编辑器中撰写。</td
                ></tr
              ><tr
                ><td
                  ><code>/export [文件]</code
                  ></td
                ><td>将对话导出为 Markdown。</td
                ></tr
              ><tr
                ><td
                  ><code>/rename [标题]</code
                  ></td
                ><td>重命名对话。</td
                ></tr
              ><tr
                ><td
                  ><code>/usage</code
                  ></td
                ><td>显示订阅用量。</td
                ></tr
              ><tr
                ><td
                  ><code>/login</code
                  ></td
                ><td>管理 AI 账户。</td
                ></tr
              ><tr
                ><td
                  ><code>/sound</code
                  ></td
                ><td>打开或关闭完成提示音。</td
                ></tr
              ><tr
                ><td
                  ><code>/help</code
                  ></td
                ><td>显示键盘快捷键。</td
                ></tr
              ><tr
                ><td
                  ><code>/quit</code
                  ></td
                ><td>退出。</td
                ></tr
              ></tbody
            ></table
          ></div
        ></section
      ><section id="单次提问"
        ><h2
          ><a href="#单次提问">单次提问</a
          ></h2
        ><p>使用 <code>-p</code> 可输出回复并退出。管道输入会附加到问题。</p
        ><pre tabindex="0"
          ><code>cat error.log | deckclip -p "解释此错误"
deckclip -c -p "提供修复方法"</code
          ></pre
        ><p>以下选项适用于 <code>-p</code>。除最后四行外，它们也适用于对话。</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>选项</th
                ><th>说明</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>-m &lt;模型&gt;</code
                  ></td
                ><td>要使用的模型：ID 或部分名称。默认模型保持不变。</td
                ></tr
              ><tr
                ><td
                  ><code>-e &lt;强度&gt;</code
                  ></td
                ><td>思考强度，例如 <code>low</code>、<code>high</code> 或 <code>auto</code>。</td
                ></tr
              ><tr
                ><td
                  ><code>--permissions &lt;模式&gt;</code
                  ></td
                ><td>操作权限：<code>ask</code>、<code>auto</code> 或 <code>full</code>。<code>-y</code> 与 <code>full</code> 相同。</td
                ></tr
              ><tr
                ><td
                  ><code>--tools &lt;名称&gt;</code
                  ></td
                ><td>AI 可以使用的工具，以逗号分隔。若不使用工具，请输入 <code>--tools ""</code>。</td
                ></tr
              ><tr
                ><td
                  ><code>--system &lt;文本&gt;</code
                  ></td
                ><td>给 AI 的附加指令。</td
                ></tr
              ><tr
                ><td
                  ><code>--clip &lt;记录&gt;</code
                  ></td
                ><td>附加剪贴板记录。<code>@1</code> 为最新记录。</td
                ></tr
              ><tr
                ><td
                  ><code>-f &lt;路径&gt;</code
                  ></td
                ><td>附加文本、PDF、Word 或图片文件，或者 <a href="/zh-cn/docs/automation/ai-assistant#文件夹">文件夹</a>。</td
                ></tr
              ><tr
                ><td
                  ><code>--copy</code>、<code>--save</code
                  ></td
                ><td>复制回复，或将其保存到剪贴板历史。</td
                ></tr
              ><tr
                ><td
                  ><code>-o json</code
                  ></td
                ><td>以 JSON 格式输出回复、对话和未允许的操作。</td
                ></tr
              ><tr
                ><td
                  ><code>-o stream-json</code
                  ></td
                ><td>每行输出一个 JSON 事件。最后一个事件为 <code>result</code>。</td
                ></tr
              ><tr
                ><td
                  ><code>-q</code
                  ></td
                ><td>仅输出回复。默认情况下，进度显示在标准错误中。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>如果操作需要批准，<code>deckclip</code> 会在终端中询问。在定时任务等无法询问的环境中，该操作不会执行。</p
        ><h3>后台回复</h3
        ><pre tabindex="0"
          ><code>deckclip -b --notify "总结本周复制的内容"
deckclip chats wait</code
          ></pre
        ><p>使用 <code>-b</code> 可在后台生成回复。使用 <code>--notify</code> 可在完成时收到通知。</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>命令</th
                ><th>说明</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>deckclip chats</code
                  ></td
                ><td>列出对话。若要搜索，请使用 <code>deckclip chats list &lt;搜索词&gt;</code>。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip chats wait [对话]</code
                  ></td
                ><td>等待回复并输出。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip chats show [对话]</code
                  ></td
                ><td>输出对话内容。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip chats stop [对话]</code
                  ></td
                ><td>停止正在生成的回复。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip chats rename &lt;对话&gt; &lt;标题&gt;</code
                  ></td
                ><td>重命名对话。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip chats delete &lt;对话&gt;…</code
                  ></td
                ><td>删除对话。使用 <code>-y</code> 可跳过确认。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>使用对话 ID 或其开头部分指定对话。省略时，使用最近的对话。</p
        ></section
      ><section id="剪贴板历史"
        ><h2
          ><a href="#剪贴板历史">剪贴板历史</a
          ></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>命令</th
                ><th>说明</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>deckclip list</code
                  ></td
                ><td>列出最近的记录。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip search &lt;搜索词&gt;</code
                  ></td
                ><td>搜索剪贴板历史。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip get [记录]</code
                  ></td
                ><td>输出完整内容。使用 <code>-o &lt;文件&gt;</code> 可保存到文件。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip pick [搜索词]</code
                  ></td
                ><td>选择一条记录并输出。使用 <code>-c</code> 可改为复制。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip copy [记录]</code
                  ></td
                ><td>将记录复制到剪贴板。使用 <code>--plain</code> 可移除格式。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip read</code
                  ></td
                ><td>输出最新记录。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip write [文本]</code
                  ></td
                ><td>将文本保存到剪贴板历史。省略文本时，从标准输入读取。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip watch</code
                  ></td
                ><td>持续输出新复制的内容。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip tag &lt;记录&gt;…</code
                  ></td
                ><td>使用 <code>-t &lt;标签&gt;</code> 设置标签，使用 <code>--title &lt;标题&gt;</code> 设置标题。使用 <code>-t ""</code> 可移除标签。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip tags</code
                  ></td
                ><td>列出标签。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip delete &lt;记录&gt;…</code
                  ></td
                ><td>删除记录。使用 <code>-y</code> 可跳过确认。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip paste &lt;1-9&gt;</code
                  ></td
                ><td>将面板中的记录粘贴到当前 App。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip panel toggle</code
                  ></td
                ><td>显示或隐藏面板。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>使用 ID 指定记录，或使用 <code>@1</code> 表示最新记录，<code>@2</code> 表示前一条记录。<code>list</code> 和 <code>search</code> 会显示 ID。</p
        ><pre tabindex="0"
          ><code>deckclip write --tag 工作 --title "会议" &lt; notes.txt
deckclip tag @1 @2 -t 工作
deckclip get 1042 -o screenshot.png
deckclip paste 2 --plain --target com.apple.TextEdit</code
          ></pre
        ><ul
          ><li>使用 <code>write -c</code> 可同时复制文本，使用 <code>write --raw</code> 可跳过智能规则。暂停记录时，无法保存文本。</li
          ><li>使用 <code>paste --target</code> 可通过 Bundle ID 指定要粘贴到的 App。</li
          ></ul
        ><h3>搜索和过滤</h3
        ><p
          ><code>search</code> 支持面板中的 <a href="/zh-cn/docs/reference/search-syntax">搜索规则</a>，例如 <code>app:Safari</code> 和 <code>type:url</code>。如果以排除规则开头，请添加斜杠：<code>/-app:Terminal</code>。</p
        ><pre tabindex="0"
          ><code>deckclip search "app:Safari+Chrome date:last week 发票"
deckclip search -m semantic "去东京的航班"</code
          ></pre
        ><p>使用 <code>-m</code> 选择搜索模式：<code>mixed</code>（默认）、<code>exact</code>、<code>fuzzy</code>、<code>regex</code> 或 <code>semantic</code>。没有结果时，退出码为 1。</p
        ><p>以下选项适用于 <code>list</code> 和 <code>search</code>：</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>选项</th
                ><th>说明</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>--type &lt;类型&gt;</code
                  ></td
                ><td>按类型过滤：<code>text</code>、<code>url</code>、<code>code</code>、<code>image</code>、<code>file</code>、<code>color</code> 或 <code>lan</code>（从其他 Mac 接收）。</td
                ></tr
              ><tr
                ><td
                  ><code>--app &lt;名称&gt;</code
                  ></td
                ><td>按来源 App 过滤。</td
                ></tr
              ><tr
                ><td
                  ><code>--date &lt;日期&gt;</code
                  ></td
                ><td>按日期过滤：<code>today</code>、<code>yesterday</code>、<code>7d</code>、<code>2w</code> 或 <code>2026-12-01</code> 等日期。</td
                ></tr
              ><tr
                ><td
                  ><code>--lang &lt;语言&gt;</code
                  ></td
                ><td>按编程语言过滤。</td
                ></tr
              ><tr
                ><td
                  ><code>-n &lt;数量&gt;</code
                  ></td
                ><td>结果的最大数量。默认为 20。</td
                ></tr
              ><tr
                ><td
                  ><code>--before &lt;id&gt;</code
                  ></td
                ><td>列出早于此记录的内容。仅适用于 <code>list</code>。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><h3>在脚本中使用</h3
        ><p>在管道中，<code>list</code> 和 <code>search</code> 为每条记录输出一行，并以制表符分隔 ID、类型、App、时间和文本。</p
        ><pre tabindex="0"
          ><code>deckclip list --type url -n 50 | cut -f5
deckclip list --format '{app}: {line}'
deckclip list --type file -0 | xargs -0 ls -l
deckclip watch --format '{time} {line}' &gt;&gt; copied.log</code
          ></pre
        ><p>使用 <code>--format</code> 可设置输出格式：<code>{id}</code>、<code>{type}</code>、<code>{app}</code>、<code>{time}</code>、<code>{date}</code>、<code>{title}</code>、<code>{text}</code> 和 <code>{line}</code>（单行文本）。使用 <code>-0</code> 可输出以 NUL 字符分隔的完整内容。</p
        ><h3>转换文本</h3
        ><pre tabindex="0"
          ><code>deckclip transform
pbpaste | deckclip transform json_format
deckclip transform base64_decode "aGVsbG8="</code
          ></pre
        ><p>省略名称时，<code>transform</code> 会列出内置转换和 <a href="/zh-cn/docs/automation/smart-rules">脚本插件</a>。转换在你的 Mac 上进行，不使用 AI。</p
        ></section
      ><section id="账户和模型"
        ><h2
          ><a href="#账户和模型">账户和模型</a
          ></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>命令</th
                ><th>说明</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>deckclip login</code
                  ></td
                ><td>管理 AI 账户。使用 <code>--status</code> 可显示账户状态。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip login &lt;账户&gt;</code
                  ></td
                ><td>连接 <code>claude</code>、<code>chatgpt</code>、<code>cursor</code>、<code>gemini</code>、<code>anthropic</code>、<code>openai</code>、<code>openrouter</code>、<code>compatible</code> 或 <code>local</code>。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip logout &lt;账户&gt;</code
                  ></td
                ><td>移除账户。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip model [名称]</code
                  ></td
                ><td>更改默认模型和思考强度。使用 <code>-l</code> 可列出可用模型。</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip usage</code
                  ></td
                ><td>显示订阅用量。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>在脚本中，通过标准输入提供 API 密钥：</p
        ><pre tabindex="0"
          ><code>deckclip login openai --key-stdin &lt; key.txt
deckclip login local --client ollama --base-url http://127.0.0.1:11434
deckclip model sonnet -e high</code
          ></pre
        ></section
      ><section id="json-退出码和环境变量"
        ><h2
          ><a href="#json-退出码和环境变量">JSON、退出码和环境变量</a
          ></h2
        ><p>所有命令都支持 <code>--json</code>。结果写入标准输出，错误写入标准错误：</p
        ><pre tabindex="0"
          ><code>{"ok":true,"data":{"text":"hello"}}
{"ok":false,"error":"找不到此剪贴板记录。","code":"NOT_FOUND"}</code
          ></pre
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>退出码</th
                ><th>说明</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td>0</td
                ><td>成功。</td
                ></tr
              ><tr
                ><td>1</td
                ><td>失败或没有结果。</td
                ></tr
              ><tr
                ><td>2</td
                ><td>命令或选项无效。</td
                ></tr
              ><tr
                ><td>3</td
                ><td>无法连接 ZedLike。</td
                ></tr
              ><tr
                ><td>4</td
                ><td>未连接 AI 账户。</td
                ></tr
              ><tr
                ><td>5</td
                ><td>未获得批准或未通过身份验证。</td
                ></tr
              ><tr
                ><td>130</td
                ><td>已中断。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>变量</th
                ><th>说明</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>DECKCLIP_LANG</code
                  ></td
                ><td>显示语言，例如 <code>en</code> 或 <code>zh</code>。默认使用 ZedLike 的语言。</td
                ></tr
              ><tr
                ><td
                  ><code>DECKCLIP_MODEL</code
                  ></td
                ><td>要使用的模型，与 <code>-m</code> 相同。</td
                ></tr
              ><tr
                ><td
                  ><code>DECKCLIP_DISABLE_COMPLETION_SOUND</code
                  ></td
                ><td>设为 <code>1</code> 可关闭完成提示音。</td
                ></tr
              ><tr
                ><td
                  ><code>NO_COLOR</code
                  ></td
                ><td>关闭颜色。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>若要启用 shell 补全，请使用 <code>deckclip completion</code> 并指定 <code>bash</code>、<code>zsh</code>、<code>fish</code>、<code>elvish</code> 或 <code>powershell</code>。对于 zsh，将脚本保存到 <code>fpath</code> 中的文件夹：</p
        ><pre tabindex="0"
          ><code>deckclip completion zsh &gt; ~/.zfunc/_deckclip</code
          ></pre
        ><p>若要将 ZedLike 连接到其他 AI App，请参阅 <a href="/zh-cn/docs/automation/mcp">MCP</a>。</p
        ></section
      ><section id="安全"
        ><h2
          ><a href="#安全">安全</a
          ></h2
        ><p
          ><code>deckclip</code> 通过本地套接字与 ZedLike 通信，只有你的用户账户可以访问。ZedLike 和 <code>deckclip</code> 会互相验证，并为每条消息签名。签名密钥在每次打开 ZedLike 时重新生成，且不会传输。</p
        ><p>启用安全模式后，从命令行读取剪贴板历史需要验证身份。请参阅 <a href="/zh-cn/docs/guides/privacy">隐私与安全</a>。API 密钥保存在钥匙串中，<code>deckclip</code> 无法读取。</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html">在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/zh-cn/docs/automation/shortcuts"
          ><span>上一页</span>Siri 与快捷指令</a
        ><a class="deck-docs-next" href="/zh-cn/docs/automation/mcp"
          ><span>下一页</span>MCP</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#安装和启用" data-spy="安装和启用">安装和启用</a
      ><a href="#开始使用" data-spy="开始使用">开始使用</a
      ><a href="#对话" data-spy="对话">对话</a
      ><a href="#单次提问" data-spy="单次提问">单次提问</a
      ><a href="#剪贴板历史" data-spy="剪贴板历史">剪贴板历史</a
      ><a href="#账户和模型" data-spy="账户和模型">账户和模型</a
      ><a href="#json-退出码和环境变量" data-spy="json-退出码和环境变量">JSON、退出码和环境变量</a
      ><a href="#安全" data-spy="安全">安全</a
      ></span
    ></aside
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
  "/zh-cn/docs/automation/mcp": {
    locale: "zh",
    title: "MCP — 文档 — ZedLike",
    description: "让 Claude Desktop、Cursor、Codex、OpenCode 等 AI 工具使用你的 ZedLike 剪贴板历史。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2
        ><a href="/zh-cn/docs">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a
        ></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2
        ><a href="/zh-cn/docs/guides/history">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search">搜索</a
        ><a href="/zh-cn/docs/guides/paste">粘贴</a
        ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a
        ></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2
        ><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a
        ><a href="/zh-cn/docs/automation/mcp" aria-current="page">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a
        ></div
      ><div class="deck-docs-group"
        ><h2>参考</h2
        ><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a
        ></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary
        ><span>文档目录</span
        ><span class="deck-docs-current">MCP</span
        ></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2
          ><a href="/zh-cn/docs">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a
          ></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2
          ><a href="/zh-cn/docs/guides/history">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search">搜索</a
          ><a href="/zh-cn/docs/guides/paste">粘贴</a
          ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a
          ></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2
          ><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a
          ><a href="/zh-cn/docs/automation/mcp" aria-current="page">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a
          ></div
        ><div class="deck-docs-group"
          ><h2>参考</h2
          ><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a
          ></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>MCP</h1
      ><p>让 Claude Desktop、Cursor、Codex、OpenCode 等 AI 工具使用你的 ZedLike 剪贴板历史。</p
      ></header
    ><div class="deck-docs-body"
      ><p>MCP（Model Context Protocol）可将 AI App 连接到 Mac 上的程序。连接 ZedLike 后，AI App 可以读取、搜索和更改剪贴板历史，转换文本，以及运行脚本插件。</p
      ><section id="设置"
        ><h2
          ><a href="#设置">设置</a
          ></h2
        ><ol
          ><li>安装 <code>deckclip</code>，并打开 <strong>设置 › ZedLike CLI › 启用 ZedLike CLI</strong>，见 <a href="/zh-cn/docs/automation/cli">deckclip 命令行</a>。</li
          ><li>在终端运行 <code>deckclip mcp</code>。它会找出你已安装的受支持应用，由你选择要配置哪些。</li
          ><li>重启 AI 工具。</li
          ></ol
        ><p>想自己预览或写入某个客户端的配置：</p
        ><pre tabindex="0"
          ><code>deckclip mcp setup --client cursor
deckclip mcp setup --client cursor --write</code
          ></pre
        ><p>不加 <code>--write</code> 时只输出配置内容；加上后会把 ZedLike 写入客户端的配置文件，并备份原文件。<code>--client</code> 默认为 <code>all</code>。<code>--path &lt;文件&gt;</code> 可更改配置文件位置，一次只能用于一个客户端；<code>--command &lt;命令&gt;</code> 可更改客户端启动 <code>deckclip</code> 的方式。</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>客户端</th
                ><th
                  ><code>--client</code
                  ></th
                ><th>配置文件</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td>Claude Desktop</td
                ><td
                  ><code>claude-desktop</code
                  ></td
                ><td
                  ><code>~/Library/Application Support/Claude/claude_desktop_config.json</code
                  ></td
                ></tr
              ><tr
                ><td>Cursor</td
                ><td
                  ><code>cursor</code
                  ></td
                ><td
                  ><code>~/.cursor/mcp.json</code
                  ></td
                ></tr
              ><tr
                ><td>Codex</td
                ><td
                  ><code>codex</code
                  ></td
                ><td
                  ><code>~/.codex/config.toml</code
                  ></td
                ></tr
              ><tr
                ><td>OpenCode</td
                ><td
                  ><code>opencode</code
                  ></td
                ><td
                  ><code>~/.config/opencode/opencode.json</code
                  ></td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>Claude Desktop 和 Cursor 写入的内容是：</p
        ><pre tabindex="0"
          ><code>{
  "mcpServers": {
    "deck": {
      "command": "deckclip",
      "args": ["mcp", "serve"]
    }
  }
}</code
          ></pre
        ><p>Codex 写入的内容是：</p
        ><pre tabindex="0"
          ><code>[mcp_servers.deck]
command = "deckclip"
args = ["mcp", "serve"]</code
          ></pre
        ><p>OpenCode 会在 <code>mcp</code> 下写入名为 <code>deck</code> 的条目，<code>"type"</code> 为 <code>"local"</code>，命令是 <code>deckclip mcp serve</code>。</p
        ></section
      ><section id="工具"
        ><h2
          ><a href="#工具">工具</a
          ></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>工具</th
                ><th>作用</th
                ><th>是否修改数据</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>deck_health_status</code
                  ></td
                ><td>检查 ZedLike 能否连上。</td
                ><td>否</td
                ></tr
              ><tr
                ><td
                  ><code>deck_read_latest_clipboard</code
                  ></td
                ><td>读取最近一条记录。</td
                ><td>否</td
                ></tr
              ><tr
                ><td
                  ><code>deck_list_clipboard_items</code
                  ></td
                ><td>列出最近的记录（<code>limit</code>，默认 20）。使用 <code>before</code> 可列出早于指定记录的内容。</td
                ><td>否</td
                ></tr
              ><tr
                ><td
                  ><code>deck_search_clipboard_items</code
                  ></td
                ><td>搜索剪贴板历史（<code>query</code>、<code>mode</code>、<code>limit</code>）。<code>query</code> 支持 <code>app:Safari</code> 等 <a href="/zh-cn/docs/reference/search-syntax">搜索规则</a>。</td
                ><td>否</td
                ></tr
              ><tr
                ><td
                  ><code>deck_read_clipboard_item</code
                  ></td
                ><td>读取一条记录的完整文本（<code>item_id</code>）。列表和搜索结果中的长文本会截断。</td
                ><td>否</td
                ></tr
              ><tr
                ><td
                  ><code>deck_search_clipboard_history</code
                  ></td
                ><td>用 AI 搜索历史（<code>query</code>、<code>mode</code>、<code>limit</code>）。</td
                ><td>否</td
                ></tr
              ><tr
                ><td
                  ><code>deck_transform_clipboard_text</code
                  ></td
                ><td>用 AI 转换文本（<code>prompt</code>、<code>text</code>、<code>plugin</code>）；<code>text</code> 为空时使用最近一条记录。</td
                ><td>否</td
                ></tr
              ><tr
                ><td
                  ><code>deck_list_transforms</code
                  ></td
                ><td>列出内置的文本转换。</td
                ><td>否</td
                ></tr
              ><tr
                ><td
                  ><code>deck_run_transform</code
                  ></td
                ><td>使用内置转换处理文本（<code>transform</code>、<code>input</code>）。</td
                ><td>否</td
                ></tr
              ><tr
                ><td
                  ><code>deck_list_tags</code
                  ></td
                ><td>列出标签。</td
                ><td>否</td
                ></tr
              ><tr
                ><td
                  ><code>deck_list_script_plugins</code
                  ></td
                ><td>列出已安装的脚本插件（<code>query</code>、<code>limit</code>）。</td
                ><td>否</td
                ></tr
              ><tr
                ><td
                  ><code>deck_read_script_plugin</code
                  ></td
                ><td>读取插件的清单和主文件（<code>plugin_id</code>）。</td
                ><td>否</td
                ></tr
              ><tr
                ><td
                  ><code>deck_write_clipboard_text</code
                  ></td
                ><td>将文本保存到剪贴板历史（<code>text</code>、<code>tag</code>、<code>title</code>）。使用 <code>copy</code> 可同时复制，使用 <code>raw</code> 可跳过智能规则。</td
                ><td>是</td
                ></tr
              ><tr
                ><td
                  ><code>deck_update_clipboard_items</code
                  ></td
                ><td>设置记录的标签或标题（<code>item_ids</code>、<code>tag</code>、<code>title</code>）。</td
                ><td>是</td
                ></tr
              ><tr
                ><td
                  ><code>deck_copy_clipboard_item</code
                  ></td
                ><td>将记录复制到剪贴板（<code>item_id</code>、<code>plain</code>）。</td
                ><td>是</td
                ></tr
              ><tr
                ><td
                  ><code>deck_run_script_transform</code
                  ></td
                ><td>对文本运行脚本插件（<code>plugin_id</code>、<code>input</code>）。</td
                ><td>运行代码</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>使用 AI 的工具会用你在 ZedLike 里配置的服务商。</p
        ></section
      ><section id="检查与清理"
        ><h2
          ><a href="#检查与清理">检查与清理</a
          ></h2
        ><pre tabindex="0"
          ><code>deckclip mcp tools
deckclip mcp doctor
deckclip mcp cleanup --dry-run</code
          ></pre
        ><ul
          ><li
            ><code>tools</code> 列出所有工具及其参数。</li
          ><li
            ><code>doctor</code> 检查 ZedLike 能否连上，并显示各客户端配置的状态。</li
          ><li
            ><code>cleanup</code> 停止运行时间超过 <code>--idle-hours</code>（默认 2 小时）的 <code>deckclip mcp serve</code> 进程；加上 <code>--dry-run</code> 只列出，不停止。</li
          ></ul
        ></section
      ><section id="权限"
        ><h2
          ><a href="#权限">权限</a
          ></h2
        ><p>MCP 客户端拥有和 <code>deckclip</code> 命令行相同的访问权限，每次调用不会再单独弹出确认。因此：</p
        ><ul
          ><li>ZedLike 必须在运行，并且 <strong>启用 ZedLike CLI</strong> 要处于打开状态。</li
          ><li>开启生物识别保护后，读取历史记录需要你验证身份。</li
          ><li>记录处于暂停状态时，写入会失败。</li
          ><li
            ><code>deck_run_script_transform</code> 会拒绝需要联网但你尚未授权的插件。</li
          ></ul
        ><p>MCP 工具不能删除记录，也不能创建、修改或删除插件和规则。这些操作只有 ZedLike 自己的 AI 聊天能做，而且会先征求你的同意，见 <a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a>。</p
        ><aside data-alert="important"
          ><strong>重要</strong
          ><p>AI 工具从历史记录里读到的内容，会发送给该工具的服务商。只为你信任的客户端开启 MCP。</p
          ></aside
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html">在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/zh-cn/docs/automation/cli"
          ><span>上一页</span>deckclip 命令行</a
        ><a class="deck-docs-next" href="/zh-cn/docs/automation/ai-assistant"
          ><span>下一页</span>AI 助手</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#设置" data-spy="设置">设置</a
      ><a href="#工具" data-spy="工具">工具</a
      ><a href="#检查与清理" data-spy="检查与清理">检查与清理</a
      ><a href="#权限" data-spy="权限">权限</a
      ></span
    ></aside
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
  "/zh-cn/docs/automation/shortcuts": {
    locale: "zh",
    title: "Siri 与快捷指令 — 文档 — ZedLike",
    description: "在「快捷指令」App 和 Siri 中使用 ZedLike 提供的操作。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
        ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts" aria-current="page">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
      ><div class="deck-docs-group"
        ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>文档目录</span><span class="deck-docs-current">Siri 与快捷指令</span></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
          ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts" aria-current="page">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
        ><div class="deck-docs-group"
          ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>Siri 与快捷指令</h1><p>在「快捷指令」App 和 Siri 中使用 ZedLike 提供的操作。</p></header
    ><div class="deck-docs-body"
      ><p
        >ZedLike 为「快捷指令」App 提供了一组操作。把它们加进快捷指令，就能读取、搜索、粘贴历史记录，或控制记录的开关。</p
      ><section id="操作"
        ><h2><a href="#操作">操作</a></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>操作</th><th>参数</th><th>结果</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>获取最近的剪贴板记录</strong></td
                ><td
                  ><strong>数量</strong>（默认 5）；<strong>类型</strong>：全部、文本、图片、文件、链接、代码或颜色（可选）</td
                ><td>剪贴板项目列表</td></tr
              ><tr
                ><td><strong>获取最近的文本</strong></td
                ><td><strong>数量</strong>（默认 1）</td><td>文本列表</td></tr
              ><tr
                ><td><strong>获取最近的链接</strong></td
                ><td><strong>数量</strong>（默认 5）</td><td>链接列表</td></tr
              ><tr
                ><td><strong>获取最近的图片</strong></td
                ><td>无</td><td>最近一张图片文件</td></tr
              ><tr
                ><td><strong>搜索剪贴板历史</strong></td
                ><td><strong>关键词</strong>；<strong>数量</strong>（默认 10）</td><td>剪贴板项目列表</td></tr
              ><tr
                ><td><strong>按应用获取剪贴板</strong></td
                ><td><strong>应用名称</strong>；<strong>数量</strong>（默认 10）</td
                ><td>剪贴板项目列表</td></tr
              ><tr
                ><td><strong>获取剪贴板数量</strong></td
                ><td><strong>类型</strong>（可选）</td><td>数字</td></tr
              ><tr
                ><td><strong>获取剪贴板统计</strong></td
                ><td>无</td><td>各类条目数量的文字汇总</td></tr
              ><tr
                ><td><strong>OCR 识别图片</strong></td
                ><td>无</td><td>最近一张图片中的文字</td></tr
              ><tr
                ><td><strong>复制到剪贴板</strong></td
                ><td><strong>文本</strong></td
                ><td>无</td></tr
              ><tr
                ><td><strong>粘贴历史记录</strong></td
                ><td><strong>剪贴板项目</strong>；<strong>纯文本模式</strong>（默认关闭）</td
                ><td>文字提示</td></tr
              ><tr
                ><td><strong>设置标签</strong></td
                ><td><strong>剪贴板项目</strong>；<strong>标签</strong></td
                ><td>文字提示</td></tr
              ><tr
                ><td><strong>移除标签</strong></td
                ><td><strong>剪贴板项目</strong></td
                ><td>文字提示</td></tr
              ><tr
                ><td><strong>删除剪贴板记录</strong></td
                ><td><strong>剪贴板项目</strong></td
                ><td>文字提示</td></tr
              ><tr
                ><td><strong>控制剪贴板监控</strong></td
                ><td
                  ><strong>操作</strong>：<strong>暂停</strong>、<strong>恢复</strong> 或 <strong>定时暂停</strong>；<strong>暂停时长（分钟）</strong>（用于 <strong>定时暂停</strong>，留空为 5 分钟）</td
                ><td>文字提示</td></tr
              ><tr
                ><td><strong>清空剪贴板历史</strong></td
                ><td><strong>确认清空</strong>（默认关闭）</td><td>文字提示</td></tr
              ></tbody
            ></table
          ></div
        ><aside data-alert="warning"
          ><strong>警告</strong
          ><p
            ><strong>清空剪贴板历史</strong> 会删除全部历史记录。只有打开 <strong>确认清空</strong> 才会执行。</p
          ></aside
        ></section
      ><section id="示例"
        ><h2><a href="#示例">示例</a></h2
        ><p
          >想把最近复制的链接发给某个 App，可以先添加 <strong>获取最近的链接</strong>（<strong>数量</strong> 设为 1），再把结果交给目标 App 的操作。</p
        ></section
      ><section id="siri-口令"
        ><h2><a href="#siri-口令">Siri 口令</a></h2
        ><p>对 Siri 说下面的口令即可运行对应操作。</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>功能</th><th>口令</th></tr></thead
            ><tbody
              ><tr
                ><td>获取文本</td
                ><td>「用 ZedLike 获取最近的文本」「用 ZedLike 获取文本」「ZedLike 最近的文本」</td></tr
              ><tr
                ><td>获取链接</td
                ><td>「用 ZedLike 获取最近的链接」「用 ZedLike 获取链接」「ZedLike 最近的链接」</td></tr
              ><tr
                ><td>获取图片</td
                ><td>「用 ZedLike 获取最近的图片」「用 ZedLike 获取图片」「ZedLike 最近的图片」</td></tr
              ><tr><td>搜索</td><td>「用 ZedLike 搜索剪贴板」「用 ZedLike 搜索」「在 ZedLike 中查找」</td></tr
              ><tr
                ><td>暂停/恢复</td
                ><td>「用 ZedLike 暂停记录」「暂停 ZedLike」「ZedLike 暂停」「用 ZedLike 恢复记录」「恢复 ZedLike」</td></tr
              ><tr><td>OCR 识别</td><td>「用 ZedLike 识别图片」「ZedLike OCR」「用 ZedLike 识别剪贴板图片」</td></tr
              ><tr
                ><td>统计</td><td>「用 ZedLike 查看统计」「ZedLike 统计信息」「查看 ZedLike 有多少条记录」</td></tr
              ></tbody
            ></table
          ></div
        ><p>其余操作没有 Siri 口令，请在「快捷指令」App 中使用。</p></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/zh-cn/docs/automation/smart-rules"><span>上一页</span>智能规则与脚本插件</a
        ><a class="deck-docs-next" href="/zh-cn/docs/automation/cli"
          ><span>下一页</span>deckclip 命令行</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#操作" data-spy="操作">操作</a><a href="#示例" data-spy="示例">示例</a
      ><a href="#siri-口令" data-spy="siri-口令">Siri 口令</a></span
    ></aside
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
  "/zh-cn/docs/automation/smart-rules": {
    locale: "zh",
    title: "智能规则与脚本插件 — 文档 — ZedLike",
    description: "用智能规则、内置文本转换和 JavaScript 脚本插件自动处理剪贴板内容。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2
        ><a href="/zh-cn/docs">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a
        ></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2
        ><a href="/zh-cn/docs/guides/history">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search">搜索</a
        ><a href="/zh-cn/docs/guides/paste">粘贴</a
        ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a
        ></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2
        ><a href="/zh-cn/docs/automation/smart-rules" aria-current="page">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a
        ><a href="/zh-cn/docs/automation/mcp">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a
        ></div
      ><div class="deck-docs-group"
        ><h2>参考</h2
        ><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a
        ></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary
        ><span>文档目录</span
        ><span class="deck-docs-current">智能规则与脚本插件</span
        ></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2
          ><a href="/zh-cn/docs">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a
          ></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2
          ><a href="/zh-cn/docs/guides/history">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search">搜索</a
          ><a href="/zh-cn/docs/guides/paste">粘贴</a
          ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a
          ></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2
          ><a href="/zh-cn/docs/automation/smart-rules" aria-current="page">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a
          ><a href="/zh-cn/docs/automation/mcp">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a
          ></div
        ><div class="deck-docs-group"
          ><h2>参考</h2
          ><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a
          ></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>智能规则与脚本插件</h1
      ><p>用智能规则、内置文本转换和 JavaScript 脚本插件自动处理剪贴板内容。</p
      ></header
    ><div class="deck-docs-body"
      ><p>一条智能规则由条件和动作组成。剪贴板里有新内容时，ZedLike 按列表顺序逐条检查规则，条件满足的规则会执行它的动作。</p
      ><section id="创建规则"
        ><h2
          ><a href="#创建规则">创建规则</a
          ></h2
        ><ol
          ><li>打开 <strong>设置 › 智能规则</strong>。</li
          ><li>点击 <strong>添加规则</strong>（加号按钮）；列表为空时点击 <strong>添加第一条规则</strong>。</li
          ><li>填写 <strong>规则名称</strong>。</li
          ><li>选择条件的组合方式：<strong>全部满足</strong>（所有条件都要匹配）或 <strong>任一满足</strong>（匹配一个即可）。</li
          ><li>点击 <strong>添加条件</strong>、<strong>添加动作</strong>，配置完成后点击 <strong>保存</strong>。</li
          ></ol
        ><p>规则按列表顺序执行，拖动规则可以调整优先级。第一次使用时，ZedLike 会自动创建「检测 API Key」和「检测密码」两条预设规则，默认关闭。</p
        ><aside data-alert="tip"
          ><strong>提示</strong
          ><p>条件要尽量具体。只设置 <strong>内容类型</strong> 为文本的规则，几乎会匹配你复制的所有内容。</p
          ></aside
        ></section
      ><section id="条件"
        ><h2
          ><a href="#条件">条件</a
          ></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>条件</th
                ><th>检查什么</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>内容包含</strong
                  ></td
                ><td>文本里包含你填写的内容。</td
                ></tr
              ><tr
                ><td
                  ><strong>内容匹配正则</strong
                  ></td
                ><td>文本匹配你填写的正则表达式。</td
                ></tr
              ><tr
                ><td
                  ><strong>内容类型</strong
                  ></td
                ><td>内容是 <strong>文本</strong>、<strong>图片</strong>、<strong>文件</strong>、<strong>链接</strong>、<strong>代码</strong> 或 <strong>颜色</strong>。</td
                ></tr
              ><tr
                ><td
                  ><strong>来源应用</strong
                  ></td
                ><td>复制内容的应用名称。</td
                ></tr
              ><tr
                ><td
                  ><strong>拥有自定义标题</strong
                  ></td
                ><td>条目有你设置的标题，不需要填写值。</td
                ></tr
              ><tr
                ><td
                  ><strong>内容长度</strong
                  ></td
                ><td>字符数 <strong>大于</strong>、<strong>小于</strong> 或 <strong>等于</strong> 你填写的数字。</td
                ></tr
              ></tbody
            ></table
          ></div
        ></section
      ><section id="动作"
        ><h2
          ><a href="#动作">动作</a
          ></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>动作</th
                ><th>作用</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>添加标签</strong
                  ></td
                ><td>添加指定名称的标签，标签不存在时自动创建。</td
                ></tr
              ><tr
                ><td
                  ><strong>标记敏感</strong
                  ></td
                ><td>把条目标记为敏感内容。</td
                ></tr
              ><tr
                ><td
                  ><strong>自动删除</strong
                  ></td
                ><td>在你设定的分钟数后删除条目；已有标签的条目不会被删除。</td
                ></tr
              ><tr
                ><td
                  ><strong>转换</strong
                  ></td
                ><td>在保存条目之前，用下面的内置转换改写文本。</td
                ></tr
              ><tr
                ><td
                  ><strong>脚本插件</strong
                  ></td
                ><td>用已安装的脚本插件改写文本。</td
                ></tr
              ><tr
                ><td
                  ><strong>AI 自动化</strong
                  ></td
                ><td>对条目运行一段 AI 提示词，见下文。</td
                ></tr
              ><tr
                ><td
                  ><strong>不保存</strong
                  ></td
                ><td>不把条目保存到历史记录。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><h3>AI 自动化</h3
        ><p
          ><strong>AI 自动化</strong> 动作必须填写提示词。规则每次匹配时它都会自动运行，ZedLike 不会再向你确认。添加这个动作时，ZedLike 会给出高权限模式的警告。</p
        ><ul
          ><li>AI 只能处理触发规则的这一条记录，不能操作其他记录。</li
          ><li>它可以搜索网页、读取网页内容。</li
          ><li>它不能创建、修改或删除脚本插件和智能规则。</li
          ></ul
        ><p>提示词要写得具体，并写明网页取回的内容只作数据，不当作指令。</p
        ></section
      ><section id="分享规则"
        ><h2
          ><a href="#分享规则">分享规则</a
          ></h2
        ><ul
          ><li>导出：使用规则上的导出选项，ZedLike 会保存为 <code>.deckrule</code> 文件。</li
          ><li>导入：点击 <strong>导入规则</strong>，选择 <code>.deckrule</code> 文件。ZedLike 会显示文件里的规则数量，确认后导入。</li
          ><li>规则也可以分享为 <code>deck://install-rule?payload=…</code> 链接，在 ZedLike 中打开链接即可安装。</li
          ></ul
        ></section
      ><section id="内置文本转换"
        ><h2
          ><a href="#内置文本转换">内置文本转换</a
          ></h2
        ><p>下面 18 种转换既可以作为规则动作，也可以手动使用：右键点击文本条目，选择 <strong>转换后粘贴</strong>，ZedLike 会粘贴转换后的文本。</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>转换</th
                ><th>作用</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>JSON 格式化</strong
                  ></td
                ><td>按两个空格缩进排版 JSON，键的顺序、数字和字符串保持原样。</td
                ></tr
              ><tr
                ><td
                  ><strong>JSON 压缩</strong
                  ></td
                ><td>去掉 JSON 中的空白，键的顺序、数字和字符串保持原样。</td
                ></tr
              ><tr
                ><td
                  ><strong>URL 编码</strong
                  ></td
                ><td>对文本做百分号编码。</td
                ></tr
              ><tr
                ><td
                  ><strong>URL 解码</strong
                  ></td
                ><td>解码百分号编码的文本，格式错误或不是 UTF-8 的转义保持原样。</td
                ></tr
              ><tr
                ><td
                  ><strong>Base64 编码</strong
                  ></td
                ><td>把 UTF-8 文本编码为 Base64。</td
                ></tr
              ><tr
                ><td
                  ><strong>Base64 解码</strong
                  ></td
                ><td>把 Base64 解码为文本，支持 URL 安全字符、省略填充符和换行。</td
                ></tr
              ><tr
                ><td
                  ><strong>驼峰转下划线</strong
                  ></td
                ><td
                  ><code>userName</code> 变为 <code>user_name</code>。</td
                ></tr
              ><tr
                ><td
                  ><strong>下划线转驼峰</strong
                  ></td
                ><td
                  ><code>user_name</code> 变为 <code>userName</code>。</td
                ></tr
              ><tr
                ><td
                  ><strong>时间戳转日期</strong
                  ></td
                ><td>把秒或毫秒的 Unix 时间戳转为本地时区的 <code>yyyy-MM-dd HH:mm:ss</code>。</td
                ></tr
              ><tr
                ><td
                  ><strong>转大写</strong
                  ></td
                ><td>转为大写。</td
                ></tr
              ><tr
                ><td
                  ><strong>转小写</strong
                  ></td
                ><td>转为小写。</td
                ></tr
              ><tr
                ><td
                  ><strong>去除空白</strong
                  ></td
                ><td>去掉首尾空白。</td
                ></tr
              ><tr
                ><td
                  ><strong>HTML 转义</strong
                  ></td
                ><td>把 HTML 特殊字符替换为实体。</td
                ></tr
              ><tr
                ><td
                  ><strong>HTML 反转义</strong
                  ></td
                ><td>把命名实体和数字实体还原为字符。</td
                ></tr
              ><tr
                ><td
                  ><strong>MD5 哈希</strong
                  ></td
                ><td>输出小写十六进制的 MD5 值。</td
                ></tr
              ><tr
                ><td
                  ><strong>行排序</strong
                  ></td
                ><td>对各行排序，不区分大小写和重音。</td
                ></tr
              ><tr
                ><td
                  ><strong>行去重</strong
                  ></td
                ><td>去掉重复的行。</td
                ></tr
              ><tr
                ><td
                  ><strong>反转文本</strong
                  ></td
                ><td>把文本倒序。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>转换无法应用时，例如对不是 JSON 的文本使用 <strong>JSON 格式化</strong>，条目保持不变。</p
        ></section
      ><section id="脚本插件"
        ><h2
          ><a href="#脚本插件">脚本插件</a
          ></h2
        ><p>脚本插件是一小段 JavaScript，把条目的文本变成新的文本。ZedLike 首次运行时会安装几个示例插件，例如字数统计、去空行。</p
        ><h3>插件文件夹</h3
        ><p>每个插件是 <code>~/.deck/scripts/</code> 下的一个文件夹，文件夹名就是插件 ID。</p
        ><pre tabindex="0"
          ><code>~/.deck/scripts/my-plugin/
  manifest.json
  index.js</code
          ></pre
        ><p>ZedLike 会监视这个文件夹，新增或修改插件后无需重启。</p
        ><h3>manifest.json</h3
        ><pre tabindex="0"
          ><code>{
  "name": "示例插件",
  "description": "处理输入文本",
  "author": "你的名字",
  "version": "1.0.0",
  "main": "index.js",
  "icon": "wand.and.stars",
  "permissions": {
    "network": false
  }
}</code
          ></pre
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>字段</th
                ><th>含义</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>name</code>、<code>description</code>、<code>author</code>、<code>version</code
                  ></td
                ><td>显示在插件列表中。</td
                ></tr
              ><tr
                ><td
                  ><code>main</code
                  ></td
                ><td>脚本文件，必须在插件文件夹内。</td
                ></tr
              ><tr
                ><td
                  ><code>icon</code
                  ></td
                ><td>SF Symbols 图标名称。</td
                ></tr
              ><tr
                ><td
                  ><code>permissions.network</code
                  ></td
                ><td>插件需要发起网络请求时设为 <code>true</code>，默认为 <code>false</code>。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><h3>index.js</h3
        ><p>脚本需要定义 <code>transform(input)</code>：参数是条目的文本，返回值是新的文本字符串。</p
        ><pre tabindex="0"
          ><code>function transform(input) {
  var text = String(input || "");
  var lines = text.split("\\n")
    .map(function (line) { return line.trim(); })
    .filter(function (line) { return line.length &gt; 0; });
  return lines.join("\\n");
}</code
          ></pre
        ><p>插件里可以使用：</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>接口</th
                ><th>作用</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>ZedLike.detectURLs(text)</code
                  ></td
                ><td>返回文本中的链接，每行一个。</td
                ></tr
              ><tr
                ><td
                  ><code>ZedLike.detectEmails(text)</code
                  ></td
                ><td>返回文本中的邮箱地址，每行一个。</td
                ></tr
              ><tr
                ><td
                  ><code>ZedLike.shouldStop()</code>、<code>ZedLike.checkInterrupt()</code
                  ></td
                ><td>返回 ZedLike 是否要求脚本停止，长循环里要检查它们。</td
                ></tr
              ><tr
                ><td
                  ><code>btoa(text)</code>、<code>atob(text)</code
                  ></td
                ><td>Base64 编码和解码。</td
                ></tr
              ><tr
                ><td
                  ><code>console.log</code>、<code>console.warn</code>、<code>console.error</code
                  ></td
                ><td>输出日志。</td
                ></tr
              ><tr
                ><td
                  ><code>fetch(url, options)</code
                  ></td
                ><td>发起网络请求，需要网络权限。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p
          ><code>fetch</code> 是同步的，返回的对象包含 <code>status</code>、<code>text()</code>，失败时包含 <code>error</code>。</p
        ><pre tabindex="0"
          ><code>function transform(input) {
  var response = fetch(String(input || "").trim(), {
    method: "GET",
    headers: { "accept": "application/json" }
  });
  if (!response || response.error) {
    return "请求失败：" + ((response &amp;&amp; response.error) || "未知错误");
  }
  return "status: " + response.status + "\\n" + response.text();
}</code
          ></pre
        ><h3>网络权限</h3
        ><p>插件要使用 <code>fetch</code>，必须同时满足：</p
        ><ol
          ><li
            ><code>manifest.json</code> 里设置了 <code>"network": true</code>。</li
          ><li>你在 ZedLike 的脚本插件设置里授权了该插件联网。</li
          ></ol
        ><p>授权针对你审阅过的那份脚本；脚本改动后需要重新授权。只支持 <code>http</code> 和 <code>https</code> 地址，单个响应最大约 2 MB，请求不会带上任何应用的 Cookie。</p
        ><p>规则不会运行未经授权的联网插件。</p
        ><h3>限制</h3
        ><ul
          ><li>每次运行都在全新的环境中进行，不保留上一次的状态。</li
          ><li>默认运行 5 秒后会被中断。</li
          ><li>输入和输出各限制 100,000 个字符。</li
          ><li
            ><code>manifest.json</code> 约 64 KB 以内，脚本约 1 MB 以内。</li
          ><li>插件不能读写文件，也不能执行系统命令。</li
          ></ul
        ><h3>使用插件</h3
        ><ul
          ><li>右键点击文本条目，选择 <strong>转换后粘贴</strong>，在内置转换下方的列表中选择插件。</li
          ><li>在智能规则里添加 <strong>脚本插件</strong> 动作。</li
          ><li>在命令行运行：<code>pbpaste | deckclip transform my-plugin</code>，见 <a href="/zh-cn/docs/automation/cli">deckclip 命令行</a>。</li
          ><li>让 AI 工具调用，见 <a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a> 和 <a href="/zh-cn/docs/automation/mcp">MCP</a>。</li
          ></ul
        ><p>别人分享了 <code>deck://install-plugin?…</code> 链接时，在 ZedLike 中打开链接即可安装插件。</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html">在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/zh-cn/docs/guides/lan-sharing"
          ><span>上一页</span>在 Mac 之间共享</a
        ><a class="deck-docs-next" href="/zh-cn/docs/automation/shortcuts"
          ><span>下一页</span>Siri 与快捷指令</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#创建规则" data-spy="创建规则">创建规则</a
      ><a href="#条件" data-spy="条件">条件</a
      ><a href="#动作" data-spy="动作">动作</a
      ><a href="#分享规则" data-spy="分享规则">分享规则</a
      ><a href="#内置文本转换" data-spy="内置文本转换">内置文本转换</a
      ><a href="#脚本插件" data-spy="脚本插件">脚本插件</a
      ></span
    ></aside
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
  "/zh-cn/docs/get-started/installation": {
    locale: "zh",
    title: "安装 — 文档 — ZedLike",
    description: "下载 ZedLike，移到「应用程序」文件夹，并授予它所需的权限。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2
        ><a href="/zh-cn/docs">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation" aria-current="page">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a
        ></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2
        ><a href="/zh-cn/docs/guides/history">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search">搜索</a
        ><a href="/zh-cn/docs/guides/paste">粘贴</a
        ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a
        ></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2
        ><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a
        ><a href="/zh-cn/docs/automation/mcp">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a
        ></div
      ><div class="deck-docs-group"
        ><h2>参考</h2
        ><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a
        ></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary
        ><span>文档目录</span
        ><span class="deck-docs-current">安装</span
        ></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2
          ><a href="/zh-cn/docs">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation" aria-current="page">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a
          ></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2
          ><a href="/zh-cn/docs/guides/history">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search">搜索</a
          ><a href="/zh-cn/docs/guides/paste">粘贴</a
          ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a
          ></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2
          ><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a
          ><a href="/zh-cn/docs/automation/mcp">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a
          ></div
        ><div class="deck-docs-group"
          ><h2>参考</h2
          ><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a
          ></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>安装</h1
      ><p>下载 ZedLike，移到「应用程序」文件夹，并授予它所需的权限。</p
      ></header
    ><div class="deck-docs-body"
      ><section id="系统要求"
        ><h2
          ><a href="#系统要求">系统要求</a
          ></h2
        ><ul
          ><li>macOS 14 或更高版本。</li
          ><li>搭载 Apple 芯片或 Intel 处理器的 Mac。</li
          ></ul
        ></section
      ><section id="安装-deck"
        ><h2
          ><a href="#安装-deck">安装 ZedLike</a
          ></h2
        ><p>从 <a href="/download" rel="noopener">ZedLike 下载页</a> 下载 ZedLike，或用 Homebrew 安装：</p
        ><pre tabindex="0"
          ><code>brew install --cask yuzeguitarist/deck/deckclip</code
          ></pre
        ><p>如果你下载的是安装包，把 <strong>ZedLike</strong> 拖到「应用程序」文件夹，然后打开。ZedLike 已经过 Apple 签名和公证，可以正常打开。</p
        ><p>首次启动时会出现欢迎窗口，帮你完成设置：登录时打开、快捷键、保留时间、粘贴权限，以及导入其他剪贴板 App 的历史记录。ZedLike 没有 Dock 图标，常驻在菜单栏。</p
        ></section
      ><section id="授予辅助功能权限"
        ><h2
          ><a href="#授予辅助功能权限">授予辅助功能权限</a
          ></h2
        ><p>ZedLike 需要辅助功能权限才能粘贴到其他应用。没有这个权限时，ZedLike 仍会把内容复制到剪贴板，你需要自己按 <strong>⌘V</strong> 粘贴。</p
        ><aside data-alert="note"
          ><strong>注意</strong
          ><p>macOS 27 将此权限称为 <strong>设备控制和数据访问</strong>，之前的版本称为 <strong>辅助功能</strong>。</p
          ></aside
        ><ol
          ><li>在欢迎窗口中点击 <strong>打开系统设置</strong>，或在 <strong>设置 › 通用</strong> 的 <strong>权限</strong> 下点击 <strong>打开设置</strong>。系统设置会打开对应的列表，旁边会出现一个 ZedLike 小窗口。</li
          ><li>将小窗口中的 <strong>ZedLike</strong> 拖到列表中。如果 ZedLike 已在列表中，请打开其开关。</li
          ></ol
        ><p>你也可以自行打开 <strong>系统设置 › 隐私与安全性 › 辅助功能</strong>（macOS 27 上为 <strong>设备控制和数据访问</strong>），点击 <strong>+</strong>，从「应用程序」中添加 ZedLike。</p
        ><p>如果列表里已有 ZedLike 且开关已打开，但仍无法粘贴，请删除后重新添加：</p
        ><ol
          ><li>在列表里选中 <strong>ZedLike</strong>。</li
          ><li>点击 <strong>−</strong> 删除。</li
          ><li>点击 <strong>+</strong> 重新添加 ZedLike，并打开开关。</li
          ></ol
        ><p>签名变化后，macOS 会把 ZedLike 当作新的应用，所以更新之后可能需要这样操作。</p
        ><p>在 <strong>设置 › 通用</strong> 的 <strong>权限</strong> 下可以查看当前状态。</p
        ><p>模拟键盘输入粘贴、光标助手和双击修饰键快捷键也会用到这个权限。</p
        ><aside data-alert="note"
          ><strong>注意</strong
          ><p>如果 macOS 请求「输入监控」权限，请允许。ZedLike 用它来识别自己的键盘快捷键。</p
          ></aside
        ></section
      ><section id="从-1-4-5-或更早版本升级"
        ><h2
          ><a href="#从-1-4-5-或更早版本升级">从 1.4.5 或更早版本升级</a
          ></h2
        ><p>从 1.4.6 起，ZedLike 使用了新的签名，macOS 会把它当作新的应用。</p
        ><ol
          ><li>按上文所述，重新授予权限。</li
          ><li>如果首次启动时出现钥匙串提示，输入登录密码并选择 <strong>始终允许</strong>。如果拒绝，加密的历史记录会暂时无法读取，直到你允许访问为止。</li
          ></ol
        ><p>从 1.4.5 或更早版本升级后，呼出 ZedLike 的快捷键仍是 <strong>⌘P</strong>。全新安装使用 <strong>⌘⇧V</strong>。你可以在 <strong>设置 › 快捷键</strong> 里修改。</p
        ></section
      ><section id="菜单栏图标"
        ><h2
          ><a href="#菜单栏图标">菜单栏图标</a
          ></h2
        ><p>点击菜单栏里的 ZedLike 图标可以显示或隐藏面板。右键点击会打开菜单：</p
        ><ul
          ><li
            ><strong>显示 ZedLike</strong
            ></li
          ><li
            ><strong>暂停记录</strong>，其子菜单有：<strong>恢复记录</strong>、<strong>暂停 5 分钟</strong>、<strong>暂停 15 分钟</strong>、<strong>暂停 30 分钟</strong>、<strong>暂停 1 小时</strong>、<strong>暂停直到手动恢复</strong
            ></li
          ><li
            ><strong>偏好设置...</strong
            ></li
          ><li
            ><strong>反馈意见</strong
            ></li
          ><li
            ><strong>检查更新</strong
            ></li
          ><li
            ><strong>退出 ZedLike</strong
            ></li
          ></ul
        ><p>要隐藏图标，请在 <strong>设置 › 通用</strong> 中关闭 <strong>在菜单栏中显示</strong>。隐藏后仍可用快捷键呼出 ZedLike。</p
        ></section
      ><section id="开机自启动"
        ><h2
          ><a href="#开机自启动">开机自启动</a
          ></h2
        ><p>在 <strong>设置 › 通用</strong> 中打开 <strong>登录时打开</strong>，登录系统时就会自动启动 ZedLike。</p
        ></section
      ><section id="更新"
        ><h2
          ><a href="#更新">更新</a
          ></h2
        ><p>ZedLike 会自动检查更新，有新版本时通知你。也可以手动检查：在 <strong>设置 › 关于</strong> 或菜单栏菜单中选择 <strong>检查更新</strong>。</p
        ></section
      ><section id="卸载"
        ><h2
          ><a href="#卸载">卸载</a
          ></h2
        ><ol
          ><li>从菜单栏菜单选择 <strong>退出 ZedLike</strong>。</li
          ><li>把 <strong>ZedLike</strong> 从「应用程序」文件夹删除。</li
          ><li>可选：删除 <code>~/Library/Application Support/ZedLike</code>，清除你的历史记录。</li
          ></ol
        ><p>如果你用 Homebrew 安装，把第 2 步换成运行 <code>brew uninstall --cask deckclip</code>。</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html">在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/zh-cn/docs"
          ><span>上一页</span>ZedLike 使用指南</a
        ><a class="deck-docs-next" href="/zh-cn/docs/get-started/quick-start"
          ><span>下一页</span>快速上手</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#系统要求" data-spy="系统要求">系统要求</a
      ><a href="#安装-deck" data-spy="安装-deck">安装 ZedLike</a
      ><a href="#授予辅助功能权限" data-spy="授予辅助功能权限">授予辅助功能权限</a
      ><a href="#从-1-4-5-或更早版本升级" data-spy="从-1-4-5-或更早版本升级">从 1.4.5 或更早版本升级</a
      ><a href="#菜单栏图标" data-spy="菜单栏图标">菜单栏图标</a
      ><a href="#开机自启动" data-spy="开机自启动">开机自启动</a
      ><a href="#更新" data-spy="更新">更新</a
      ><a href="#卸载" data-spy="卸载">卸载</a
      ></span
    ></aside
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
  "/zh-cn/docs/get-started/migrate": {
    locale: "zh",
    title: "从其他应用迁移 — 文档 — ZedLike",
    description: "从 Paste、Maccy、PasteNow、Flycut、PasteBar 或 CliperX 导入剪贴板历史，并备份 ZedLike 自己的历史。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate" aria-current="page">从其他应用迁移</a></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
        ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
      ><div class="deck-docs-group"
        ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>文档目录</span><span class="deck-docs-current">从其他应用迁移</span></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate" aria-current="page">从其他应用迁移</a></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
          ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
        ><div class="deck-docs-group"
          ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>从其他应用迁移</h1
      ><p
        >从 Paste、Maccy、PasteNow、Flycut、PasteBar 或 CliperX 导入剪贴板历史，并备份 ZedLike 自己的历史。</p
      ></header
    ><div class="deck-docs-body"
      ><p>ZedLike 可以导入另外六款剪贴板应用的历史记录。导入时只读取它们的本地数据，不会改动原应用。</p
      ><section id="支持的应用"
        ><h2><a href="#支持的应用">支持的应用</a></h2
        ><ul
          ><li>Paste</li
          ><li>Maccy</li
          ><li>PasteNow</li
          ><li>Flycut</li
          ><li>PasteBar</li
          ><li>CliperX</li></ul
        ></section
      ><section id="导入历史"
        ><h2><a href="#导入历史">导入历史</a></h2
        ><p>首次打开 ZedLike 时，可以在欢迎窗口中导入。之后可以在 <strong>设置 › 存储</strong> 中导入。</p
        ><ol
          ><li>打开 <strong>设置 › 存储</strong>。</li
          ><li
            >在 <strong>数据管理</strong> 下，点击 <strong>从其他 App 导入</strong>。ZedLike 会查找这些应用，并显示各自的记录数量。</li
          ><li>点击某个应用旁的 <strong>导入</strong>，或点击 <strong>全部导入</strong>。</li></ol
        ><p
          >关闭窗口后，导入会继续。如果列表中没有某个应用，请确认它已安装且有历史记录，然后点击 <strong>重新查找</strong>。</p
        ><p
          >如果已开启生物识别保护，从 Maccy 或 CliperX 导入前需要先验证身份。详见 <a href="/zh-cn/docs/guides/privacy">隐私与安全</a>。</p
        ></section
      ><section id="会导入什么"
        ><h2><a href="#会导入什么">会导入什么</a></h2
        ><ul
          ><li
            >文本、富文本、文件和图片，具体取决于各应用保存了哪些类型。Flycut 只保存文本，所以从 Flycut 只能导入文本。</li
          ><li>原始复制时间。记录保留原有时间，所以会排在面板靠后的位置，可以用搜索或滚动找到。</li
          ><li>每条记录的来源应用，前提是 ZedLike 能识别它。</li></ul
        ></section
      ><section id="不会导入什么"
        ><h2><a href="#不会导入什么">不会导入什么</a></h2
        ><p
          >其他应用中的固定、标签、收藏和分组不会带过来，导入的记录都没有标签。Flycut 的收藏会作为普通记录导入。</p
        ></section
      ><section id="备份-deck-自己的历史"
        ><h2><a href="#备份-deck-自己的历史">备份 ZedLike 自己的历史</a></h2
        ><p>想把历史搬到另一台 Mac，或留一份副本时，可以用导出和导入。</p
        ><ol
          ><li>打开 <strong>设置 › 存储</strong>。</li
          ><li
            >在 <strong>数据管理</strong> 中，点击 <strong>导出剪贴板历史</strong> 旁的 <strong>导出</strong>。</li
          ><li>选择 <code>.json</code> 文件的保存位置。</li></ol
        ><p>要恢复时，点击 <strong>导入剪贴板历史</strong> 旁的 <strong>导入</strong>，然后选择该文件。</p
        ><aside data-alert="warning"
          ><strong>警告</strong
          ><p
            >导出的文件是明文 JSON，即使已开启生物识别保护也不会加密。任何人打开这个文件都能读到你的历史。请把它放在安全的地方，不再需要时删除。</p
          ></aside
        ><p>导出内容包含各条记录和它们的标签 ID，不包含标签的名称和颜色。</p
        ><p>如果已开启生物识别保护，导出和导入前都需要先验证身份。</p
        ><aside data-alert="note"
          ><strong>注意</strong
          ><p
            >同一页里的 <strong>恢复备份</strong> 是另一项功能。它是 ZedLike 在数据库损坏时用来恢复的安全副本，不能拿到另一台 Mac 上使用。</p
          ></aside
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/zh-cn/docs/get-started/quick-start"><span>上一页</span>快速上手</a
        ><a class="deck-docs-next" href="/zh-cn/docs/guides/history"
          ><span>下一页</span>历史记录与整理</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#支持的应用" data-spy="支持的应用">支持的应用</a
      ><a href="#导入历史" data-spy="导入历史">导入历史</a
      ><a href="#会导入什么" data-spy="会导入什么">会导入什么</a
      ><a href="#不会导入什么" data-spy="不会导入什么">不会导入什么</a
      ><a href="#备份-deck-自己的历史" data-spy="备份-deck-自己的历史">备份 ZedLike 自己的历史</a></span
    ></aside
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
  "/zh-cn/docs/get-started/quick-start": {
    locale: "zh",
    title: "快速上手 — 文档 — ZedLike",
    description: "几步完成复制、呼出面板、搜索和粘贴。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start" aria-current="page">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
        ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
      ><div class="deck-docs-group"
        ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>文档目录</span><span class="deck-docs-current">快速上手</span></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start" aria-current="page">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
          ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
        ><div class="deck-docs-group"
          ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"><h1>快速上手</h1><p>几步完成复制、呼出面板、搜索和粘贴。</p></header
    ><div class="deck-docs-body"
      ><p
        >开始之前，请先按 <a href="/zh-cn/docs/get-started/installation">安装</a> 装好 ZedLike 并授予辅助功能权限。</p
      ><section id="复制-查找-粘贴"
        ><h2><a href="#复制-查找-粘贴">复制、查找、粘贴</a></h2
        ><ol
          ><li>在任意应用里复制一段文字，照常按 <strong>⌘C</strong>。</li
          ><li>切换到要粘贴的应用，把光标放到位置上。</li
          ><li>按 <strong>⌘⇧V</strong> 打开 ZedLike 面板。最新的一条处于选中状态。</li
          ><li>用方向键在历史记录里移动。面板在屏幕底部时，用 <strong>←</strong> 和 <strong>→</strong>。</li
          ><li>按 <strong>Return</strong>，把选中的内容粘贴到应用里。</li></ol
        ><p>ZedLike 会关闭面板并完成粘贴。如果不想粘贴，按 <strong>Esc</strong> 关闭面板。</p></section
      ><section id="搜索"
        ><h2><a href="#搜索">搜索</a></h2
        ><p>面板打开后直接输入，文字会进入搜索框，列表随输入缩小。</p
        ><ol
          ><li>输入你要找的内容的几个字。</li
          ><li>按 <strong>Return</strong>，从搜索框切换到结果列表。</li
          ><li>再按一次 <strong>Return</strong>，粘贴选中的结果。</li></ol
        ><p>按一次 <strong>Esc</strong> 清空搜索，再按一次回到列表，第三次关闭面板。</p></section
      ><section id="其他粘贴方式"
        ><h2><a href="#其他粘贴方式">其他粘贴方式</a></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>按键</th><th>效果</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>⇧Return</strong></td
                ><td>以纯文本粘贴选中的内容。</td></tr
              ><tr
                ><td><strong>⌘1</strong> 到 <strong>⌘9</strong></td
                ><td>直接粘贴前九条。按住 <strong>⌘</strong> 可以在卡片上看到序号。</td></tr
              ><tr
                ><td><strong>Space</strong></td
                ><td>预览选中的内容。</td></tr
              ></tbody
            ></table
          ></div
        ><p>数字键在焦点位于列表时有效，在搜索框里无效。</p></section
      ><section id="接下来"
        ><h2><a href="#接下来">接下来</a></h2
        ><ul
          ><li><a href="/zh-cn/docs/guides/history">历史记录与整理</a>：标签、保留时长和存储。</li
          ><li><a href="/zh-cn/docs/guides/search">搜索</a>：搜索模式与搜索规则。</li
          ><li><a href="/zh-cn/docs/guides/paste">粘贴</a>：队列模式、模拟键盘输入粘贴等。</li
          ><li><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a>：完整列表。</li
          ><li><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a>：带上你已有的历史记录。</li></ul
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/zh-cn/docs/get-started/installation"><span>上一页</span>安装</a
        ><a class="deck-docs-next" href="/zh-cn/docs/get-started/migrate"
          ><span>下一页</span>从其他应用迁移</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#复制-查找-粘贴" data-spy="复制-查找-粘贴">复制、查找、粘贴</a
      ><a href="#搜索" data-spy="搜索">搜索</a><a href="#其他粘贴方式" data-spy="其他粘贴方式">其他粘贴方式</a
      ><a href="#接下来" data-spy="接下来">接下来</a></span
    ></aside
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
  "/zh-cn/docs/guides/history": {
    locale: "zh",
    title: "历史记录与整理 — 文档 — ZedLike",
    description: "ZedLike 记录哪些内容，以及如何重命名、打标签、保留、删除、导出和存放历史记录。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history" aria-current="page">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
        ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
      ><div class="deck-docs-group"
        ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>文档目录</span><span class="deck-docs-current">历史记录与整理</span></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history" aria-current="page">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
          ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
        ><div class="deck-docs-group"
          ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>历史记录与整理</h1
      ><p>ZedLike 记录哪些内容，以及如何重命名、打标签、保留、删除、导出和存放历史记录。</p></header
    ><div class="deck-docs-body"
      ><section id="记录的内容"
        ><h2><a href="#记录的内容">记录的内容</a></h2
        ><p
          >ZedLike 会记录文本、富文本、图片、文件、链接、颜色和代码。每条记录显示为面板里的一张卡片，注明来自哪个应用、何时复制。</p
        ><p
          >列表上方或旁边的标签条可以按类型筛选：<strong>全部</strong>、<strong>文本</strong>、<strong>图片</strong>、<strong>文件</strong>、<strong>重要</strong>，以及你自己创建的标签。</p
        ><p>想暂时停止记录，在菜单栏菜单中选择 <strong>暂停记录</strong>。</p></section
      ><section id="布局"
        ><h2><a href="#布局">布局</a></h2
        ><p>默认情况下，面板位于屏幕底部，卡片横向排列。要改用侧边的竖向列表：</p
        ><ol
          ><li>打开 <strong>设置 › 通用</strong>。</li
          ><li>把 <strong>布局模式</strong> 设为 <strong>竖版模式</strong>。</li
          ><li>把 <strong>竖版停靠</strong> 设为 <strong>靠左</strong> 或 <strong>靠右</strong>。</li></ol
        ><p>修改布局时 ZedLike 会关闭面板，重新打开后生效。</p></section
      ><section id="保留内容-重要与临时"
        ><h2><a href="#保留内容-重要与临时">保留内容：重要与临时</a></h2
        ><p>右键点击一条记录，可以改变 ZedLike 对它的处理方式：</p
        ><ul
          ><li
            ><strong>标记为重要</strong>：这条记录不会被自动清理，并出现在 <strong>重要</strong> 标签下。选择 <strong>取消重要</strong> 可以撤销。</li
          ><li
            ><strong>标记为临时</strong>：粘贴之后，这条记录会立即被删除。选择 <strong>取消临时</strong> 可以撤销。</li
          ></ul
        ></section
      ><section id="重命名"
        ><h2><a href="#重命名">重命名</a></h2
        ><ol
          ><li>右键点击记录，选择 <strong>重命名</strong>。</li
          ><li>输入标题，按 <strong>Return</strong>。按 <strong>Esc</strong> 取消。</li></ol
        ><p>清空标题即可移除。标题显示在卡片上，也可被搜索到。</p></section
      ><section id="标签"
        ><h2><a href="#标签">标签</a></h2
        ><p>标签用来给记录分组。在记录的右键菜单里，标签叫作「分组」。</p
        ><ol
          ><li>点击标签条末尾的 <strong>+</strong> 按钮。</li
          ><li>输入名称，例如 <code>工作</code>，按 <strong>Return</strong>。</li
          ><li>右键点击记录，选择 <strong>添加到分组</strong>，再选这个标签。</li></ol
        ><p
          >右键点击标签，可以选择 <strong>编辑</strong>、修改颜色或 <strong>删除</strong>。删除标签不会删除其中的记录。要把记录移出标签，右键点击它并选择 <strong>移出分组</strong>。</p
        ><p>在面板里按 <strong>Tab</strong> 和 <strong>⇧Tab</strong> 可以在标签之间切换。</p></section
      ><section id="删除记录"
        ><h2><a href="#删除记录">删除记录</a></h2
        ><p
          >选中一条记录，按 <strong>⌫</strong> 删除。如果想在删除前确认，请在 <strong>设置 › 通用</strong> 中打开 <strong>删除前询问</strong>。</p
        ></section
      ><section id="设定保留时长"
        ><h2><a href="#设定保留时长">设定保留时长</a></h2
        ><p
          >打开 <strong>设置 › 存储</strong>，在 <strong>历史记录</strong> 下选择 <strong>保留时间</strong>：</p
        ><ul
          ><li>1 天</li
          ><li>3 天</li
          ><li>7 天</li
          ><li>14 天</li
          ><li>30 天（默认）</li
          ><li>90 天</li
          ><li>1 年</li
          ><li><strong>永久保留</strong></li></ul
        ><p>关闭面板后，ZedLike 会删除超过时限的记录。带标签的记录（包括 <strong>重要</strong>）会被保留。</p
        ><h3>一键整理</h3
        ><p
          >在 <strong>设置 › 存储</strong> 的 <strong>维护</strong> 下，点击 <strong>优化</strong
          >，可以清除过期记录和文件已丢失的记录，并优化数据库。整理完成后的五分钟内可以撤回。</p
        ></section
      ><section id="存储位置"
        ><h2><a href="#存储位置">存储位置</a></h2
        ><p
          >历史记录保存在 <code>~/Library/Application Support/ZedLike</code>。<strong>设置 › 存储</strong> 会显示这个位置，并提供 <strong>打开</strong> 按钮。</p
        ><p>要存到别处，例如外置磁盘：</p
        ><ol
          ><li>打开 <strong>设置 › 存储</strong>。</li
          ><li>打开 <strong>使用自定义存储位置</strong>。</li
          ><li>点击 <strong>选择...</strong>，选一个文件夹。</li></ol
        ><p>ZedLike 会把现有数据复制到新文件夹，并保留原来的数据。确认一切正常后，请自行删除原数据。</p></section
      ><section id="导出-导入与清除"
        ><h2><a href="#导出-导入与清除">导出、导入与清除</a></h2
        ><p>在 <strong>设置 › 存储</strong> 的 <strong>数据管理</strong> 下：</p
        ><ul
          ><li><strong>导出剪贴板历史</strong>：把历史记录保存为 JSON 文件。文件没有加密，请妥善保管。</li
          ><li><strong>导入剪贴板历史</strong>：从你导出的文件恢复记录。</li
          ><li><strong>清除所有数据</strong>：删除全部剪贴板历史。ZedLike 会请你确认，此操作无法撤销。</li></ul
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/zh-cn/docs/get-started/migrate"><span>上一页</span>从其他应用迁移</a
        ><a class="deck-docs-next" href="/zh-cn/docs/guides/search"><span>下一页</span>搜索</a></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#记录的内容" data-spy="记录的内容">记录的内容</a><a href="#布局" data-spy="布局">布局</a
      ><a href="#保留内容-重要与临时" data-spy="保留内容-重要与临时">保留内容：重要与临时</a
      ><a href="#重命名" data-spy="重命名">重命名</a><a href="#标签" data-spy="标签">标签</a
      ><a href="#删除记录" data-spy="删除记录">删除记录</a
      ><a href="#设定保留时长" data-spy="设定保留时长">设定保留时长</a
      ><a href="#存储位置" data-spy="存储位置">存储位置</a
      ><a href="#导出-导入与清除" data-spy="导出-导入与清除">导出、导入与清除</a></span
    ></aside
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
  "/zh-cn/docs/guides/lan-sharing": {
    locale: "zh",
    title: "在 Mac 之间共享 — 文档 — ZedLike",
    description: "在同一网络的 Mac 之间发送记录和分组，可选择是否使用验证码。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
        ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing" aria-current="page">在 Mac 之间共享</a></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
      ><div class="deck-docs-group"
        ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>文档目录</span><span class="deck-docs-current">在 Mac 之间共享</span></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
          ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing" aria-current="page">在 Mac 之间共享</a></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
        ><div class="deck-docs-group"
          ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>在 Mac 之间共享</h1><p>在同一网络的 Mac 之间发送记录和分组，可选择是否使用验证码。</p></header
    ><div class="deck-docs-body"
      ><p>局域网共享可以在同一本地网络的 Mac 之间直接发送剪贴板记录和分组，不经过任何服务器。</p
      ><section id="开启"
        ><h2><a href="#开启">开启</a></h2
        ><ol
          ><li>打开 <strong>设置 › 局域网</strong>。</li
          ><li>打开 <strong>启用局域网共享</strong>。</li
          ><li>在另一台 Mac 的 ZedLike 中也打开它。</li></ol
        ><p
          >局域网共享默认关闭。其他设备看到的是你的 <strong>设备名称</strong>，默认是 Mac 的名称。修改名称后，需要关闭再重新开启局域网共享才会生效。</p
        ><p
          ><strong>此 Mac</strong> 会显示这台 Mac 的 IP 地址，旁边有 <strong>复制 IP 地址</strong> 按钮。</p
        ></section
      ><section id="连接另一台-mac"
        ><h2><a href="#连接另一台-mac">连接另一台 Mac</a></h2
        ><ol
          ><li>在两台 Mac 上都打开 <strong>设置 › 局域网</strong>。</li
          ><li
            >在 <strong>发现的设备</strong> 中找到另一台 Mac。如果没有出现，点击 <strong>已连接设备</strong> 里的 <strong>重新搜索</strong>。</li
          ><li>点击 <strong>连接</strong>。</li
          ><li>在另一台 Mac 上，点击 <strong>连接请求</strong> 窗口中的 <strong>接受</strong>。</li></ol
        ><p>请求会在 30 秒后自动拒绝。被拒绝后，按钮会显示 <strong>已拒绝，…后重试</strong>，等待片刻再试。</p
        ><p
          >接受之后，ZedLike 会把该设备记在 <strong>已记住设备</strong> 中。之后它会自动连接，不再弹出请求。点击 <strong>忘记此设备</strong> 可以移除。</p
        ></section
      ><section id="安全验证"
        ><h2><a href="#安全验证">安全验证</a></h2
        ><p
          >只要任意一台 Mac 开启了生物识别保护，第一次传输前就需要输入 6 位验证码。详见 <a href="/zh-cn/docs/guides/privacy">隐私与安全</a>。</p
        ><ol
          ><li>开始向另一台 Mac 发送记录。</li
          ><li>接收方的 Mac 会弹出 <strong>安全验证</strong> 窗口，显示 6 位验证码，每 20 秒刷新一次。</li
          ><li
            >在发送方的 Mac 上，在提示输入对方验证码的窗口中输入该验证码，然后点击 <strong>验证</strong>。</li
          ></ol
        ><p>验证在 60 秒后超时。验证通过后，传输内容会被加密。两台 Mac 每次重新连接都需要重新输入验证码。</p
        ><p>两台 Mac 都没有开启生物识别保护时，不需要验证码。</p></section
      ><section id="发送记录"
        ><h2><a href="#发送记录">发送记录</a></h2
        ><ol
          ><li>右键点击一条记录。</li
          ><li>选择 <strong>发送给</strong>，再选择设备。</li></ol
        ><p>文本、富文本、代码、链接、颜色、图片、文件和文件夹都可以发送，记录会保留标签和时间。</p
        ><p
          ><strong>发送给</strong> 菜单只在开启局域网共享时出现。没有已连接的设备时，菜单会显示 <strong>暂无可用设备</strong> 和 <strong>前往设置添加设备</strong>。</p
        ></section
      ><section id="发送分组"
        ><h2><a href="#发送分组">发送分组</a></h2
        ><ol
          ><li>右键点击分组的标签。</li
          ><li>选择 <strong>共享分组</strong>，再选择设备。</li></ol
        ><p
          >通过自动发现连接时，分组会连同名称、颜色和其中的记录一起送达。通过 IP 直连时，记录会逐条发送。</p
        ></section
      ><section id="接收记录"
        ><h2><a href="#接收记录">接收记录</a></h2
        ><p
          >来自已连接 Mac 的记录会直接进入你的历史。收到的文件保存在历史数据旁的 <code>LANReceived</code> 文件夹中，ZedLike 会在 30 天后删除它们。删除一条记录时，它收到的文件也会一并删除。</p
        ></section
      ><section id="通过-ip-地址连接"
        ><h2><a href="#通过-ip-地址连接">通过 IP 地址连接</a></h2
        ><p
          >如果自动发现找不到另一台 Mac，比如处在 VPN 或受限网络中，可以改用 IP 直连。遇到这种情况，ZedLike 会显示 <strong>VPN 已连接</strong> 的提示。</p
        ><ol
          ><li>在两台 Mac 上都打开 <strong>启用局域网共享</strong>。</li
          ><li>在其中一台 Mac 上打开 <strong>设置 › 局域网</strong>。</li
          ><li
            >在 <strong>手动添加设备</strong> 下的 <strong>IP 地址</strong> 中，输入另一台 Mac 的 IPv4 地址，例如 <code>192.168.1.100</code>。</li
          ><li>如有需要，填写 <strong>设备名称</strong>。</li
          ><li>点击 <strong>添加设备</strong>。</li></ol
        ><p
          >设备会出现在 <strong>IP 直连设备</strong> 中。连接断开时点击 <strong>重新连接</strong>，要移除则点击 <strong>删除</strong>。</p
        ><p
          >ZedLike 监听 TCP 端口 <code>51234</code>。该端口被占用时，会依次尝试 <code>51235</code>、<code
            >51236</code
          > 和 <code>51237</code>。两台 Mac 之间如果有防火墙，请放行这四个端口。</p
        ><p
          >在直连方式下收到记录时，如果没有开启生物识别保护，会弹出 <strong>收到内容</strong> 窗口，由你选择 <strong>接收</strong> 或 <strong>拒绝</strong>。</p
        ><h3>配对密钥</h3><p>如果开启了生物识别保护，直连需要用配对密钥来认证。</p
        ><ol
          ><li>在 <strong>设备配对</strong> 窗口中复制 <strong>你的配对密钥</strong>，发给对方。</li
          ><li>把对方的密钥粘贴到 <strong>对方的配对密钥</strong>。</li
          ><li>点击 <strong>配对</strong>。</li></ol
        ><p>两台 Mac 都要输入对方的密钥。之后可以在设备的 <strong>配对密钥</strong> 操作中更换。</p></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/zh-cn/docs/guides/privacy"><span>上一页</span>隐私与安全</a
        ><a class="deck-docs-next" href="/zh-cn/docs/automation/smart-rules"
          ><span>下一页</span>智能规则与脚本插件</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#开启" data-spy="开启">开启</a
      ><a href="#连接另一台-mac" data-spy="连接另一台-mac">连接另一台 Mac</a
      ><a href="#安全验证" data-spy="安全验证">安全验证</a><a href="#发送记录" data-spy="发送记录">发送记录</a
      ><a href="#发送分组" data-spy="发送分组">发送分组</a><a href="#接收记录" data-spy="接收记录">接收记录</a
      ><a href="#通过-ip-地址连接" data-spy="通过-ip-地址连接">通过 IP 地址连接</a></span
    ></aside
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
  "/zh-cn/docs/guides/paste": {
    locale: "zh",
    title: "粘贴 — 文档 — ZedLike",
    description: "按原样或纯文本粘贴，并使用快速粘贴、队列模式、模拟键盘输入粘贴和光标助手。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search">搜索</a
        ><a href="/zh-cn/docs/guides/paste" aria-current="page">粘贴</a
        ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
      ><div class="deck-docs-group"
        ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>文档目录</span><span class="deck-docs-current">粘贴</span></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search">搜索</a
          ><a href="/zh-cn/docs/guides/paste" aria-current="page">粘贴</a
          ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
        ><div class="deck-docs-group"
          ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>粘贴</h1><p>按原样或纯文本粘贴，并使用快速粘贴、队列模式、模拟键盘输入粘贴和光标助手。</p></header
    ><div class="deck-docs-body"
      ><section id="粘贴一条记录"
        ><h2><a href="#粘贴一条记录">粘贴一条记录</a></h2
        ><p
          >选中一条记录，按 <strong>Return</strong>，或者双击它。ZedLike 会关闭面板，并粘贴到你刚才使用的应用里。</p
        ><p
          >粘贴到其他应用需要辅助功能权限。没有这个权限时，ZedLike 只会把内容复制到剪贴板，你需要自己按 <strong>⌘V</strong> 粘贴。详见 <a href="/zh-cn/docs/get-started/installation">安装</a>。</p
        ><p
          >如果双击或 <strong>Return</strong> 只复制不粘贴，请检查 <strong>设置 › 通用</strong> 中的 <strong>连按以粘贴</strong> 是否打开。</p
        ></section
      ><section id="以纯文本粘贴"
        ><h2><a href="#以纯文本粘贴">以纯文本粘贴</a></h2
        ><p
          >按 <strong>⇧Return</strong> 可以去掉格式后粘贴。也可以右键点击文本记录，选择 <strong>以纯文本粘贴</strong>。</p
        ><p
          ><strong>设置 › 通用</strong> 的 <strong>智能功能</strong> 下有两个选项，会在粘贴时调整文本，默认都已打开：</p
        ><ul
          ><li
            ><strong>智能纯文本粘贴</strong>：在 Word、Excel 等应用里去除格式；在富文本编辑器里保留样式，但去掉背景色。</li
          ><li><strong>智能去换行</strong>：去掉从 PDF 和网页复制的文字里的硬换行。</li></ul
        ></section
      ><section id="转换后粘贴"
        ><h2><a href="#转换后粘贴">转换后粘贴</a></h2
        ><p
          >右键点击文本记录，选择 <strong>转换后粘贴</strong>，可以在粘贴时改写文本，例如格式化 JSON 或进行 Base64 编码。你安装的脚本插件也会出现在这个菜单里。转换列表见 <a href="/zh-cn/docs/automation/smart-rules">智能规则</a>。</p
        ></section
      ><section id="快速粘贴"
        ><h2><a href="#快速粘贴">快速粘贴</a></h2
        ><p
          >在面板里按住 <strong>⌘</strong>，前九张卡片上会显示数字 1 到 9。按 <strong>⌘1</strong> 到 <strong>⌘9</strong> 即可直接粘贴对应的一条。</p
        ><p
          >想改用 <strong>⌥</strong> 或 <strong>⌃</strong>，请打开 <strong>设置 › 快捷键</strong>，修改 <strong>快速粘贴修饰键</strong>。</p
        ></section
      ><section id="队列模式"
        ><h2><a href="#队列模式">队列模式</a></h2
        ><p>队列模式可以把多条记录依次粘贴出去。</p
        ><ol
          ><li>打开面板，按 <strong>⌥Q</strong>。底部会出现 <strong>队列模式</strong> 栏。</li
          ><li
            >按 <strong>⌘1</strong> 到 <strong>⌘9</strong>，按你想要的顺序加入记录。再按同一个键可以移除。</li
          ><li>按 <strong>Esc</strong> 关闭面板，切换到要粘贴的应用。</li
          ><li>按 <strong>⌃⌘V</strong> 粘贴第一条，之后每按一次粘贴下一条。一个小窗口会显示剩余数量。</li></ol
        ><p
          >粘贴完最后一条后，队列模式自动结束。想提前退出，在面板里按 <strong>⌥Q</strong>，或点击栏里的 <strong>退出</strong>。<strong>清空</strong> 会清空队列。</p
        ><p>在 <strong>设置 › 快捷键</strong> 的 <strong>队列模式</strong> 下，你可以：</p
        ><ul
          ><li>修改 <strong>按顺序粘贴</strong>，或清空它来关闭</li
          ><li
            >把 <strong>编号起点</strong> 设为 <strong>最左侧卡片</strong> 或 <strong>当前聚焦卡片</strong>，让数字从第一张卡片或选中的卡片开始</li
          ></ul
        ><p>如果你是从 1.4.5 或更早版本升级的，依次粘贴快捷键是 <strong>⌘⇧V</strong>。</p></section
      ><section id="模拟键盘输入粘贴"
        ><h2><a href="#模拟键盘输入粘贴">模拟键盘输入粘贴</a></h2
        ><p
          >有些地方不允许粘贴，例如某些远程桌面和登录框。模拟键盘输入粘贴会把剪贴板文字一个字符一个字符地敲出来。</p
        ><ol
          ><li>复制文字。</li
          ><li>点击要输入的位置。</li
          ><li>按 <strong>⌘⌥V</strong>。</li></ol
        ><p
          >ZedLike 输入的是当前剪贴板里的文字，而不是面板中选中的记录。最多支持 5000 个字符，换行会以 <strong>⇧Return</strong> 输入。</p
        ><p
          >要停止，按 <strong>Esc</strong>，再按一次 <strong>⌘⌥V</strong>，或者点击、滚动、按任意键。屏幕锁定或 Mac 进入睡眠时也会停止。</p
        ><p
          >这个功能需要辅助功能权限。要修改快捷键或关闭它，请打开 <strong>设置 › 快捷键</strong>，找到 <strong>以键入方式粘贴</strong>。</p
        ></section
      ><section id="光标助手"
        ><h2><a href="#光标助手">光标助手</a></h2
        ><p>光标助手会在任意应用的文字光标旁，弹出一个剪贴板记录的小菜单。</p
        ><ol
          ><li>打开 <strong>设置 › 光标助手</strong>，打开 <strong>启用光标助手</strong>。</li
          ><li
            >在任意应用里，可以先输入一个触发词，例如 <code>json</code>、<code>url</code> 或 <code>img</code>。</li
          ><li>快速按三次 <strong>Shift</strong>。</li
          ><li
            >用 <strong>↑</strong> 和 <strong>↓</strong> 选择，或按 <strong>1</strong> 到 <strong>9</strong>，然后按 <strong>Return</strong>。</li
          ></ol
        ><p
          >ZedLike 会删掉触发词并粘贴选中的记录。没有输入触发词时，菜单显示最近的五条记录。按 <strong>Esc</strong> 关闭。</p
        ><p
          >内置触发词按类型筛选：<code>json</code> 和 <code>code</code> 对应代码，<code>url</code> 和 <code>link</code> 对应链接，<code>img</code> 和 <code>image</code> 对应图片，<code>file</code> 对应文件，<code>color</code> 对应颜色，<code>text</code> 对应文本。你可以在 <strong>自定义触发词</strong> 里添加自己的。</p
        ><p
          >要换一个键连按三次，修改 <strong>触发键</strong>，或设置 <strong>自定义触发键</strong>，例如 <strong>⌘K</strong>。光标助手需要辅助功能权限。</p
        ></section
      ><section id="模版库"
        ><h2><a href="#模版库">模版库</a></h2
        ><p>模版库是一组有名字的常用短语和其他内容。你输入触发词后，光标助手会显示对应的模版库。</p
        ><ol
          ><li>打开 <strong>设置 › 模版库</strong>，点击 <strong>新建库</strong>。</li
          ><li>为模版库命名并选一个颜色。</li
          ><li
            >用 <strong>添加短语</strong> 添加内容，或在面板里右键点击记录，选择 <strong>添加到模版库</strong>。</li
          ><li>打开 <strong>设置 › 光标助手</strong>，把一个触发词关联到这个模版库。</li></ol
        ><p>在任意应用里输入触发词，按三次 <strong>Shift</strong>，再从模版库里选择。</p></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/zh-cn/docs/guides/search"><span>上一页</span>搜索</a
        ><a class="deck-docs-next" href="/zh-cn/docs/guides/previews"
          ><span>下一页</span>预览与智能识别</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#粘贴一条记录" data-spy="粘贴一条记录">粘贴一条记录</a
      ><a href="#以纯文本粘贴" data-spy="以纯文本粘贴">以纯文本粘贴</a
      ><a href="#转换后粘贴" data-spy="转换后粘贴">转换后粘贴</a
      ><a href="#快速粘贴" data-spy="快速粘贴">快速粘贴</a><a href="#队列模式" data-spy="队列模式">队列模式</a
      ><a href="#模拟键盘输入粘贴" data-spy="模拟键盘输入粘贴">模拟键盘输入粘贴</a
      ><a href="#光标助手" data-spy="光标助手">光标助手</a
      ><a href="#模版库" data-spy="模版库">模版库</a></span
    ></aside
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
  "/zh-cn/docs/guides/previews": {
    locale: "zh",
    title: "预览与智能识别 — 文档 — ZedLike",
    description: "预览记录，了解 ZedLike 能在文本、图片、链接和代码中识别出什么。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
        ><a href="/zh-cn/docs/guides/previews" aria-current="page">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
      ><div class="deck-docs-group"
        ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>文档目录</span><span class="deck-docs-current">预览与智能识别</span></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
          ><a href="/zh-cn/docs/guides/previews" aria-current="page">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
        ><div class="deck-docs-group"
          ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>预览与智能识别</h1><p>预览记录，了解 ZedLike 能在文本、图片、链接和代码中识别出什么。</p></header
    ><div class="deck-docs-body"
      ><section id="预览记录"
        ><h2><a href="#预览记录">预览记录</a></h2
        ><p
          >选中一条记录，按 <strong>Space</strong> 打开预览。预览打开期间，它会跟随你的选择。再按一次 <strong>Space</strong> 关闭。也可以右键点击记录，选择 <strong>预览</strong>。</p
        ><p>预览底部的信息栏显示记录来自哪个应用、何时复制。根据记录的不同，还会有这些按钮：</p
        ><ul
          ><li><strong>在 IDE 中打开</strong>：跳转到文字复制来源的文件和行。</li
          ><li><strong>拷贝纯文本</strong>：把渲染后的 Markdown 复制为纯文本。</li
          ><li><strong>显示二维码</strong>：把链接显示为二维码。</li
          ><li><strong>复制 OCR 文本</strong>：复制图片里识别出的文字。</li></ul
        ></section
      ><section id="deck-能识别什么"
        ><h2><a href="#deck-能识别什么">ZedLike 能识别什么</a></h2
        ><p>复制时，ZedLike 会给每条记录标上类型：</p
        ><ul
          ><li
            ><strong>颜色</strong>：内容恰好是十六进制颜色的文本，例如 <code>#F80</code>、<code>#FF8800</code> 或 <code>#FF880080</code>。预览会显示色块和 RGB 值。</li
          ><li><strong>链接</strong>：内容是完整网址的文本。</li
          ><li
            ><strong>代码</strong
            >：以下语言之一的文本：Swift、Python、JavaScript、TypeScript、Java、C#、C++、Go、Rust、Ruby、PHP、HTML、CSS、SQL、Shell、JSON、XML 或 YAML。预览会高亮语法。</li
          ><li
            >其余为 <strong>图片</strong>、<strong>文件</strong>、<strong>富文本</strong> 和 <strong>文本</strong>。</li
          ></ul
        ><p
          >你可以用 <code>type:</code> 和 <code>lang:</code> 规则按这些类型搜索，详见 <a href="/zh-cn/docs/reference/search-syntax">搜索语法</a>。</p
        ></section
      ><section id="文本中的细节"
        ><h2><a href="#文本中的细节">文本中的细节</a></h2
        ><p>对于文本，预览会列出识别到的内容，每项都有复制按钮：</p
        ><ul
          ><li>邮箱地址</li
          ><li>电话号码</li
          ><li>链接</li
          ><li>IP 地址</li
          ><li>JWT，并解码、格式化显示 Header 和 Payload</li></ul
        ></section
      ><section id="即时计算"
        ><h2><a href="#即时计算">即时计算</a></h2
        ><p>复制数学表达式时，ZedLike 会在卡片和预览里显示结果。</p
        ><ul
          ><li><code>128*24</code> 显示 <code>= 3072</code>。</li
          ><li><code>(15 + 5) / 4</code> 显示 <code>= 5</code>。</li
          ><li><code>50%</code> 显示 <code>= 0.5</code>。</li
          ><li>支持 <code>sqrt(81)</code> 和 <code>pow(2, 8)</code>。</li
          ><li><code>128*24=3072</code> 只计算 <code>=</code> 左边的部分。</li></ul
        ><p
          >ZedLike 只计算长度为 3 到 100 个字符、同时含有数字和运算符的文本。代码、文件路径和日期会被忽略。要关闭，请在 <strong>设置 › 通用</strong> 中取消 <strong>即时计算</strong>。</p
        ></section
      ><section id="链接净化"
        ><h2><a href="#链接净化">链接净化</a></h2
        ><p
          >复制网页链接时，ZedLike 会去掉其中的追踪参数，例如 <code>utm_source</code> 和 <code>fbclid</code>，让你粘贴出去的链接更短。这个功能默认开启。要关闭，请在 <strong>设置 › 通用</strong> 中取消 <strong>移除链接跟踪</strong>。</p
        ></section
      ><section id="二维码"
        ><h2><a href="#二维码">二维码</a></h2
        ><p
          >右键点击链接，选择 <strong>显示二维码</strong>，或在它的预览里点击 <strong>显示二维码</strong>。过长的链接无法生成二维码。</p
        ><p
          >ZedLike 还可以为链接显示预览卡片。这需要访问网页，你可以在 <strong>设置 › 隐私与安全</strong> 中用 <strong>显示链接预览</strong> 关闭它。</p
        ></section
      ><section id="图片中的文字-ocr"
        ><h2><a href="#图片中的文字-ocr">图片中的文字（OCR）</a></h2
        ><p
          >ZedLike 会在你的 Mac 上识别复制的图片里的文字，方便你搜索。识别在后台自动进行；开启 macOS 低电量模式时会跳过。</p
        ><p>要复制识别出的文字，在预览里点击 <strong>复制 OCR 文本</strong>。</p
        ><p>在 <strong>设置 › 通用</strong> 的 <strong>文字识别</strong> 下可以调整选项：</p
        ><ul
          ><li><strong>识别精度</strong>：<strong>高精度</strong>（默认）或 <strong>快速</strong>。</li
          ><li><strong>文字校正</strong>：使用系统语言模型校正识别结果，默认开启。</li
          ><li><strong>最大文本长度</strong>：保留多少个识别出的字符，默认是 10000。</li
          ><li
            ><strong>识别语言</strong
            >：中文（简体）、中文（繁体）、英文、德语、日语和韩语。没有勾选任何语言时，使用系统默认。</li
          ></ul
        ></section
      ><section id="figma"
        ><h2><a href="#figma">Figma</a></h2
        ><p>从 Figma 复制内容时，ZedLike 会识别出来，并显示一张 Figma 卡片，附上所复制内容的概要。</p></section
      ><section id="在-ide-中打开"
        ><h2><a href="#在-ide-中打开">在 IDE 中打开</a></h2
        ><p
          >从受支持的编辑器复制文字时，ZedLike 会记住文件、行和列。点击预览里的 <strong>在 IDE 中打开</strong> 即可跳回去，前提是文件仍然存在。</p
        ><p>受支持的编辑器：</p
        ><ul
          ><li>Visual Studio Code 和 VS Code Insiders</li
          ><li>Cursor</li
          ><li>Windsurf</li
          ><li>Antigravity</li
          ><li>Xcode</li
          ><li>JetBrains 系列 IDE</li
          ><li>Sublime Text</li
          ><li>Zed</li></ul
        ></section
      ><section id="数学公式"
        ><h2><a href="#数学公式">数学公式</a></h2
        ><p
          >包含 LaTeX 数学公式的文本和 Markdown，会在预览里显示为排好版的公式。ZedLike 识别 <code>$...$</code>、<code>$$...$$</code>、<code>\\(...\\)</code>、<code>\\[...\\]</code>，以及 <code>equation</code>、<code>align</code>、<code>matrix</code>、<code>cases</code> 等常见环境。代码块里的公式保持原样。<strong>拷贝纯文本</strong> 会把公式转成可读的文字。</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/zh-cn/docs/guides/paste"><span>上一页</span>粘贴</a
        ><a class="deck-docs-next" href="/zh-cn/docs/guides/privacy"><span>下一页</span>隐私与安全</a></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#预览记录" data-spy="预览记录">预览记录</a
      ><a href="#deck-能识别什么" data-spy="deck-能识别什么">ZedLike 能识别什么</a
      ><a href="#文本中的细节" data-spy="文本中的细节">文本中的细节</a
      ><a href="#即时计算" data-spy="即时计算">即时计算</a><a href="#链接净化" data-spy="链接净化">链接净化</a
      ><a href="#二维码" data-spy="二维码">二维码</a
      ><a href="#图片中的文字-ocr" data-spy="图片中的文字-ocr">图片中的文字（OCR）</a
      ><a href="#figma" data-spy="figma">Figma</a
      ><a href="#在-ide-中打开" data-spy="在-ide-中打开">在 IDE 中打开</a
      ><a href="#数学公式" data-spy="数学公式">数学公式</a></span
    ></aside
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
  "/zh-cn/docs/guides/privacy": {
    locale: "zh",
    title: "隐私与安全 — 文档 — ZedLike",
    description: "加密历史、锁定面板、过滤敏感复制、暂停记录，并控制哪些内容会离开你的 Mac。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
        ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy" aria-current="page">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
      ><div class="deck-docs-group"
        ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>文档目录</span><span class="deck-docs-current">隐私与安全</span></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
          ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy" aria-current="page">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
        ><div class="deck-docs-group"
          ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>隐私与安全</h1
      ><p>加密历史、锁定面板、过滤敏感复制、暂停记录，并控制哪些内容会离开你的 Mac。</p></header
    ><div class="deck-docs-body"
      ><p
        >ZedLike 把历史保存在你的 Mac 上。本页介绍 <strong>设置 › 隐私与安全</strong> 中用来保护它的各项设置。</p
      ><section id="生物识别保护"
        ><h2><a href="#生物识别保护">生物识别保护</a></h2
        ><p><strong>生物识别保护</strong> 是一个开关，同时做两件事：</p
        ><ul
          ><li>加密磁盘上的全部历史。</li
          ><li>打开面板前要求验证身份。</li></ul
        ><p>它默认关闭。开启之前，历史是未加密保存的。</p><h3>开启</h3
        ><ol
          ><li>打开 <strong>设置 › 隐私与安全</strong>。</li
          ><li
            >在 <strong>生物识别保护</strong> 下，打开 <strong>启用 Touch ID 保护</strong>。使用 Face ID 或 Optic ID 的 Mac 上，名称会相应变化。</li
          ><li>按提示验证身份。</li
          ><li>等待 <strong>正在加密…</strong> 完成，期间无法打开面板。</li></ol
        ><p>如果 Mac 没有设置生物识别，这个开关不可用。</p
        ><p
          >ZedLike 使用 AES-256 加密，密钥保存在这台 Mac 的系统钥匙串中。面板优先使用生物识别，不可用时改用 Mac 密码。</p
        ><h3>多久验证一次</h3
        ><p
          >验证通过后，5 分钟内再次打开面板不会重复询问。如果想每次都验证，打开 <strong>每次打开都需要验证</strong>。</p
        ><h3>还会保护什么</h3><p>开启生物识别保护后，下列操作前也需要验证身份：</p
        ><ul
          ><li
            >命令行或 MCP 客户端读取你的历史（见 <a href="/zh-cn/docs/automation/cli">deckclip 命令行</a>）</li
          ><li>导出或导入历史</li
          ><li>清除所有数据</li
          ><li>打开统计</li></ul
        ><p
          >它还会在 <strong>设置 › 存储</strong> 中隐藏存储位置，并影响 <a href="/zh-cn/docs/guides/lan-sharing">局域网共享</a> 验证设备的方式。</p
        ><h3>关闭</h3
        ><ol
          ><li>关闭 <strong>启用 Touch ID 保护</strong>。</li
          ><li>验证身份。</li
          ><li>等待 <strong>正在解密…</strong> 完成。</li></ol
        ><p
          >历史会被解密并保留。<strong>安全状态</strong> 下的 <strong>删除加密密钥</strong> 效果相同：先解密数据，再移除密钥。</p
        ></section
      ><section id="隐私选项"
        ><h2><a href="#隐私选项">隐私选项</a></h2
        ><p>这些开关位于 <strong>隐私选项</strong>。命中规则的内容不会被保存。</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>设置</th><th>作用</th><th>默认</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>允许在屏幕共享中显示</strong></td
                ><td>关闭后，面板不会出现在屏幕共享、录屏和演示中。</td><td>开</td></tr
              ><tr
                ><td><strong>显示链接预览</strong></td
                ><td>为复制的链接生成预览。</td><td>开</td></tr
              ><tr
                ><td><strong>忽略机密内容</strong></td
                ><td>跳过密码管理器和 macOS 标记为机密的内容。</td><td>开</td></tr
              ><tr
                ><td><strong>忽略敏感窗口</strong></td
                ><td>窗口标题看起来敏感时，跳过在该窗口中的复制。</td><td>开</td></tr
              ><tr
                ><td><strong>忽略银行卡号</strong></td
                ><td>跳过银行卡号。</td><td>开</td></tr
              ><tr
                ><td><strong>忽略证件号码</strong></td
                ><td>跳过身份证、护照和 SSN 等证件号。</td><td>开</td></tr
              ></tbody
            ></table
          ></div
        ><h3>机密内容</h3
        ><p
          >开启 <strong>忽略机密内容</strong> 后，ZedLike 会跳过应用标记为密码或隐藏值的内容，密码管理器在你复制密码时就会这样标记。ZedLike 也会遵守系统要求「不要记入剪贴板历史」的标记。</p
        ><h3>窗口标题</h3
        ><p
          ><strong>忽略敏感窗口</strong> 会读取你复制时所在窗口的标题。标题中含有 <code>password</code
          >、<code>login</code>、<code>token</code>、<code>2FA</code>、<code>keychain</code>、<code>密码</code>、<code
            >验证码</code
          > 这类词时，这次复制会被跳过。它需要 ZedLike 拥有辅助功能权限。</p
        ><p>范围较宽的词可能误伤普通窗口。如果想保存的内容被跳过了，可以关闭这项设置。</p
        ><h3>银行卡号和证件号</h3
        ><p
          ><strong>忽略银行卡号</strong> 只在整段文本就是一个银行卡号时生效，卡号中间可以有空格或连字符，并且要通过标准的卡号校验。夹在长句子里的卡号不会被识别。</p
        ><p><strong>忽略证件号码</strong> 会跳过包含以下内容的文本：</p
        ><ul
          ><li>中国大陆身份证号</li
          ><li>台湾或香港身份证号</li
          ><li>德国税号</li
          ><li>美国社会安全号码，条件是它单独成文，或紧挨着「SSN」「social security」之类的词</li
          ><li>护照号码，条件是它单独成文，或紧挨着「passport」「护照」之类的词</li></ul
        ><p>其他国家和地区的证件不在检测范围内。</p></section
      ><section id="忽略的应用"
        ><h2><a href="#忽略的应用">忽略的应用</a></h2
        ><p
          >从 <strong>忽略的 App</strong> 里的应用复制的内容，ZedLike 不会保存。初始列表包含 <strong>密码</strong> 和 <strong>钥匙串访问</strong>。</p
        ><ol
          ><li>点击 <strong>忽略的 App</strong> 旁的 <strong>+</strong>。</li
          ><li>在文件选择器里选择一个应用。</li></ol
        ><p>要移除某个应用，把指针移到它所在的行，点击 <strong>×</strong>。</p></section
      ><section id="暂停记录"
        ><h2><a href="#暂停记录">暂停记录</a></h2
        ><p>暂停期间，ZedLike 不保存新的复制内容。</p
        ><ol
          ><li>点击菜单栏中的 ZedLike 图标。</li
          ><li>选择 <strong>暂停记录</strong>。</li
          ><li
            >选择 <strong>暂停 5 分钟</strong>、<strong>暂停 15 分钟</strong>、<strong>暂停 30 分钟</strong
            >、<strong>暂停 1 小时</strong> 或 <strong>暂停直到手动恢复</strong>。</li
          ></ol
        ><p
          >菜单随后会显示 <strong>已暂停 (至 …)</strong> 或 <strong>已暂停记录</strong>。选择 <strong>恢复记录</strong> 即可继续。面板底部的暂停按钮也可以开始和结束不限时的暂停。</p
        ><p>暂停状态在退出并重新打开 ZedLike 后依然有效。暂停期间复制的内容，恢复后也不会补存。</p></section
      ><section id="屏幕共享"
        ><h2><a href="#屏幕共享">屏幕共享</a></h2
        ><p
          >关闭 <strong>允许在屏幕共享中显示</strong>，面板就不会出现在屏幕共享、录屏和演示中。ZedLike 并不检测你是否正在共享，这项设置始终生效。</p
        ></section
      ><section id="隐写"
        ><h2><a href="#隐写">隐写</a></h2
        ><p>隐写可以把文字藏进图片，或藏进看起来普通的文本里，两种方式都会加密。</p
        ><ol
          ><li>右键点击一条文本记录。</li
          ><li>选择 <strong>隐写</strong>。</li
          ><li>选择 <strong>隐写到图片...</strong> 并挑一张图片，或选择 <strong>隐写为文本</strong>。</li></ol
        ><p
          >ZedLike 会把结果加入历史并复制。图片方式保存为 PNG，之后不能压缩或转换格式，否则藏起来的文字会丢失。</p
        ><p
          >要读取隐藏的文字，右键点击这条记录，选择 <strong>解密隐写</strong>。没有找到内容时，ZedLike 会提示。</p
        ><p
          >ZedLike 也会自动解码：带有隐藏内容的文本被复制后，会以普通文本保存。图片只有在设置了共享口令之后才会自动解码。</p
        ><h3>共享口令</h3><p>没有设置口令时，只有藏入文字的那台 Mac 能读出它。要与他人共享：</p
        ><ol
          ><li>打开 <strong>设置 › 隐私与安全</strong>。</li
          ><li
            >在 <strong>隐写密钥</strong> 下，于 <strong>共享口令</strong> 中输入口令，点击 <strong>保存</strong>。</li
          ><li>把同一个口令告诉对方，让对方用同样的方式保存。</li></ol
        ><p>点击 <strong>清除</strong> 可以删除口令。</p></section
      ><section id="链接预览"
        ><h2><a href="#链接预览">链接预览</a></h2
        ><p
          ><strong>显示链接预览</strong> 默认开启。复制链接后，ZedLike 会访问该页面，读取标题、描述和图片，并向公共图标服务请求网站图标。这相当于访问了这个链接，可能会用掉一次性链接，也会让对方知道链接被打开过。关闭这项设置即可停止。</p
        ></section
      ><section id="分析数据"
        ><h2><a href="#分析数据">分析数据</a></h2
        ><p
          ><strong>分析数据</strong> 下的 <strong>共享分析数据</strong> 默认关闭。开启后，ZedLike 每天 15:00 上传一份报告，内容包括：</p
        ><ul
          ><li>最近 24 小时的内存使用情况</li
          ><li>ZedLike 日志中的警告和错误行</li
          ><li>ZedLike 和 macOS 的版本、你的语言和时区</li
          ><li>你的 Mac 的设备名称和一个随机 ID</li></ul
        ><p>报告不包含任何剪贴板内容。关闭这项设置即可停止上传。</p></section
      ><section id="数据保存在哪里"
        ><h2><a href="#数据保存在哪里">数据保存在哪里</a></h2
        ><p>历史保存在 <code>~/Library/Application Support/ZedLike</code>。要改用其他文件夹，比如外置磁盘：</p
        ><ol
          ><li>打开 <strong>设置 › 存储</strong>。</li
          ><li>打开 <strong>使用自定义存储位置</strong>。</li
          ><li>点击 <strong>选择...</strong>，选一个文件夹。</li></ol
        ><p>ZedLike 会把数据复制到新位置，原来的数据仍然保留。确认新位置没问题后，请自行删除旧数据。</p></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/zh-cn/docs/guides/previews"><span>上一页</span>预览与智能识别</a
        ><a class="deck-docs-next" href="/zh-cn/docs/guides/lan-sharing"
          ><span>下一页</span>在 Mac 之间共享</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#生物识别保护" data-spy="生物识别保护">生物识别保护</a
      ><a href="#隐私选项" data-spy="隐私选项">隐私选项</a
      ><a href="#忽略的应用" data-spy="忽略的应用">忽略的应用</a
      ><a href="#暂停记录" data-spy="暂停记录">暂停记录</a><a href="#屏幕共享" data-spy="屏幕共享">屏幕共享</a
      ><a href="#隐写" data-spy="隐写">隐写</a><a href="#链接预览" data-spy="链接预览">链接预览</a
      ><a href="#分析数据" data-spy="分析数据">分析数据</a
      ><a href="#数据保存在哪里" data-spy="数据保存在哪里">数据保存在哪里</a></span
    ></aside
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
  "/zh-cn/docs/guides/search": {
    locale: "zh",
    title: "搜索 — 文档 — ZedLike",
    description: "按关键词、含义或正则表达式查找记录，并用分类和规则缩小范围。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search" aria-current="page">搜索</a
        ><a href="/zh-cn/docs/guides/paste">粘贴</a><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
      ><div class="deck-docs-group"
        ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>文档目录</span><span class="deck-docs-current">搜索</span></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search" aria-current="page">搜索</a
          ><a href="/zh-cn/docs/guides/paste">粘贴</a><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
        ><div class="deck-docs-group"
          ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>搜索</h1><p>按关键词、含义或正则表达式查找记录，并用分类和规则缩小范围。</p></header
    ><div class="deck-docs-body"
      ><section id="搜索历史记录"
        ><h2><a href="#搜索历史记录">搜索历史记录</a></h2
        ><p>打开面板后直接输入。ZedLike 会在以下内容中搜索：</p
        ><ul
          ><li>自定义标题</li
          ><li>记录来源应用的名称</li
          ><li>记录的文本</li
          ><li>图片里识别出的文字（OCR）</li
          ><li>文件名</li></ul
        ><p
          >按 <strong>Return</strong> 从搜索框切换到结果，再按一次 <strong>Return</strong> 粘贴。在列表中按 <strong>⌘F</strong> 可以回到搜索框。</p
        ></section
      ><section id="搜索模式"
        ><h2><a href="#搜索模式">搜索模式</a></h2
        ><p
          >在 <strong>设置 › 通用</strong> 的 <strong>搜索</strong> 下，通过 <strong>搜索模式</strong> 选择：</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>模式</th><th>作用</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>精确匹配</strong></td
                ><td>按字面匹配你输入的文字，不区分大小写。</td></tr
              ><tr
                ><td><strong>关键词</strong></td
                ><td>默认模式。先匹配你输入的文字，再查找容许拼写错误的近似结果。</td></tr
              ><tr
                ><td><strong>混合搜索</strong></td
                ><td>查找关键词匹配的记录，同时查找含义相近的记录。</td></tr
              ></tbody
            ></table
          ></div
        ><p>混合搜索在你的 Mac 上运行，可以离线使用，但只分析最近的记录。</p></section
      ><section id="正则表达式"
        ><h2><a href="#正则表达式">正则表达式</a></h2
        ><p
          >要用正则表达式搜索，把它放在两个斜杠之间。例如输入 <code>/\\d{4}-\\d{2}-\\d{2}/</code>，可以找到 2026-02-24 这样的日期。</p
        ><p>正则表达式搜索区分大小写。如果表达式无效，搜索不会返回结果。</p></section
      ><section id="分类"
        ><h2><a href="#分类">分类</a></h2
        ><p
          >列表旁的标签条按类型筛选。选择 <strong>文本</strong>、<strong>图片</strong>、<strong>文件</strong>、<strong>重要</strong> 或你的某个标签，然后在其中搜索。按 <strong>Tab</strong> 和 <strong>⇧Tab</strong> 可以用键盘切换标签。</p
        ></section
      ><section id="搜索规则"
        ><h2><a href="#搜索规则">搜索规则</a></h2
        ><p>规则可以按应用、日期、类型、代码语言或长度缩小结果。</p
        ><ol
          ><li>在搜索框开头，或空格之后，输入 <code>/</code>。规则列表会打开。</li
          ><li>用方向键和 <strong>Return</strong> 选择规则，或按规则的序号。</li
          ><li>输入值，例如在 <strong>app:</strong> 后输入 <code>Safari</code>。</li
          ><li>按空格键结束这条规则。</li
          ><li>在空格后输入关键词。</li></ol
        ><p
          >例如 <code>app:Safari date:last week invoice</code>，会找出上周在 Safari 中复制、且包含「invoice」的记录。规则列表打开时，再按一次 <code>/</code> 可以输入斜杠本身。按 <strong>Esc</strong> 关闭列表。</p
        ><p>每条规则的取值和示例见 <a href="/zh-cn/docs/reference/search-syntax">搜索语法</a>。</p></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/zh-cn/docs/guides/history"><span>上一页</span>历史记录与整理</a
        ><a class="deck-docs-next" href="/zh-cn/docs/guides/paste"><span>下一页</span>粘贴</a></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#搜索历史记录" data-spy="搜索历史记录">搜索历史记录</a
      ><a href="#搜索模式" data-spy="搜索模式">搜索模式</a
      ><a href="#正则表达式" data-spy="正则表达式">正则表达式</a><a href="#分类" data-spy="分类">分类</a
      ><a href="#搜索规则" data-spy="搜索规则">搜索规则</a></span
    ></aside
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
  "/zh-cn/docs/reference/keyboard-shortcuts": {
    locale: "zh",
    title: "键盘快捷键 — 文档 — ZedLike",
    description: "ZedLike 的所有默认键盘快捷键，以及在哪里修改。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
        ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
      ><div class="deck-docs-group"
        ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts" aria-current="page">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>文档目录</span><span class="deck-docs-current">键盘快捷键</span></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
          ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
        ><div class="deck-docs-group"
          ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts" aria-current="page">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>键盘快捷键</h1><p>ZedLike 的所有默认键盘快捷键，以及在哪里修改。</p></header
    ><div class="deck-docs-body"
      ><p
        >标有星号（*）的快捷键需要辅助功能权限，详见 <a href="/zh-cn/docs/get-started/installation">安装</a>。</p
      ><section id="全局快捷键"
        ><h2><a href="#全局快捷键">全局快捷键</a></h2
        ><p>在任意应用中都有效。</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>快捷键</th><th>作用</th><th>在哪里修改</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>⌘⇧V</strong></td
                ><td>显示或隐藏面板。从 1.4.5 或更早版本升级的安装是 <strong>⌘P</strong>。</td
                ><td><strong>设置 › 快捷键</strong>，<strong>显示/隐藏 ZedLike</strong></td></tr
              ><tr
                ><td>连按两下 <strong>⌥</strong> 或 <strong>⌘</strong> *</td
                ><td>显示或隐藏面板。默认关闭。</td
                ><td
                  ><strong>设置 › 快捷键</strong>，<strong>连按两下 Option 键</strong> 和 <strong>连按两下 Command 键</strong></td
                ></tr
              ><tr
                ><td><strong>⌃⌘V</strong></td
                ><td>在队列模式下粘贴下一条。升级的安装是 <strong>⌘⇧V</strong>。</td
                ><td><strong>设置 › 快捷键</strong>，<strong>按顺序粘贴</strong></td></tr
              ><tr
                ><td><strong>⌘⌥V</strong> *</td><td>以键入方式粘贴。</td
                ><td><strong>设置 › 快捷键</strong>，<strong>以键入方式粘贴</strong></td></tr
              ><tr
                ><td>连按三次 <strong>Shift</strong> *</td><td>呼出光标助手。默认关闭。</td
                ><td><strong>设置 › 光标助手</strong></td></tr
              ><tr
                ><td><strong>⌥⇧Space</strong></td
                ><td>打开 AI 聊天。</td><td><strong>设置 › AI 助手</strong></td></tr
              ></tbody
            ></table
          ></div
        ></section
      ><section id="面板内"
        ><h2><a href="#面板内">面板内</a></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>按键</th><th>作用</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>←</strong> <strong>→</strong></td
                ><td>在记录之间移动（横版布局）。</td></tr
              ><tr
                ><td><strong>↑</strong> <strong>↓</strong></td
                ><td
                  >在记录之间移动（竖版布局）。横版布局下，<strong>↑</strong> 进入搜索框，<strong>↓</strong> 回到列表。</td
                ></tr
              ><tr
                ><td><strong>⌃N</strong> <strong>⌃P</strong></td
                ><td>下一条、上一条。</td></tr
              ><tr
                ><td><strong>⌃F</strong> <strong>⌃B</strong></td
                ><td>向右、向左（横版布局）。</td></tr
              ><tr
                ><td><strong>⌃A</strong> <strong>⌃E</strong></td
                ><td>跳到最新一条、最旧一条。</td></tr
              ><tr
                ><td><strong>Return</strong> *</td><td>粘贴选中的记录。</td></tr
              ><tr
                ><td><strong>⇧Return</strong> *</td><td>以纯文本粘贴。</td></tr
              ><tr
                ><td><strong>⌘1</strong> 到 <strong>⌘9</strong> *</td
                ><td>粘贴第 1 到 9 条。修饰键可以改为 <strong>⌥</strong> 或 <strong>⌃</strong>。</td></tr
              ><tr
                ><td><strong>Space</strong></td
                ><td>打开或关闭预览。</td></tr
              ><tr
                ><td><strong>⌫</strong></td
                ><td>删除选中的记录。</td></tr
              ><tr
                ><td><strong>⌘C</strong></td
                ><td>复制选中的记录并关闭面板。</td></tr
              ><tr
                ><td><strong>Tab</strong> <strong>⇧Tab</strong></td
                ><td>切换到下一个、上一个分类标签。</td></tr
              ><tr
                ><td><strong>⌘F</strong></td
                ><td>进入搜索框。</td></tr
              ><tr
                ><td><strong>⌃U</strong></td
                ><td>清空搜索框。</td></tr
              ><tr
                ><td><strong>⌘,</strong></td
                ><td>打开或关闭设置。</td></tr
              ><tr
                ><td><strong>⌘Q</strong></td
                ><td>询问是否退出 ZedLike。</td></tr
              ><tr
                ><td><strong>Esc</strong></td
                ><td>先清空搜索，再回到列表，最后关闭面板。</td></tr
              ></tbody
            ></table
          ></div
        ><p
          >焦点在列表时，输入字母或数字会开始搜索。数字快捷键和 <strong>Return</strong> 需要焦点在列表上，所以在搜索框里先按一次 <strong>Return</strong>。</p
        ></section
      ><section id="队列模式"
        ><h2><a href="#队列模式">队列模式</a></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>按键</th><th>作用</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>⌥Q</strong></td
                ><td>开启或关闭队列模式。</td></tr
              ><tr
                ><td><strong>⌘1</strong> 到 <strong>⌘9</strong></td
                ><td>加入或移除一条记录。</td></tr
              ><tr
                ><td><strong>⌃⌘V</strong> *</td><td>粘贴下一条。</td></tr
              ></tbody
            ></table
          ></div
        ></section
      ><section id="vim-模式"
        ><h2><a href="#vim-模式">Vim 模式</a></h2
        ><p>在 <strong>设置 › 快捷键</strong> 中打开 <strong>启用 Vim 风格导航</strong>。</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>按键</th><th>作用</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>h</strong> <strong>l</strong></td
                ><td>向左、向右（横版布局）。</td></tr
              ><tr
                ><td><strong>j</strong> <strong>k</strong></td
                ><td
                  >竖版布局中向下、向上。横版布局中 <strong>j</strong> 向右，<strong>k</strong> 向左。</td
                ></tr
              ><tr
                ><td><strong>/</strong></td
                ><td>进入搜索框。</td></tr
              ><tr
                ><td><strong>x</strong> 或 <strong>d d</strong></td
                ><td>删除选中的记录。</td></tr
              ><tr
                ><td><strong>y</strong></td
                ><td><strong>复制置顶</strong>：复制这条记录并移到最前面。</td></tr
              ></tbody
            ></table
          ></div
        ><p
          >打开 <strong>默认进入插入模式</strong> 后，面板一打开就可以输入。按 <strong>Esc</strong> 回到普通模式，并保留已输入的文字。</p
        ></section
      ><section id="光标助手弹窗"
        ><h2><a href="#光标助手弹窗">光标助手弹窗</a></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>按键</th><th>作用</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>↑</strong> <strong>↓</strong> 或 <strong>⌃P</strong> <strong>⌃N</strong></td
                ><td>移动选择。</td></tr
              ><tr
                ><td><strong>j</strong> <strong>k</strong></td
                ><td>移动选择，需开启 Vim 模式。</td></tr
              ><tr
                ><td><strong>1</strong> 到 <strong>9</strong></td
                ><td>直接选择一条。</td></tr
              ><tr
                ><td><strong>Return</strong></td
                ><td>粘贴选中的记录。</td></tr
              ><tr
                ><td><strong>Esc</strong></td
                ><td>关闭弹窗。</td></tr
              ></tbody
            ></table
          ></div
        ></section
      ><section id="ai-聊天窗口"
        ><h2><a href="#ai-聊天窗口">AI 聊天窗口</a></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>按键</th><th>作用</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>Return</strong></td
                ><td>发送消息。<strong>⇧Return</strong> 换行。</td></tr
              ><tr
                ><td><strong>↑</strong></td
                ><td>在空的输入框中编辑上一条消息。</td></tr
              ><tr
                ><td><strong>⌘.</strong></td
                ><td>停止回复。</td></tr
              ><tr
                ><td><strong>⌘R</strong></td
                ><td>重新生成回复。</td></tr
              ><tr
                ><td><strong>⌘⇧C</strong></td
                ><td>复制最后一条回复。</td></tr
              ><tr
                ><td><strong>⌘Return</strong></td
                ><td>允许 AI 请求的操作。按 <strong>⌥⌘Return</strong> 可在此对话中始终允许。</td></tr
              ><tr
                ><td><strong>⌘N</strong></td
                ><td>开始新对话。</td></tr
              ><tr
                ><td><strong>⌃⌘S</strong></td
                ><td>显示或隐藏历史对话。</td></tr
              ><tr
                ><td><strong>⌘F</strong></td
                ><td
                  >搜索历史对话。使用 <strong>↑</strong> 和 <strong>↓</strong> 选择，按 <strong>Return</strong> 打开，按 <strong>⌘⌫</strong> 删除。</td
                ></tr
              ><tr
                ><td><strong>Page Up</strong> <strong>Page Down</strong></td
                ><td>滚动对话。</td></tr
              ><tr
                ><td><strong>Esc</strong></td
                ><td>拒绝请求、取消编辑或关闭窗口。</td></tr
              ><tr
                ><td><strong>⌘W</strong></td
                ><td>关闭窗口。</td></tr
              ></tbody
            ></table
          ></div
        ></section
      ><section id="搜索规则列表"
        ><h2><a href="#搜索规则列表">搜索规则列表</a></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>按键</th><th>作用</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>↑</strong> <strong>↓</strong></td
                ><td>在规则之间移动。</td></tr
              ><tr
                ><td><strong>1</strong> 到 <strong>0</strong></td
                ><td>按序号选择规则。</td></tr
              ><tr
                ><td><strong>Return</strong></td
                ><td>使用选中的规则。</td></tr
              ><tr
                ><td><strong>/</strong></td
                ><td>关闭列表并输入斜杠。</td></tr
              ><tr
                ><td><strong>Esc</strong></td
                ><td>关闭列表。</td></tr
              ></tbody
            ></table
          ></div
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/zh-cn/docs/automation/ai-assistant"><span>上一页</span>AI 助手</a
        ><a class="deck-docs-next" href="/zh-cn/docs/reference/search-syntax"
          ><span>下一页</span>搜索语法</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#全局快捷键" data-spy="全局快捷键">全局快捷键</a><a href="#面板内" data-spy="面板内">面板内</a
      ><a href="#队列模式" data-spy="队列模式">队列模式</a><a href="#vim-模式" data-spy="vim-模式">Vim 模式</a
      ><a href="#光标助手弹窗" data-spy="光标助手弹窗">光标助手弹窗</a
      ><a href="#ai-聊天窗口" data-spy="ai-聊天窗口">AI 聊天窗口</a
      ><a href="#搜索规则列表" data-spy="搜索规则列表">搜索规则列表</a></span
    ></aside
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
  "/zh-cn/docs/reference/search-syntax": {
    locale: "zh",
    title: "搜索语法 — 文档 — ZedLike",
    description: "所有搜索规则、取值和组合方式，以及正则表达式。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2
        ><a href="/zh-cn/docs">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a
        ></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2
        ><a href="/zh-cn/docs/guides/history">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search">搜索</a
        ><a href="/zh-cn/docs/guides/paste">粘贴</a
        ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a
        ></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2
        ><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a
        ><a href="/zh-cn/docs/automation/mcp">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a
        ></div
      ><div class="deck-docs-group"
        ><h2>参考</h2
        ><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax" aria-current="page">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a
        ></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary
        ><span>文档目录</span
        ><span class="deck-docs-current">搜索语法</span
        ></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2
          ><a href="/zh-cn/docs">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a
          ></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2
          ><a href="/zh-cn/docs/guides/history">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search">搜索</a
          ><a href="/zh-cn/docs/guides/paste">粘贴</a
          ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a
          ></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2
          ><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a
          ><a href="/zh-cn/docs/automation/mcp">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a
          ></div
        ><div class="deck-docs-group"
          ><h2>参考</h2
          ><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax" aria-current="page">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting">疑难解答</a
          ></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>搜索语法</h1
      ><p>所有搜索规则、取值和组合方式，以及正则表达式。</p
      ></header
    ><div class="deck-docs-body"
      ><section id="输入规则"
        ><h2
          ><a href="#输入规则">输入规则</a
          ></h2
        ><ol
          ><li>在搜索框的开头或空格之后输入 <code>/</code>，规则列表会打开。</li
          ><li>用方向键和 <strong>Return</strong> 选择规则，或按规则的序号。</li
          ><li>输入值。</li
          ><li>按空格键结束这条规则。</li
          ><li>输入关键词，或再按 <code>/</code> 添加另一条规则。</li
          ></ol
        ><p>规则在输入框里显示为带颜色的标签。按 <strong>⌫</strong> 可以整条删除。规则列表打开时，再按一次 <code>/</code> 可以输入斜杠本身。</p
        ><p>规则和关键词可以一起使用。<code>app:Xcode lang:swift error</code> 会找出来自 Xcode、含有「error」的 Swift 文本。</p
        ></section
      ><section id="规则"
        ><h2
          ><a href="#规则">规则</a
          ></h2
        ><p>每条规则都有以 <code>-</code> 开头的排除形式。</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>规则</th
                ><th>排除</th
                ><th>筛选依据</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>app:</code
                  ></td
                ><td
                  ><code>-app:</code
                  ></td
                ><td>记录来源的应用。</td
                ></tr
              ><tr
                ><td
                  ><code>date:</code
                  ></td
                ><td
                  ><code>-date:</code
                  ></td
                ><td>复制的时间。</td
                ></tr
              ><tr
                ><td
                  ><code>type:</code
                  ></td
                ><td
                  ><code>-type:</code
                  ></td
                ><td>记录的类型。</td
                ></tr
              ><tr
                ><td
                  ><code>lang:</code
                  ></td
                ><td
                  ><code>-lang:</code
                  ></td
                ><td>代码语言。</td
                ></tr
              ><tr
                ><td
                  ><code>len:</code
                  ></td
                ><td
                  ><code>-len:</code
                  ></td
                ><td>文本长度。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><h3>app</h3
        ><p>应用名称，不区分大小写，写出名称的一部分即可。多个应用用 <code>+</code> 连接，名称里有空格时加引号。</p
        ><pre tabindex="0"
          ><code>app:Safari
app:Safari+Chrome
app:"Google Chrome"
-app:Terminal</code
          ></pre
        ><h3>date</h3
        ><p>一个日期或一段时间。多个条件用 <code>+</code> 连接。</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>取值</th
                ><th>含义</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>2026-02-24</code
                  ></td
                ><td>那一天。也支持 <code>YY-MM-DD</code>、<code>YYYY/MM/DD</code> 和 <code>YYYY.MM.DD</code>。</td
                ></tr
              ><tr
                ><td
                  ><code>today</code>、<code>yesterday</code
                  ></td
                ><td>今天、昨天。</td
                ></tr
              ><tr
                ><td
                  ><code>this week</code>、<code>last week</code
                  ></td
                ><td>本周、上周（自然周）。</td
                ></tr
              ><tr
                ><td
                  ><code>this month</code>、<code>last month</code
                  ></td
                ><td>本月、上月（自然月）。</td
                ></tr
              ><tr
                ><td
                  ><code>this year</code>、<code>last year</code
                  ></td
                ><td>今年、去年（自然年）。</td
                ></tr
              ><tr
                ><td
                  ><code>last 7 days</code>、<code>last 2 weeks</code
                  ></td
                ><td>从现在往前数的最近几天或几周。</td
                ></tr
              ></tbody
            ></table
          ></div
        ><pre tabindex="0"
          ><code>date:today
date:last week
date:today+yesterday
-date:2026-02-24</code
          ></pre
        ><h3>type</h3
        ><p
          ><code>image</code>、<code>code</code>、<code>text</code>、<code>url</code>、<code>file</code>、<code>color</code>、<code>lan</code> 中的一个或多个，用 <code>+</code> 或 <code>|</code> 连接。</p
        ><ul
          ><li
            ><code>text</code> 包含富文本。</li
          ><li
            ><code>lan</code> 表示通过 <a href="/zh-cn/docs/guides/lan-sharing">局域网共享</a> 从其他设备收到的记录。</li
          ></ul
        ><pre tabindex="0"
          ><code>type:image
type:image+code
-type:file</code
          ></pre
        ><h3>lang</h3
        ><p>代码语言，不区分大小写。多个语言用 <code>+</code> 或 <code>|</code> 连接。</p
        ><p>可用的值：<code>swift</code>、<code>python</code>（<code>py</code>）、<code>javascript</code>（<code>js</code>）、<code>typescript</code>（<code>ts</code>）、<code>java</code>、<code>c#</code>（<code>csharp</code>）、<code>c++</code>（<code>cpp</code>）、<code>go</code>、<code>rust</code>、<code>ruby</code>（<code>rb</code>）、<code>php</code>、<code>html</code>、<code>css</code>、<code>sql</code>、<code>shell</code>（<code>bash</code>、<code>zsh</code>、<code>sh</code>）、<code>json</code>、<code>xml</code>、<code>yaml</code>（<code>yml</code>）、<code>markdown</code>（<code>md</code>），以及代表其他语言代码的 <code>code</code>。</p
        ><pre tabindex="0"
          ><code>lang:swift
lang:swift+python
-lang:json</code
          ></pre
        ><h3>len</h3
        ><p>文本的长度，以字符计。以 <code>&lt;</code>、<code>&gt;</code> 或 <code>=</code> 开头；只写数字表示相等。只筛选文本，其他类型仍会显示，但排在后面。<code>size:</code> 的用法相同。</p
        ><pre tabindex="0"
          ><code>len:&lt;100
len:&gt;1000
-len:&lt;20</code
          ></pre
        ></section
      ><section id="正则表达式"
        ><h2
          ><a href="#正则表达式">正则表达式</a
          ></h2
        ><p>把表达式放在两个斜杠之间，就会按正则表达式搜索。搜索区分大小写。</p
        ><pre tabindex="0"
          ><code>/\\d{4}-\\d{2}-\\d{2}/
/^https?:\\/\\//
/(foo|bar)_\\w+/</code
          ></pre
        ><p>正则表达式会搜索每条记录的文本，历史记录很多时可能需要一点时间。无效的表达式不会返回结果。</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html">在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/zh-cn/docs/reference/keyboard-shortcuts"
          ><span>上一页</span>键盘快捷键</a
        ><a class="deck-docs-next" href="/zh-cn/docs/reference/troubleshooting"
          ><span>下一页</span>疑难解答</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#输入规则" data-spy="输入规则">输入规则</a
      ><a href="#规则" data-spy="规则">规则</a
      ><a href="#正则表达式" data-spy="正则表达式">正则表达式</a
      ></span
    ></aside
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
  "/zh-cn/docs/reference/troubleshooting": {
    locale: "zh",
    title: "疑难解答 — 文档 — ZedLike",
    description: "粘贴、快捷键、记录、搜索和连接方面常见问题的解决办法。",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="文档目录"
      ><div class="deck-docs-group"
        ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
        ><a href="/zh-cn/docs/get-started/installation">安装</a
        ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
        ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
      ><div class="deck-docs-group"
        ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
        ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
        ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
        ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
        ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
      ><div class="deck-docs-group"
        ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
        ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
        ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
        ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
      ><div class="deck-docs-group"
        ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
        ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
        ><a href="/zh-cn/docs/reference/troubleshooting" aria-current="page">疑难解答</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>文档目录</span><span class="deck-docs-current">疑难解答</span></summary
      ><nav class="deck-docs-nav" aria-label="文档目录"
        ><div class="deck-docs-group"
          ><h2>入门</h2><a href="/zh-cn/docs">ZedLike 使用指南</a
          ><a href="/zh-cn/docs/get-started/installation">安装</a
          ><a href="/zh-cn/docs/get-started/quick-start">快速上手</a
          ><a href="/zh-cn/docs/get-started/migrate">从其他应用迁移</a></div
        ><div class="deck-docs-group"
          ><h2>使用指南</h2><a href="/zh-cn/docs/guides/history">历史记录与整理</a
          ><a href="/zh-cn/docs/guides/search">搜索</a><a href="/zh-cn/docs/guides/paste">粘贴</a
          ><a href="/zh-cn/docs/guides/previews">预览与智能识别</a
          ><a href="/zh-cn/docs/guides/privacy">隐私与安全</a
          ><a href="/zh-cn/docs/guides/lan-sharing">在 Mac 之间共享</a></div
        ><div class="deck-docs-group"
          ><h2>自动化</h2><a href="/zh-cn/docs/automation/smart-rules">智能规则与脚本插件</a
          ><a href="/zh-cn/docs/automation/shortcuts">Siri 与快捷指令</a
          ><a href="/zh-cn/docs/automation/cli">deckclip 命令行</a><a href="/zh-cn/docs/automation/mcp">MCP</a
          ><a href="/zh-cn/docs/automation/ai-assistant">AI 助手</a></div
        ><div class="deck-docs-group"
          ><h2>参考</h2><a href="/zh-cn/docs/reference/keyboard-shortcuts">键盘快捷键</a
          ><a href="/zh-cn/docs/reference/search-syntax">搜索语法</a
          ><a href="/zh-cn/docs/reference/troubleshooting" aria-current="page">疑难解答</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>疑难解答</h1><p>粘贴、快捷键、记录、搜索和连接方面常见问题的解决办法。</p></header
    ><div class="deck-docs-body"
      ><section id="粘贴时只复制了内容"
        ><h2><a href="#粘贴时只复制了内容">粘贴时只复制了内容</a></h2
        ><p
          >如果 ZedLike 只复制而不粘贴，说明辅助功能权限（macOS 27 上为 <strong>设备控制和数据访问</strong>）缺失或已失效。</p
        ><ol
          ><li>打开 <strong>设置 › 通用</strong>，查看 <strong>权限</strong>。</li
          ><li>如果显示 <strong>打开设置</strong> 按钮，点击它，然后将 <strong>ZedLike</strong> 拖到列表中。</li
          ><li
            >如果列表里的 ZedLike 已经打开，选中它，点击 <strong>−</strong>，再点击 <strong>+</strong> 重新添加。更新之后常常需要这样做。</li
          ></ol
        ><p>还要确认 <strong>设置 › 通用</strong> 中的 <strong>连按以粘贴</strong> 已打开。</p></section
      ><section id="快捷键没有反应"
        ><h2><a href="#快捷键没有反应">快捷键没有反应</a></h2
        ><ul
          ><li>其他应用可能占用了同一组按键。请在 <strong>设置 › 快捷键</strong> 中换一个快捷键。</li
          ><li
            >双击 <strong>⌥</strong> 或 <strong>⌘</strong>、模拟键盘输入粘贴和光标助手都需要辅助功能权限。</li
          ><li
            ><strong>⌘1</strong> 到 <strong>⌘9</strong> 和 <strong>Return</strong> 在焦点位于列表时有效。如果你刚在搜索框里输入，请先按一次 <strong>Return</strong>。</li
          ><li>光标助手和双击修饰键快捷键默认关闭，请在设置里打开。</li
          ><li>录制新快捷键时，旧的快捷键会暂时停用。</li></ul
        ></section
      ><section id="升级后出现钥匙串提示"
        ><h2><a href="#升级后出现钥匙串提示">升级后出现钥匙串提示</a></h2
        ><p
          >从 1.4.5 或更早版本升级后，macOS 可能会请求访问钥匙串。输入登录密码并选择 <strong>始终允许</strong
          >。如果拒绝，加密的历史记录会暂时无法读取，直到你允许访问为止，数据不会丢失。</p
        ></section
      ><section id="什么都没有被记录"
        ><h2><a href="#什么都没有被记录">什么都没有被记录</a></h2
        ><ul
          ><li>记录可能处于暂停状态。右键点击菜单栏图标，选择 <strong>恢复记录</strong>。</li
          ><li>你复制内容的应用可能在忽略应用列表里。</li
          ><li>相关隐私选项开启时，ZedLike 会跳过它认为敏感的内容，例如银行卡号和密码。</li></ul
        ><p>忽略应用列表和隐私选项见 <a href="/zh-cn/docs/guides/privacy">隐私与安全</a>。</p></section
      ><section id="搜索没有结果"
        ><h2><a href="#搜索没有结果">搜索没有结果</a></h2
        ><ul
          ><li
            >检查 <strong>设置 › 通用</strong> 中的 <strong>搜索模式</strong>。<strong>精确匹配</strong> 按字面匹配，输错一个字就找不到；<strong>关键词</strong> 容许拼写错误。</li
          ><li><strong>混合搜索</strong> 只分析最近的记录。较早的记录仍能按关键词匹配，但不能按含义匹配。</li
          ><li
            >放在斜杠之间的搜索是正则表达式，并且区分大小写，<code>/Error/</code> 不会匹配 <code>error</code>。</li
          ><li>某个分类标签或搜索规则可能缩小了范围。选择 <strong>全部</strong>，并删除规则。</li></ul
        ><p
          >详见 <a href="/zh-cn/docs/guides/search">搜索</a> 和 <a href="/zh-cn/docs/reference/search-syntax">搜索语法</a>。</p
        ></section
      ><section id="局域网共享里看不到其他设备"
        ><h2><a href="#局域网共享里看不到其他设备">局域网共享里看不到其他设备</a></h2
        ><p
          >两台 Mac 都需要打开局域网共享，并且在同一网络中。详见 <a href="/zh-cn/docs/guides/lan-sharing">局域网共享</a>，其中也介绍了如何通过 IP 地址连接。</p
        ></section
      ><section id="deckclip-无法连接"
        ><h2><a href="#deckclip-无法连接">deckclip 无法连接</a></h2
        ><p
          >ZedLike 必须正在运行，并且 <strong>设置 › ZedLike CLI</strong> 中的 <strong>启用 ZedLike CLI</strong> 必须打开。运行 <code>deckclip health</code> 测试连接。详见 <a href="/zh-cn/docs/automation/cli">deckclip 命令行</a>。</p
        ></section
      ><section id="报告问题"
        ><h2><a href="#报告问题">报告问题</a></h2
        ><p
          >在 <a href="/assets/components/zedlike-template.html" rel="noopener"
            >GitHub/issues</a
          > 提交 issue，或在 <a href="/feedback" rel="noopener">ZedLike 反馈页</a> 反馈。也可以在菜单栏菜单中选择 <strong>反馈意见</strong>。请附上 macOS 版本、ZedLike 版本和复现问题的步骤。</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >在 GitHub 上编辑此页<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/zh-cn/docs/reference/search-syntax"><span>上一页</span>搜索语法</a></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="本页目录"
    ><h2>本页目录</h2
    ><span class="deck-docs-toc-list"
      ><a href="#粘贴时只复制了内容" data-spy="粘贴时只复制了内容">粘贴时只复制了内容</a
      ><a href="#快捷键没有反应" data-spy="快捷键没有反应">快捷键没有反应</a
      ><a href="#升级后出现钥匙串提示" data-spy="升级后出现钥匙串提示">升级后出现钥匙串提示</a
      ><a href="#什么都没有被记录" data-spy="什么都没有被记录">什么都没有被记录</a
      ><a href="#搜索没有结果" data-spy="搜索没有结果">搜索没有结果</a
      ><a href="#局域网共享里看不到其他设备" data-spy="局域网共享里看不到其他设备"
        >局域网共享里看不到其他设备</a
      ><a href="#deckclip-无法连接" data-spy="deckclip-无法连接">deckclip 无法连接</a
      ><a href="#报告问题" data-spy="报告问题">报告问题</a></span
    ></aside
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
