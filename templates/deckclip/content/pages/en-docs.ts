// Page markup captured from Deck. Keep links, content, and responsive styling together.
// English documentation

import type { DeckPage } from "../../components/deck-content"

const pages: Record<string, DeckPage> = {
  "/docs": {
    locale: "en",
    title: "Docs — ZedLike",
    description: "What ZedLike is and where to find each part of this guide.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2><a href="/docs" aria-current="page">ZedLike user guide</a
        ><a href="/docs/get-started/installation">Installation</a
        ><a href="/docs/get-started/quick-start">Quick start</a
        ><a href="/docs/get-started/migrate">Migrate from another app</a></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
        ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
        ><a href="/docs/guides/previews">Previews and smart detection</a
        ><a href="/docs/guides/privacy">Privacy and security</a
        ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
        ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
        ><a href="/docs/automation/ai-assistant">AI assistant</a></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax">Search syntax</a
        ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>Documentation</span><span class="deck-docs-current">ZedLike user guide</span></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2><a href="/docs" aria-current="page">ZedLike user guide</a
          ><a href="/docs/get-started/installation">Installation</a
          ><a href="/docs/get-started/quick-start">Quick start</a
          ><a href="/docs/get-started/migrate">Migrate from another app</a></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
          ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
          ><a href="/docs/guides/previews">Previews and smart detection</a
          ><a href="/docs/guides/privacy">Privacy and security</a
          ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
          ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
          ><a href="/docs/automation/ai-assistant">AI assistant</a></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax">Search syntax</a
          ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>ZedLike user guide</h1><p>What ZedLike is and where to find each part of this guide.</p></header
    ><div class="deck-docs-body"
      ><p
        >ZedLike is a clipboard manager for macOS. It records what you copy, lets you search the history, and pastes any item into the app you were using.</p
      ><p>This guide covers installing ZedLike, everyday use, automation, and reference tables.</p
      ><section id="get-started"
        ><h2><a href="#get-started">Get started</a></h2
        ><ul
          ><li
            ><a href="/docs/get-started/installation">Installation</a>: requirements, permissions, updates, and uninstalling.</li
          ><li
            ><a href="/docs/get-started/quick-start">Quick start</a>: copy, search, and paste in a few minutes.</li
          ><li
            ><a href="/docs/get-started/migrate">Migrate from another app</a>: import history from other clipboard apps and back up ZedLike's history.</li
          ></ul
        ></section
      ><section id="guides"
        ><h2><a href="#guides">Guides</a></h2
        ><ul
          ><li
            ><a href="/docs/guides/history">History and organization</a>: what ZedLike records, tags, retention, storage, and export.</li
          ><li
            ><a href="/docs/guides/search">Search</a>: search modes, regular expressions, and search rules.</li
          ><li
            ><a href="/docs/guides/paste">Paste</a>: plain text, quick paste, queue mode, paste by typing, and Cursor Assistant.</li
          ><li
            ><a href="/docs/guides/previews">Previews and smart detection</a>: previews, OCR, calculations, links, and code.</li
          ><li
            ><a href="/docs/guides/privacy">Privacy and security</a>: what ZedLike skips and how it protects your history.</li
          ><li
            ><a href="/docs/guides/lan-sharing">Share between Macs</a>: send items to other Macs on your network.</li
          ></ul
        ></section
      ><section id="automation"
        ><h2><a href="#automation">Automation</a></h2
        ><ul
          ><li
            ><a href="/docs/automation/smart-rules">Smart rules and script plugins</a>: act on items as you copy them.</li
          ><li><a href="/docs/automation/shortcuts">Siri and Shortcuts</a>: use ZedLike in the Shortcuts app.</li
          ><li
            ><a href="/docs/automation/cli">The deckclip command line</a>: control ZedLike from the terminal.</li
          ><li><a href="/docs/automation/mcp">MCP</a>: connect ZedLike to MCP clients.</li
          ><li
            ><a href="/docs/automation/ai-assistant">AI assistant</a>: chat with an AI that can search your history.</li
          ></ul
        ></section
      ><section id="reference"
        ><h2><a href="#reference">Reference</a></h2
        ><ul
          ><li
            ><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a>: every default shortcut.</li
          ><li
            ><a href="/docs/reference/search-syntax">Search syntax</a>: search rules and regular expressions.</li
          ><li
            ><a href="/docs/reference/troubleshooting">Troubleshooting</a>: common problems and fixes.</li
          ></ul
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a class="deck-docs-edit" href="/assets/components/zedlike-template.html"
        >Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a class="deck-docs-next" href="/docs/get-started/installation"
          ><span>Next</span>Installation</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#get-started" data-spy="get-started">Get started</a
      ><a href="#guides" data-spy="guides">Guides</a><a href="#automation" data-spy="automation">Automation</a
      ><a href="#reference" data-spy="reference">Reference</a></span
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
  "/docs/automation/ai-assistant": {
    locale: "en",
    title: "AI assistant — Docs — ZedLike",
    description: "Chat with an AI that can search your clipboard history, and choose its account and model.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2
        ><a href="/docs">ZedLike user guide</a
        ><a href="/docs/get-started/installation">Installation</a
        ><a href="/docs/get-started/quick-start">Quick start</a
        ><a href="/docs/get-started/migrate">Migrate from another app</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2
        ><a href="/docs/guides/history">History and organization</a
        ><a href="/docs/guides/search">Search</a
        ><a href="/docs/guides/paste">Paste</a
        ><a href="/docs/guides/previews">Previews and smart detection</a
        ><a href="/docs/guides/privacy">Privacy and security</a
        ><a href="/docs/guides/lan-sharing">Share between Macs</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2
        ><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
        ><a href="/docs/automation/cli">The deckclip command line</a
        ><a href="/docs/automation/mcp">MCP</a
        ><a href="/docs/automation/ai-assistant" aria-current="page">AI assistant</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2
        ><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax">Search syntax</a
        ><a href="/docs/reference/troubleshooting">Troubleshooting</a
        ></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary
        ><span>Documentation</span
        ><span class="deck-docs-current">AI assistant</span
        ></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2
          ><a href="/docs">ZedLike user guide</a
          ><a href="/docs/get-started/installation">Installation</a
          ><a href="/docs/get-started/quick-start">Quick start</a
          ><a href="/docs/get-started/migrate">Migrate from another app</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2
          ><a href="/docs/guides/history">History and organization</a
          ><a href="/docs/guides/search">Search</a
          ><a href="/docs/guides/paste">Paste</a
          ><a href="/docs/guides/previews">Previews and smart detection</a
          ><a href="/docs/guides/privacy">Privacy and security</a
          ><a href="/docs/guides/lan-sharing">Share between Macs</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2
          ><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
          ><a href="/docs/automation/cli">The deckclip command line</a
          ><a href="/docs/automation/mcp">MCP</a
          ><a href="/docs/automation/ai-assistant" aria-current="page">AI assistant</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2
          ><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax">Search syntax</a
          ><a href="/docs/reference/troubleshooting">Troubleshooting</a
          ></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>AI assistant</h1
      ><p>Chat with an AI that can search your clipboard history, and choose its account and model.</p
      ></header
    ><div class="deck-docs-body"
      ><p>Chat with AI in a window of its own. The AI can search your clipboard history, use tools and, with your permission, make changes in ZedLike.</p
      ><section id="add-an-account"
        ><h2
          ><a href="#add-an-account">Add an account</a
          ></h2
        ><aside data-alert="warning"
          ><strong>Warning</strong
          ><p>When you use AI, your messages, attachments and the clipboard items the AI reads are sent to the provider's servers. They may contain personal information. Before you add an account, <a href="#check-the-providers-data-policy">check the provider's data policy</a>.</p
          ></aside
        ><p>Open <strong>Settings › AI Assistant</strong>, then select <strong>Add Account</strong> under <strong>Accounts</strong>. You can add one account of each kind. ZedLike uses the first account you add for chats.</p
        ><p>You can also run <code>deckclip login</code> in a terminal. ZedLike and the <a href="/docs/automation/cli">command line</a> share accounts, models and chats.</p
        ><h3>Check the provider's data policy</h3
        ><p>ZedLike can't control what a provider does with the content it receives. Before you add an account, read the provider's privacy and data retention policies carefully, and check the following:</p
        ><ul
          ><li
            ><strong>Data retention</strong>: What the provider keeps, for how long, and who can access it.</li
          ><li
            ><strong>Data use</strong>: Whether the provider uses your content for anything other than the response, or shares it with third parties.</li
          ><li
            ><strong>Model training</strong>: Whether the provider trains models on your content. If there is a setting for this, make sure that it is off. Otherwise, your clipboard items and personal information may be used for training.</li
          ></ul
        ><p>If a provider doesn't clearly explain how it handles your data, don't add it. Third-party services that forward requests also receive your content, so check them as well.</p
        ><p>A provider's subscription and its API may have different policies, so check the one you use. Policies can also change, so review them from time to time.</p
        ><p>If you don't want content to leave your Mac, use a model that runs <a href="#on-this-mac">on this Mac</a>.</p
        ><h3>Subscriptions</h3
        ><p>Use an AI subscription you already have.</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Account</th
                ><th>How to sign in</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>Claude</strong
                  ></td
                ><td>With Claude Code.</td
                ></tr
              ><tr
                ><td
                  ><strong>ChatGPT</strong
                  ></td
                ><td>In your browser. ZedLike doesn't store your password.</td
                ></tr
              ><tr
                ><td
                  ><strong>Cursor</strong
                  ></td
                ><td>With Cursor CLI.</td
                ></tr
              ><tr
                ><td
                  ><strong>Gemini</strong
                  ></td
                ><td>With Antigravity CLI and a Google AI subscription.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>Claude, Cursor and Gemini require a command-line tool that is installed and signed in:</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Tool</th
                ><th>Sign-in command</th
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
        ><p>To install them, in the same order:</p
        ><pre tabindex="0"
          ><code>curl -fsSL https://claude.ai/install.sh | bash
curl -fsSL https://cursor.com/install | bash
curl -fsSL https://antigravity.google/cli/install.sh | bash</code
          ></pre
        ><ul
          ><li>If an account shows "Claude Code is not installed" or the name of another tool, select <strong>Install</strong>. ZedLike runs the install command in Terminal.</li
          ><li>If an account shows "Finish signing in from Terminal", sign in from the Terminal window that opens. ZedLike waits up to ten minutes. To stop waiting, select <strong>Cancel</strong>.</li
          ><li>To sign in again, choose <strong>Sign In in Terminal</strong> from the account's menu.</li
          ></ul
        ><p>ZedLike runs these tools in an empty folder, without the API keys in your environment. They can use only what ZedLike provides, not their own file, command and web features.</p
        ><h3>API keys</h3
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Account</th
                ><th>What to enter</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>Anthropic API</strong
                  ></td
                ><td>An API key. To use an Anthropic-compatible service, change the <strong>API Address</strong>.</td
                ></tr
              ><tr
                ><td
                  ><strong>OpenAI API</strong
                  ></td
                ><td>An API key. To connect through a proxy, change the <strong>API Address</strong>.</td
                ></tr
              ><tr
                ><td
                  ><strong>OpenRouter</strong
                  ></td
                ><td>An API key.</td
                ></tr
              ><tr
                ><td
                  ><strong>OpenAI-Compatible API</strong
                  ></td
                ><td>The <strong>API Address</strong> and an API key of the service. For services such as DeepSeek, Groq or Together, beside the OpenAI API.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>API keys are stored in the keychain.</p
        ><h3>On this Mac</h3
        ><p>Choose <strong>Ollama</strong>, <strong>LM Studio</strong> or <strong>Other OpenAI-compatible service</strong>, then check the <strong>API Address</strong>. Requests go to the address you enter. Enter an API key only if the server requires one. If the account shows "Can't Connect", make sure that the server is running, then select <strong>Retry</strong>.</p
        ><h3>Manage an account</h3
        ><p>Open the account's menu, then choose:</p
        ><ul
          ><li
            ><strong>Reload</strong>: Check the sign-in and update the list of models.</li
          ><li
            ><strong>Edit</strong>: Change the API key or local server.</li
          ><li
            ><strong>Sign In in Terminal</strong>: Sign in to Claude, Cursor or Gemini again.</li
          ><li
            ><strong>Sign Out</strong> or <strong>Remove</strong>: Remove the account from ZedLike. API keys are deleted from the keychain. The command-line tools for Claude, Cursor and Gemini stay signed in.</li
          ></ul
        ></section
      ><section id="choose-the-default-model"
        ><h2
          ><a href="#choose-the-default-model">Choose the default model</a
          ></h2
        ><p>After you add an account, you can change these settings under <strong>Default Model</strong>:</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Setting</th
                ><th>Used for</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>Chat</strong
                  ></td
                ><td>Chats in the chat window and on the command line.</td
                ></tr
              ><tr
                ><td
                  ><strong>Smart Rules</strong
                  ></td
                ><td>AI actions in smart rules. Choose <strong>Same as Chat</strong> to use the chat model.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>Some models support effort levels. Choose <strong>Auto</strong> or another level from the menu next to the model.</p
        ></section
      ><section id="check-subscription-usage"
        ><h2
          ><a href="#check-subscription-usage">Check subscription usage</a
          ></h2
        ><p>The ring next to a Claude, ChatGPT or Gemini account shows how much of the subscription is used. It turns red when you reach a limit. Select the ring to see the usage and reset time of each limit.</p
        ></section
      ><section id="chat"
        ><h2
          ><a href="#chat">Chat</a
          ></h2
        ><p>Press <strong>⌥⇧Space</strong> to open the chat window. To change the shortcut, open <strong>Settings › AI Assistant</strong> and record a new one under <strong>Shortcuts</strong>. To ask about an item, right-click it in the panel, then choose <strong>Ask AI</strong>.</p
        ><p>Drag the top of the window to move it, or drag an edge to resize it. Press <strong>Esc</strong> to close it. Responses continue in the background. If you open the window again after ten minutes, ZedLike starts a new chat. Previous chats stay in Chat History.</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Where</th
                ><th>What you can do</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>+</strong
                  ></td
                ><td>Attach files, folders or recently copied items, or show Chat History.</td
                ></tr
              ><tr
                ><td>Message field</td
                ><td>Paste or drop files, folders, images or long text. Text, PDF, Word and image files are supported. If the model doesn't support images, ZedLike sends the text in the image.</td
                ></tr
              ><tr
                ><td>Model name</td
                ><td>Change the model, effort and permissions, or check usage.</td
                ></tr
              ><tr
                ><td>Below a response</td
                ><td>Copy the response, paste it into another app, save it to clipboard history or regenerate it.</td
                ></tr
              ><tr
                ><td>Your messages</td
                ><td>Point at a message to copy or edit it. Sending it again replaces everything after it.</td
                ></tr
              ><tr
                ><td>Chat History</td
                ><td>Search, open, rename or delete chats. To restore a chat you just deleted, select <strong>Undo</strong>.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>For shortcuts, see <a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a>. Chats are stored only on your Mac.</p
        ><h3>Long chats</h3
        ><p>When a chat approaches the model's context limit, ZedLike summarizes earlier messages and keeps the most recent ones. You can still read all messages. To see how much context is used, select the model name, then choose <strong>Usage</strong>. On the command line, use <code>/compact</code> to summarize at any time.</p
        ><p>For Claude, Cursor and Gemini accounts, their command-line tools create the summary.</p
        ></section
      ><section id="what-the-ai-can-use"
        ><h2
          ><a href="#what-the-ai-can-use">What the AI can use</a
          ></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Content</th
                ><th>What the AI can do</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td>Clipboard history</td
                ><td>Search, read and count items, save text, set tags and titles, copy items, add items to the <a href="/docs/guides/paste">paste queue</a> and delete items.</td
                ></tr
              ><tr
                ><td>Template library and text transforms</td
                ><td>View and save templates, and convert text.</td
                ></tr
              ><tr
                ><td>Smart rules and script plugins</td
                ><td>View, create, change and delete them, and run plugins.</td
                ></tr
              ><tr
                ><td>Web</td
                ><td>Search the web and read webpages.</td
                ></tr
              ><tr
                ><td>Attached folders</td
                ><td>List, search and read the files in them.</td
                ></tr
              ><tr
                ><td>Memory</td
                ><td>Remember your preferences and habits, and use them in future chats.</td
                ></tr
              ><tr
                ><td>Work notes</td
                ><td>Keep encrypted notes about ongoing work, and pick them up in future chats.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>To stop saving and using memories or work notes, turn off <strong>Enable Memory</strong> or <strong>Enable Work Notes</strong> in <strong>Settings › AI Assistant</strong>.</p
        ><h3>Folders</h3
        ><p>After you attach a folder, the AI can search its text, PDF and Word documents, and read files and the text in images. It can't change files or access other folders. ZedLike skips hidden files, generated folders such as <code>node_modules</code> and <code>build</code>, and files that usually contain keys or passwords.</p
        ><h3>Scripts</h3
        ><p>To work with many items or files, the AI can run a script that completes several steps at once. Only the result is sent to the provider. To see the code, steps and result, select the script in the chat.</p
        ><p>Scripts can use only the content in the table above, and they follow the same permissions.</p
        ></section
      ><section id="what-asks-for-approval"
        ><h2
          ><a href="#what-asks-for-approval">What asks for approval</a
          ></h2
        ><p>You can change <strong>Permissions</strong> in <strong>Settings › AI Assistant</strong>:</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Permissions</th
                ><th>Description</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>Ask Every Time</strong
                  ></td
                ><td>Asks before making any change.</td
                ></tr
              ><tr
                ><td
                  ><strong>Auto</strong
                  ></td
                ><td>Asks only before actions that can't be undone. This is the default.</td
                ></tr
              ><tr
                ><td
                  ><strong>Always Allow</strong
                  ></td
                ><td>Performs all actions without asking.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>With <strong>Auto</strong>:</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Action</th
                ><th>Asks</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td>Search and read clipboard history or attached folders, convert text, search the web</td
                ><td>No</td
                ></tr
              ><tr
                ><td>Save text, set tags and titles, copy items, add to the paste queue, save templates</td
                ><td>No</td
                ></tr
              ><tr
                ><td>Save or delete memories and work notes</td
                ><td>No</td
                ></tr
              ><tr
                ><td>Open a webpage</td
                ><td>Only if the chat contains private content and the address didn't come from you, a search or something the AI read</td
                ></tr
              ><tr
                ><td>Create or change a script plugin</td
                ><td>Only if it replaces another plugin</td
                ></tr
              ><tr
                ><td>Run a script plugin</td
                ><td>Only if the plugin needs network access that isn't allowed yet</td
                ></tr
              ><tr
                ><td>Create or change a smart rule</td
                ><td>Only if the rule deletes or ignores items, uses AI or runs a plugin that uses the network</td
                ></tr
              ><tr
                ><td>Delete items, script plugins or smart rules</td
                ><td>Yes</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>When ZedLike asks, it shows what will change. You can allow the action once, always allow it in the chat, or deny it.</p
        ><aside data-alert="note"
          ><strong>Note</strong
          ><p>Webpages and clipboard items can contain instructions that mislead the AI. To protect private information, ZedLike checks an address before opening it.</p
          ></aside
        ><p>To use your clipboard history in other AI apps, see <a href="/docs/automation/mcp">MCP</a>. To process items automatically, see <a href="/docs/automation/smart-rules">Smart rules and script plugins</a>.</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html">Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/docs/automation/mcp"
          ><span>Previous</span>MCP</a
        ><a class="deck-docs-next" href="/docs/reference/keyboard-shortcuts"
          ><span>Next</span>Keyboard shortcuts</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#add-an-account" data-spy="add-an-account">Add an account</a
      ><a href="#choose-the-default-model" data-spy="choose-the-default-model">Choose the default model</a
      ><a href="#check-subscription-usage" data-spy="check-subscription-usage">Check subscription usage</a
      ><a href="#chat" data-spy="chat">Chat</a
      ><a href="#what-the-ai-can-use" data-spy="what-the-ai-can-use">What the AI can use</a
      ><a href="#what-asks-for-approval" data-spy="what-asks-for-approval">What asks for approval</a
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
  "/docs/automation/cli": {
    locale: "en",
    title: "The deckclip command line — Docs — ZedLike",
    description: "Chat with AI, search and change your clipboard history, and write scripts in the terminal.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2
        ><a href="/docs">ZedLike user guide</a
        ><a href="/docs/get-started/installation">Installation</a
        ><a href="/docs/get-started/quick-start">Quick start</a
        ><a href="/docs/get-started/migrate">Migrate from another app</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2
        ><a href="/docs/guides/history">History and organization</a
        ><a href="/docs/guides/search">Search</a
        ><a href="/docs/guides/paste">Paste</a
        ><a href="/docs/guides/previews">Previews and smart detection</a
        ><a href="/docs/guides/privacy">Privacy and security</a
        ><a href="/docs/guides/lan-sharing">Share between Macs</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2
        ><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
        ><a href="/docs/automation/cli" aria-current="page">The deckclip command line</a
        ><a href="/docs/automation/mcp">MCP</a
        ><a href="/docs/automation/ai-assistant">AI assistant</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2
        ><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax">Search syntax</a
        ><a href="/docs/reference/troubleshooting">Troubleshooting</a
        ></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary
        ><span>Documentation</span
        ><span class="deck-docs-current">The deckclip command line</span
        ></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2
          ><a href="/docs">ZedLike user guide</a
          ><a href="/docs/get-started/installation">Installation</a
          ><a href="/docs/get-started/quick-start">Quick start</a
          ><a href="/docs/get-started/migrate">Migrate from another app</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2
          ><a href="/docs/guides/history">History and organization</a
          ><a href="/docs/guides/search">Search</a
          ><a href="/docs/guides/paste">Paste</a
          ><a href="/docs/guides/previews">Previews and smart detection</a
          ><a href="/docs/guides/privacy">Privacy and security</a
          ><a href="/docs/guides/lan-sharing">Share between Macs</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2
          ><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
          ><a href="/docs/automation/cli" aria-current="page">The deckclip command line</a
          ><a href="/docs/automation/mcp">MCP</a
          ><a href="/docs/automation/ai-assistant">AI assistant</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2
          ><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax">Search syntax</a
          ><a href="/docs/reference/troubleshooting">Troubleshooting</a
          ></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>The deckclip command line</h1
      ><p>Chat with AI, search and change your clipboard history, and write scripts in the terminal.</p
      ></header
    ><div class="deck-docs-body"
      ><p>Use <code>deckclip</code> to access your clipboard history, chat with AI and use ZedLike in scripts. <code>deckclip</code> and ZedLike share accounts, models, permissions and chats.</p
      ><section id="install-and-enable"
        ><h2
          ><a href="#install-and-enable">Install and enable</a
          ></h2
        ><p
          ><code>deckclip</code> is installed with ZedLike. When you first open ZedLike, it is linked to <code>/usr/local/bin</code>, or to <code>~/.local/bin</code> if that location isn't writable.</p
        ><ol
          ><li>In ZedLike, open <strong>Settings › ZedLike CLI</strong>.</li
          ><li>Turn on <strong>Enable ZedLike CLI</strong>.</li
          ><li>Open a new terminal window, then run <code>deckclip</code>.</li
          ></ol
        ><p>ZedLike must be open while you use <code>deckclip</code>.</p
        ></section
      ><section id="get-started"
        ><h2
          ><a href="#get-started">Get started</a
          ></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Command</th
                ><th>Description</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>deckclip</code
                  ></td
                ><td>Start a chat.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip -p "Find my flight number"</code
                  ></td
                ><td>Ask a question and print the response.</td
                ></tr
              ><tr
                ><td>\`git diff \\</td
                ><td>deckclip -p "Write a commit message" --copy\`</td
                ><td>Send the output of a command to the AI and copy the response.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip search app:Safari invoice</code
                  ></td
                ><td>Search clipboard history.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip pick</code
                  ></td
                ><td>Choose an item and print it.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>To see all commands, run <code>deckclip -h</code>. To get help with a command, run <code>deckclip help &lt;command&gt;</code>. To check the connection to ZedLike, run <code>deckclip health</code>.</p
        ></section
      ><section id="chat"
        ><h2
          ><a href="#chat">Chat</a
          ></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Command</th
                ><th>Description</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>deckclip</code
                  ></td
                ><td>Start a new chat. You can enter the first message after the command: <code>deckclip "Explain this error"</code>.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip -c</code
                  ></td
                ><td>Resume the most recent chat.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip -r</code
                  ></td
                ><td>Choose a chat to resume from a list. To resume a specific chat, use <code>deckclip -r &lt;id&gt;</code>.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>A new chat shows suggestions and recent chats. Press <strong>↓</strong> to select one. While the AI responds, you can enter the next message. It is sent when the response is complete.</p
        ><h3>Write messages</h3
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Key</th
                ><th>Description</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>/</code
                  ></td
                ><td>Show commands. Press <strong>⌃P</strong> to show all actions.</td
                ></tr
              ><tr
                ><td
                  ><code>@</code
                  ></td
                ><td>Mention a clipboard item.</td
                ></tr
              ><tr
                ><td
                  ><code>!</code
                  ></td
                ><td>Run a command and attach its output.</td
                ></tr
              ><tr
                ><td
                  ><strong>⇧Return</strong>, <strong>⌥Return</strong> or <strong>⌃J</strong
                  ></td
                ><td>Start a new line. You can also type <code>\\</code>, then press <strong>Return</strong>.</td
                ></tr
              ><tr
                ><td
                  ><strong>↑</strong> and <strong>↓</strong
                  ></td
                ><td>Browse previous messages. Press <strong>⌃R</strong> to search them.</td
                ></tr
              ><tr
                ><td
                  ><strong>⌃V</strong
                  ></td
                ><td>Paste an image. You can also drag files and folders to the window.</td
                ></tr
              ><tr
                ><td
                  ><strong>⌃G</strong
                  ></td
                ><td>Write in the editor set by <code>VISUAL</code> or <code>EDITOR</code>.</td
                ></tr
              ><tr
                ><td
                  ><strong>⌃S</strong
                  ></td
                ><td>Set the message aside or restore it.</td
                ></tr
              ><tr
                ><td
                  ><strong>⇧Tab</strong
                  ></td
                ><td>Switch permissions.</td
                ></tr
              ><tr
                ><td
                  ><strong>Esc</strong
                  ></td
                ><td>Stop the response.</td
                ></tr
              ><tr
                ><td
                  ><strong>?</strong
                  ></td
                ><td>Show keyboard shortcuts.</td
                ></tr
              ><tr
                ><td
                  ><strong>⌃D</strong>, or <strong>⌃C</strong> twice</td
                ><td>Quit.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><h3>Browse a chat</h3
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Key</th
                ><th>Description</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>Page Up</strong> and <strong>Page Down</strong
                  ></td
                ><td>Scroll. Press <strong>⌥↑</strong> or <strong>⌥↓</strong> to go to the previous or next question.</td
                ></tr
              ><tr
                ><td
                  ><strong>Tab</strong
                  ></td
                ><td>Browse with the arrow keys. Press <strong>Return</strong> to expand a tool or edit a message, <strong>C</strong> to copy and <strong>Esc</strong> to go back.</td
                ></tr
              ><tr
                ><td
                  ><strong>⌃F</strong
                  ></td
                ><td>Find in the chat.</td
                ></tr
              ><tr
                ><td
                  ><strong>⌃O</strong
                  ></td
                ><td>Show or hide all details.</td
                ></tr
              ><tr
                ><td
                  ><strong>Esc</strong> twice</td
                ><td>Edit and resend a message.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>You can also scroll with the mouse, click a tool to show its details, and drag to copy text. To use the terminal's own selection, hold <strong>⌥</strong> or <strong>⇧</strong> while dragging.</p
        ><p>When the AI asks for approval, press <strong>1</strong> to allow the action, <strong>2</strong> to always allow it in the chat, <strong>3</strong> to deny it and give feedback, or <strong>Esc</strong> to deny it.</p
        ><h3>Commands</h3
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Command</th
                ><th>Description</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>/new</code
                  ></td
                ><td>Start a new chat.</td
                ></tr
              ><tr
                ><td
                  ><code>/resume</code
                  ></td
                ><td>Resume a previous chat.</td
                ></tr
              ><tr
                ><td
                  ><code>/model [name]</code
                  ></td
                ><td>Change the model and effort.</td
                ></tr
              ><tr
                ><td
                  ><code>/permissions</code
                  ></td
                ><td>Change permissions. See <a href="/docs/automation/ai-assistant#what-asks-for-approval">What asks for approval</a>.</td
                ></tr
              ><tr
                ><td
                  ><code>/compact [focus]</code
                  ></td
                ><td>Summarize the chat to free up context.</td
                ></tr
              ><tr
                ><td
                  ><code>/copy</code
                  ></td
                ><td>Copy the last response.</td
                ></tr
              ><tr
                ><td
                  ><code>/retry</code
                  ></td
                ><td>Regenerate the last response.</td
                ></tr
              ><tr
                ><td
                  ><code>/edit</code
                  ></td
                ><td>Edit and resend a message.</td
                ></tr
              ><tr
                ><td
                  ><code>/find</code
                  ></td
                ><td>Find in the chat.</td
                ></tr
              ><tr
                ><td
                  ><code>/details</code
                  ></td
                ><td>Show or hide all details.</td
                ></tr
              ><tr
                ><td
                  ><code>/attach [path]</code
                  ></td
                ><td>Attach a file or folder.</td
                ></tr
              ><tr
                ><td
                  ><code>/paste</code
                  ></td
                ><td>Attach clipboard content.</td
                ></tr
              ><tr
                ><td
                  ><code>/editor</code
                  ></td
                ><td>Write in an editor.</td
                ></tr
              ><tr
                ><td
                  ><code>/export [file]</code
                  ></td
                ><td>Export the chat as Markdown.</td
                ></tr
              ><tr
                ><td
                  ><code>/rename [title]</code
                  ></td
                ><td>Rename the chat.</td
                ></tr
              ><tr
                ><td
                  ><code>/usage</code
                  ></td
                ><td>Show subscription usage.</td
                ></tr
              ><tr
                ><td
                  ><code>/login</code
                  ></td
                ><td>Manage AI accounts.</td
                ></tr
              ><tr
                ><td
                  ><code>/sound</code
                  ></td
                ><td>Turn the completion sound on or off.</td
                ></tr
              ><tr
                ><td
                  ><code>/help</code
                  ></td
                ><td>Show keyboard shortcuts.</td
                ></tr
              ><tr
                ><td
                  ><code>/quit</code
                  ></td
                ><td>Quit.</td
                ></tr
              ></tbody
            ></table
          ></div
        ></section
      ><section id="ask-a-single-question"
        ><h2
          ><a href="#ask-a-single-question">Ask a single question</a
          ></h2
        ><p>Use <code>-p</code> to print the response and exit. Piped input is added to the question.</p
        ><pre tabindex="0"
          ><code>cat error.log | deckclip -p "Explain this error"
deckclip -c -p "Suggest a fix"</code
          ></pre
        ><p>These options work with <code>-p</code>. Except for the last four rows, they also work with chats.</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Option</th
                ><th>Description</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>-m &lt;model&gt;</code
                  ></td
                ><td>Model to use: ID or part of its name. The default model doesn't change.</td
                ></tr
              ><tr
                ><td
                  ><code>-e &lt;effort&gt;</code
                  ></td
                ><td>Effort level, such as <code>low</code>, <code>high</code> or <code>auto</code>.</td
                ></tr
              ><tr
                ><td
                  ><code>--permissions &lt;mode&gt;</code
                  ></td
                ><td>Permissions: <code>ask</code>, <code>auto</code> or <code>full</code>. <code>-y</code> is the same as <code>full</code>.</td
                ></tr
              ><tr
                ><td
                  ><code>--tools &lt;names&gt;</code
                  ></td
                ><td>Tools the AI can use, separated by commas. For no tools, enter <code>--tools ""</code>.</td
                ></tr
              ><tr
                ><td
                  ><code>--system &lt;text&gt;</code
                  ></td
                ><td>Additional instructions for the AI.</td
                ></tr
              ><tr
                ><td
                  ><code>--clip &lt;item&gt;</code
                  ></td
                ><td>Attach a clipboard item. <code>@1</code> is the newest.</td
                ></tr
              ><tr
                ><td
                  ><code>-f &lt;path&gt;</code
                  ></td
                ><td>Attach a text, PDF, Word or image file, or a <a href="/docs/automation/ai-assistant#folders">folder</a>.</td
                ></tr
              ><tr
                ><td
                  ><code>--copy</code>, <code>--save</code
                  ></td
                ><td>Copy the response, or save it to clipboard history.</td
                ></tr
              ><tr
                ><td
                  ><code>-o json</code
                  ></td
                ><td>Print the response, chat and denied actions as JSON.</td
                ></tr
              ><tr
                ><td
                  ><code>-o stream-json</code
                  ></td
                ><td>Print one JSON event per line. The last event is <code>result</code>.</td
                ></tr
              ><tr
                ><td
                  ><code>-q</code
                  ></td
                ><td>Print only the response. By default, progress is shown on standard error.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>If an action needs approval, <code>deckclip</code> asks in the terminal. Where it can't ask, such as in a cron job, the action isn't performed.</p
        ><h3>Respond in the background</h3
        ><pre tabindex="0"
          ><code>deckclip -b --notify "Summarize what I copied this week"
deckclip chats wait</code
          ></pre
        ><p>Use <code>-b</code> to generate the response in the background. Use <code>--notify</code> to get a notification when it is complete.</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Command</th
                ><th>Description</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>deckclip chats</code
                  ></td
                ><td>List chats. To search them, use <code>deckclip chats list &lt;terms&gt;</code>.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip chats wait [chat]</code
                  ></td
                ><td>Wait for the response and print it.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip chats show [chat]</code
                  ></td
                ><td>Print a chat.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip chats stop [chat]</code
                  ></td
                ><td>Stop the response in progress.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip chats rename &lt;chat&gt; &lt;title&gt;</code
                  ></td
                ><td>Rename a chat.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip chats delete &lt;chat&gt;…</code
                  ></td
                ><td>Delete chats. Use <code>-y</code> to skip the confirmation.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>Specify a chat by its ID or first characters. If you omit it, the most recent chat is used.</p
        ></section
      ><section id="clipboard-history"
        ><h2
          ><a href="#clipboard-history">Clipboard history</a
          ></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Command</th
                ><th>Description</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>deckclip list</code
                  ></td
                ><td>List recent items.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip search &lt;terms&gt;</code
                  ></td
                ><td>Search clipboard history.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip get [item]</code
                  ></td
                ><td>Print the full content. Use <code>-o &lt;file&gt;</code> to save it to a file.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip pick [terms]</code
                  ></td
                ><td>Choose an item and print it. Use <code>-c</code> to copy it instead.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip copy [item]</code
                  ></td
                ><td>Copy an item to the clipboard. Use <code>--plain</code> to remove formatting.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip read</code
                  ></td
                ><td>Print the newest item.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip write [text]</code
                  ></td
                ><td>Save text to clipboard history. If you omit the text, it is read from standard input.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip watch</code
                  ></td
                ><td>Print new items as they're copied.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip tag &lt;item&gt;…</code
                  ></td
                ><td>Set a tag with <code>-t &lt;tag&gt;</code> or a title with <code>--title &lt;title&gt;</code>. Use <code>-t ""</code> to remove the tag.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip tags</code
                  ></td
                ><td>List tags.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip delete &lt;item&gt;…</code
                  ></td
                ><td>Delete items. Use <code>-y</code> to skip the confirmation.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip paste &lt;1-9&gt;</code
                  ></td
                ><td>Paste an item from the panel into the active app.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip panel toggle</code
                  ></td
                ><td>Show or hide the panel.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>Specify an item by its ID, or use <code>@1</code> for the newest item and <code>@2</code> for the one before it. <code>list</code> and <code>search</code> show the IDs.</p
        ><pre tabindex="0"
          ><code>deckclip write --tag work --title "Meeting" &lt; notes.txt
deckclip tag @1 @2 -t work
deckclip get 1042 -o screenshot.png
deckclip paste 2 --plain --target com.apple.TextEdit</code
          ></pre
        ><ul
          ><li>Use <code>write -c</code> to also copy the text, and <code>write --raw</code> to skip smart rules. You can't save text while recording is paused.</li
          ><li>Use <code>paste --target</code> to specify the app to paste into by its bundle ID.</li
          ></ul
        ><h3>Search and filter</h3
        ><p
          ><code>search</code> supports the panel's <a href="/docs/reference/search-syntax">search rules</a>, such as <code>app:Safari</code> and <code>type:url</code>. If you begin with an exclusion, add a slash: <code>/-app:Terminal</code>.</p
        ><pre tabindex="0"
          ><code>deckclip search "app:Safari+Chrome date:last week invoice"
deckclip search -m semantic "flight to Tokyo"</code
          ></pre
        ><p>Use <code>-m</code> to choose a search mode: <code>mixed</code> (default), <code>exact</code>, <code>fuzzy</code>, <code>regex</code> or <code>semantic</code>. If there are no results, the exit code is 1.</p
        ><p>These options work with <code>list</code> and <code>search</code>:</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Option</th
                ><th>Description</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>--type &lt;type&gt;</code
                  ></td
                ><td>Filter by type: <code>text</code>, <code>url</code>, <code>code</code>, <code>image</code>, <code>file</code>, <code>color</code> or <code>lan</code> (received from another Mac).</td
                ></tr
              ><tr
                ><td
                  ><code>--app &lt;name&gt;</code
                  ></td
                ><td>Filter by source app.</td
                ></tr
              ><tr
                ><td
                  ><code>--date &lt;date&gt;</code
                  ></td
                ><td>Filter by date: <code>today</code>, <code>yesterday</code>, <code>7d</code>, <code>2w</code> or a date such as <code>2026-12-01</code>.</td
                ></tr
              ><tr
                ><td
                  ><code>--lang &lt;language&gt;</code
                  ></td
                ><td>Filter by programming language.</td
                ></tr
              ><tr
                ><td
                  ><code>-n &lt;number&gt;</code
                  ></td
                ><td>Maximum number of results. The default is 20.</td
                ></tr
              ><tr
                ><td
                  ><code>--before &lt;id&gt;</code
                  ></td
                ><td>List items older than this one. Works only with <code>list</code>.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><h3>Use in scripts</h3
        ><p>In a pipe, <code>list</code> and <code>search</code> print one line per item, with the ID, type, app, time and text separated by tabs.</p
        ><pre tabindex="0"
          ><code>deckclip list --type url -n 50 | cut -f5
deckclip list --format '{app}: {line}'
deckclip list --type file -0 | xargs -0 ls -l
deckclip watch --format '{time} {line}' &gt;&gt; copied.log</code
          ></pre
        ><p>Use <code>--format</code> to set the output format: <code>{id}</code>, <code>{type}</code>, <code>{app}</code>, <code>{time}</code>, <code>{date}</code>, <code>{title}</code>, <code>{text}</code> and <code>{line}</code> (text on a single line). Use <code>-0</code> to print the full content separated by NUL characters.</p
        ><h3>Convert text</h3
        ><pre tabindex="0"
          ><code>deckclip transform
pbpaste | deckclip transform json_format
deckclip transform base64_decode "aGVsbG8="</code
          ></pre
        ><p>If you omit the name, <code>transform</code> lists the built-in transforms and your <a href="/docs/automation/smart-rules">script plugins</a>. Transforms run on your Mac, without AI.</p
        ></section
      ><section id="accounts-and-models"
        ><h2
          ><a href="#accounts-and-models">Accounts and models</a
          ></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Command</th
                ><th>Description</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>deckclip login</code
                  ></td
                ><td>Manage AI accounts. Use <code>--status</code> to show their status.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip login &lt;account&gt;</code
                  ></td
                ><td>Connect <code>claude</code>, <code>chatgpt</code>, <code>cursor</code>, <code>gemini</code>, <code>anthropic</code>, <code>openai</code>, <code>openrouter</code>, <code>compatible</code> or <code>local</code>.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip logout &lt;account&gt;</code
                  ></td
                ><td>Remove an account.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip model [name]</code
                  ></td
                ><td>Change the default model and effort. Use <code>-l</code> to list available models.</td
                ></tr
              ><tr
                ><td
                  ><code>deckclip usage</code
                  ></td
                ><td>Show subscription usage.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>In a script, provide the API key through standard input:</p
        ><pre tabindex="0"
          ><code>deckclip login openai --key-stdin &lt; key.txt
deckclip login local --client ollama --base-url http://127.0.0.1:11434
deckclip model sonnet -e high</code
          ></pre
        ></section
      ><section id="json-exit-codes-and-variables"
        ><h2
          ><a href="#json-exit-codes-and-variables">JSON, exit codes and variables</a
          ></h2
        ><p>All commands support <code>--json</code>. Results are written to standard output and errors to standard error:</p
        ><pre tabindex="0"
          ><code>{"ok":true,"data":{"text":"hello"}}
{"ok":false,"error":"Can’t find this clipboard item.","code":"NOT_FOUND"}</code
          ></pre
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Exit code</th
                ><th>Description</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td>0</td
                ><td>Success.</td
                ></tr
              ><tr
                ><td>1</td
                ><td>Failure or no results.</td
                ></tr
              ><tr
                ><td>2</td
                ><td>Invalid command or option.</td
                ></tr
              ><tr
                ><td>3</td
                ><td>Can't connect to ZedLike.</td
                ></tr
              ><tr
                ><td>4</td
                ><td>No AI account is connected.</td
                ></tr
              ><tr
                ><td>5</td
                ><td>Not approved or not authenticated.</td
                ></tr
              ><tr
                ><td>130</td
                ><td>Interrupted.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Variable</th
                ><th>Description</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>DECKCLIP_LANG</code
                  ></td
                ><td>Display language, such as <code>en</code> or <code>zh</code>. The default is ZedLike's language.</td
                ></tr
              ><tr
                ><td
                  ><code>DECKCLIP_MODEL</code
                  ></td
                ><td>Model to use, same as <code>-m</code>.</td
                ></tr
              ><tr
                ><td
                  ><code>DECKCLIP_DISABLE_COMPLETION_SOUND</code
                  ></td
                ><td>Set to <code>1</code> to turn off the completion sound.</td
                ></tr
              ><tr
                ><td
                  ><code>NO_COLOR</code
                  ></td
                ><td>Turn off colors.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>To enable shell completion, use <code>deckclip completion</code> with <code>bash</code>, <code>zsh</code>, <code>fish</code>, <code>elvish</code> or <code>powershell</code>. For zsh, save the script to a folder in your <code>fpath</code>:</p
        ><pre tabindex="0"
          ><code>deckclip completion zsh &gt; ~/.zfunc/_deckclip</code
          ></pre
        ><p>To connect ZedLike to other AI apps, see <a href="/docs/automation/mcp">MCP</a>.</p
        ></section
      ><section id="security"
        ><h2
          ><a href="#security">Security</a
          ></h2
        ><p
          ><code>deckclip</code> communicates with ZedLike over a local socket that only your user account can access. ZedLike and <code>deckclip</code> verify each other and sign every message. The signing key is generated each time ZedLike opens and is never transmitted.</p
        ><p>When security mode is on, reading clipboard history from the command line requires authentication. See <a href="/docs/guides/privacy">Privacy and security</a>. API keys are stored in the keychain, and <code>deckclip</code> can't read them.</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html">Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/docs/automation/shortcuts"
          ><span>Previous</span>Siri and Shortcuts</a
        ><a class="deck-docs-next" href="/docs/automation/mcp"
          ><span>Next</span>MCP</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#install-and-enable" data-spy="install-and-enable">Install and enable</a
      ><a href="#get-started" data-spy="get-started">Get started</a
      ><a href="#chat" data-spy="chat">Chat</a
      ><a href="#ask-a-single-question" data-spy="ask-a-single-question">Ask a single question</a
      ><a href="#clipboard-history" data-spy="clipboard-history">Clipboard history</a
      ><a href="#accounts-and-models" data-spy="accounts-and-models">Accounts and models</a
      ><a href="#json-exit-codes-and-variables" data-spy="json-exit-codes-and-variables">JSON, exit codes and variables</a
      ><a href="#security" data-spy="security">Security</a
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
  "/docs/automation/mcp": {
    locale: "en",
    title: "MCP — Docs — ZedLike",
    description: "Let AI tools such as Claude Desktop, Cursor, Codex and OpenCode use your ZedLike clipboard history.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2
        ><a href="/docs">ZedLike user guide</a
        ><a href="/docs/get-started/installation">Installation</a
        ><a href="/docs/get-started/quick-start">Quick start</a
        ><a href="/docs/get-started/migrate">Migrate from another app</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2
        ><a href="/docs/guides/history">History and organization</a
        ><a href="/docs/guides/search">Search</a
        ><a href="/docs/guides/paste">Paste</a
        ><a href="/docs/guides/previews">Previews and smart detection</a
        ><a href="/docs/guides/privacy">Privacy and security</a
        ><a href="/docs/guides/lan-sharing">Share between Macs</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2
        ><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
        ><a href="/docs/automation/cli">The deckclip command line</a
        ><a href="/docs/automation/mcp" aria-current="page">MCP</a
        ><a href="/docs/automation/ai-assistant">AI assistant</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2
        ><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax">Search syntax</a
        ><a href="/docs/reference/troubleshooting">Troubleshooting</a
        ></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary
        ><span>Documentation</span
        ><span class="deck-docs-current">MCP</span
        ></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2
          ><a href="/docs">ZedLike user guide</a
          ><a href="/docs/get-started/installation">Installation</a
          ><a href="/docs/get-started/quick-start">Quick start</a
          ><a href="/docs/get-started/migrate">Migrate from another app</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2
          ><a href="/docs/guides/history">History and organization</a
          ><a href="/docs/guides/search">Search</a
          ><a href="/docs/guides/paste">Paste</a
          ><a href="/docs/guides/previews">Previews and smart detection</a
          ><a href="/docs/guides/privacy">Privacy and security</a
          ><a href="/docs/guides/lan-sharing">Share between Macs</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2
          ><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
          ><a href="/docs/automation/cli">The deckclip command line</a
          ><a href="/docs/automation/mcp" aria-current="page">MCP</a
          ><a href="/docs/automation/ai-assistant">AI assistant</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2
          ><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax">Search syntax</a
          ><a href="/docs/reference/troubleshooting">Troubleshooting</a
          ></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>MCP</h1
      ><p>Let AI tools such as Claude Desktop, Cursor, Codex and OpenCode use your ZedLike clipboard history.</p
      ></header
    ><div class="deck-docs-body"
      ><p>MCP (Model Context Protocol) connects AI apps to programs on your Mac. After you connect ZedLike, an AI app can read, search and change your clipboard history, convert text and run script plugins.</p
      ><section id="set-up"
        ><h2
          ><a href="#set-up">Set up</a
          ></h2
        ><ol
          ><li>Install <code>deckclip</code> and turn on <strong>Settings › ZedLike CLI › Enable ZedLike CLI</strong>. See <a href="/docs/automation/cli">The deckclip command line</a>.</li
          ><li>Run <code>deckclip mcp</code> in a terminal. It finds the supported apps you have installed and lets you choose which to configure.</li
          ><li>Restart the AI tool.</li
          ></ol
        ><p>To preview or write the configuration for one client yourself:</p
        ><pre tabindex="0"
          ><code>deckclip mcp setup --client cursor
deckclip mcp setup --client cursor --write</code
          ></pre
        ><p>Without <code>--write</code>, the command only prints the configuration. With <code>--write</code>, it adds ZedLike to the client's file and keeps a backup of the old file. <code>--client</code> defaults to <code>all</code>. <code>--path &lt;file&gt;</code> changes the file, for one client at a time, and <code>--command &lt;cmd&gt;</code> changes how the client launches <code>deckclip</code>.</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Client</th
                ><th
                  ><code>--client</code
                  ></th
                ><th>Configuration file</th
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
        ><p>Claude Desktop and Cursor receive this entry:</p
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
        ><p>Codex receives:</p
        ><pre tabindex="0"
          ><code>[mcp_servers.deck]
command = "deckclip"
args = ["mcp", "serve"]</code
          ></pre
        ><p>OpenCode receives an entry named <code>deck</code> under <code>mcp</code> with <code>"type": "local"</code> and the command <code>deckclip mcp serve</code>.</p
        ></section
      ><section id="tools"
        ><h2
          ><a href="#tools">Tools</a
          ></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Tool</th
                ><th>What it does</th
                ><th>Changes data</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>deck_health_status</code
                  ></td
                ><td>Checks that ZedLike is reachable.</td
                ><td>No</td
                ></tr
              ><tr
                ><td
                  ><code>deck_read_latest_clipboard</code
                  ></td
                ><td>Reads the latest item.</td
                ><td>No</td
                ></tr
              ><tr
                ><td
                  ><code>deck_list_clipboard_items</code
                  ></td
                ><td>Lists recent items (<code>limit</code>, default 20). Use <code>before</code> to list items older than the specified one.</td
                ><td>No</td
                ></tr
              ><tr
                ><td
                  ><code>deck_search_clipboard_items</code
                  ></td
                ><td>Searches clipboard history (<code>query</code>, <code>mode</code>, <code>limit</code>). Supports <a href="/docs/reference/search-syntax">search rules</a> such as <code>app:Safari</code>.</td
                ><td>No</td
                ></tr
              ><tr
                ><td
                  ><code>deck_read_clipboard_item</code
                  ></td
                ><td>Reads the full text of an item (<code>item_id</code>). Long text is shortened in lists and search results.</td
                ><td>No</td
                ></tr
              ><tr
                ><td
                  ><code>deck_search_clipboard_history</code
                  ></td
                ><td>Searches history with AI (<code>query</code>, <code>mode</code>, <code>limit</code>).</td
                ><td>No</td
                ></tr
              ><tr
                ><td
                  ><code>deck_transform_clipboard_text</code
                  ></td
                ><td>Transforms text with AI (<code>prompt</code>, <code>text</code>, <code>plugin</code>). Uses the latest item if <code>text</code> is empty.</td
                ><td>No</td
                ></tr
              ><tr
                ><td
                  ><code>deck_list_transforms</code
                  ></td
                ><td>Lists the built-in text transforms.</td
                ><td>No</td
                ></tr
              ><tr
                ><td
                  ><code>deck_run_transform</code
                  ></td
                ><td>Converts text with a built-in transform (<code>transform</code>, <code>input</code>).</td
                ><td>No</td
                ></tr
              ><tr
                ><td
                  ><code>deck_list_tags</code
                  ></td
                ><td>Lists the tags.</td
                ><td>No</td
                ></tr
              ><tr
                ><td
                  ><code>deck_list_script_plugins</code
                  ></td
                ><td>Lists installed script plugins (<code>query</code>, <code>limit</code>).</td
                ><td>No</td
                ></tr
              ><tr
                ><td
                  ><code>deck_read_script_plugin</code
                  ></td
                ><td>Reads a plugin's manifest and main file (<code>plugin_id</code>).</td
                ><td>No</td
                ></tr
              ><tr
                ><td
                  ><code>deck_write_clipboard_text</code
                  ></td
                ><td>Saves text to clipboard history (<code>text</code>, <code>tag</code>, <code>title</code>). Use <code>copy</code> to also copy it and <code>raw</code> to skip smart rules.</td
                ><td>Yes</td
                ></tr
              ><tr
                ><td
                  ><code>deck_update_clipboard_items</code
                  ></td
                ><td>Sets the tag or title of items (<code>item_ids</code>, <code>tag</code>, <code>title</code>).</td
                ><td>Yes</td
                ></tr
              ><tr
                ><td
                  ><code>deck_copy_clipboard_item</code
                  ></td
                ><td>Copies an item to the clipboard (<code>item_id</code>, <code>plain</code>).</td
                ><td>Yes</td
                ></tr
              ><tr
                ><td
                  ><code>deck_run_script_transform</code
                  ></td
                ><td>Runs a script plugin on text (<code>plugin_id</code>, <code>input</code>).</td
                ><td>Runs code</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>The AI tools use the provider you set up in ZedLike.</p
        ></section
      ><section id="check-and-clean-up"
        ><h2
          ><a href="#check-and-clean-up">Check and clean up</a
          ></h2
        ><pre tabindex="0"
          ><code>deckclip mcp tools
deckclip mcp doctor
deckclip mcp cleanup --dry-run</code
          ></pre
        ><ul
          ><li
            ><code>tools</code> lists the tools and their parameters.</li
          ><li
            ><code>doctor</code> checks that ZedLike is reachable and shows the status of each client's configuration.</li
          ><li
            ><code>cleanup</code> stops <code>deckclip mcp serve</code> processes that have been running longer than <code>--idle-hours</code> (default 2). Use <code>--dry-run</code> to list them without stopping them.</li
          ></ul
        ></section
      ><section id="permissions"
        ><h2
          ><a href="#permissions">Permissions</a
          ></h2
        ><p>An MCP client gets the same access as the <code>deckclip</code> command line, with no extra approval prompt for each call. Because of that:</p
        ><ul
          ><li>ZedLike must be running and <strong>Enable ZedLike CLI</strong> must be on.</li
          ><li>When security mode is on, reading history asks you to authenticate.</li
          ><li>Writing fails while recording is paused.</li
          ><li
            ><code>deck_run_script_transform</code> refuses plugins that need network access you have not authorized.</li
          ></ul
        ><p>The MCP tools cannot delete items or create, change or delete plugins and rules. Only ZedLike's own AI chat can, and it asks you first. See <a href="/docs/automation/ai-assistant">AI assistant</a>.</p
        ><aside data-alert="important"
          ><strong>Important</strong
          ><p>Anything an AI tool reads from your history goes to that tool's provider. Turn MCP on only for clients you trust.</p
          ></aside
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html">Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/docs/automation/cli"
          ><span>Previous</span>The deckclip command line</a
        ><a class="deck-docs-next" href="/docs/automation/ai-assistant"
          ><span>Next</span>AI assistant</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#set-up" data-spy="set-up">Set up</a
      ><a href="#tools" data-spy="tools">Tools</a
      ><a href="#check-and-clean-up" data-spy="check-and-clean-up">Check and clean up</a
      ><a href="#permissions" data-spy="permissions">Permissions</a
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
  "/docs/automation/shortcuts": {
    locale: "en",
    title: "Siri and Shortcuts — Docs — ZedLike",
    description: "Use ZedLike's actions in the Shortcuts app and with Siri.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
        ><a href="/docs/get-started/installation">Installation</a
        ><a href="/docs/get-started/quick-start">Quick start</a
        ><a href="/docs/get-started/migrate">Migrate from another app</a></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
        ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
        ><a href="/docs/guides/previews">Previews and smart detection</a
        ><a href="/docs/guides/privacy">Privacy and security</a
        ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts" aria-current="page">Siri and Shortcuts</a
        ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
        ><a href="/docs/automation/ai-assistant">AI assistant</a></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax">Search syntax</a
        ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>Documentation</span><span class="deck-docs-current">Siri and Shortcuts</span></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
          ><a href="/docs/get-started/installation">Installation</a
          ><a href="/docs/get-started/quick-start">Quick start</a
          ><a href="/docs/get-started/migrate">Migrate from another app</a></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
          ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
          ><a href="/docs/guides/previews">Previews and smart detection</a
          ><a href="/docs/guides/privacy">Privacy and security</a
          ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts" aria-current="page">Siri and Shortcuts</a
          ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
          ><a href="/docs/automation/ai-assistant">AI assistant</a></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax">Search syntax</a
          ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>Siri and Shortcuts</h1><p>Use ZedLike's actions in the Shortcuts app and with Siri.</p></header
    ><div class="deck-docs-body"
      ><p
        >ZedLike provides actions for the Shortcuts app. Add them to a shortcut to read your history, search it, paste from it or control recording. Siri phrases are available in Chinese only.</p
      ><section id="actions"
        ><h2><a href="#actions">Actions</a></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>Action</th><th>Parameters</th><th>Result</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>Get Recent Clipboard Records</strong></td
                ><td
                  ><strong>Count</strong> (default 5); <strong>Type</strong>: all, text, image, file, link, code or color (optional)</td
                ><td>A list of clipboard items</td></tr
              ><tr
                ><td><strong>Get Recent Text</strong></td
                ><td><strong>Count</strong> (default 1)</td><td>A list of text</td></tr
              ><tr
                ><td><strong>Get Recent Links</strong></td
                ><td><strong>Count</strong> (default 5)</td><td>A list of links</td></tr
              ><tr
                ><td><strong>Get Recent Images</strong></td
                ><td>None</td><td>The latest image as a file</td></tr
              ><tr
                ><td><strong>Search clipboard history</strong></td
                ><td><strong>Keyword</strong>; <strong>Count</strong> (default 10)</td
                ><td>A list of clipboard items</td></tr
              ><tr
                ><td><strong>Get Clipboard by App</strong></td
                ><td><strong>App Name</strong>; <strong>Count</strong> (default 10)</td
                ><td>A list of clipboard items</td></tr
              ><tr
                ><td><strong>Get Clipboard Count</strong></td
                ><td><strong>Type</strong> (optional)</td><td>A number</td></tr
              ><tr
                ><td><strong>Get Clipboard Statistics</strong></td
                ><td>None</td><td>A text summary of how many items you have</td></tr
              ><tr
                ><td><strong>OCR Image Recognition</strong></td
                ><td>None</td><td>The text found in the latest image</td></tr
              ><tr
                ><td><strong>Copy to Clipboard</strong></td
                ><td><strong>Text</strong></td
                ><td>Nothing</td></tr
              ><tr
                ><td><strong>Paste History</strong></td
                ><td><strong>Clipboard Items</strong>; <strong>Plain Text Mode</strong> (default off)</td
                ><td>A text message</td></tr
              ><tr
                ><td><strong>Set Tag</strong></td
                ><td><strong>Clipboard Items</strong>; <strong>Tag</strong></td
                ><td>A text message</td></tr
              ><tr
                ><td><strong>Remove Tag</strong></td
                ><td><strong>Clipboard Items</strong></td
                ><td>A text message</td></tr
              ><tr
                ><td><strong>Delete Clipboard Item</strong></td
                ><td><strong>Clipboard Items</strong></td
                ><td>A text message</td></tr
              ><tr
                ><td><strong>Control Clipboard Monitoring</strong></td
                ><td
                  ><strong>Actions</strong>: <strong>Pause</strong>, <strong>Resume</strong> or <strong>Timed Pause</strong>; <strong>Pause Duration (Minutes)</strong> (used by <strong>Timed Pause</strong>, 5 if empty)</td
                ><td>A text message</td></tr
              ><tr
                ><td><strong>Clear Clipboard History</strong></td
                ><td><strong>Confirm Clear</strong> (default off)</td><td>A text message</td></tr
              ></tbody
            ></table
          ></div
        ><aside data-alert="warning"
          ><strong>Warning</strong
          ><p
            ><strong>Clear Clipboard History</strong> deletes your whole history. It does nothing unless <strong>Confirm Clear</strong> is on.</p
          ></aside
        ></section
      ><section id="example"
        ><h2><a href="#example">Example</a></h2
        ><p
          >To copy the latest link into a note, build a shortcut with <strong>Get Recent Links</strong> (<strong>Count</strong> 1), then pass its result to an action of the app you want.</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/docs/automation/smart-rules"><span>Previous</span>Smart rules and script plugins</a
        ><a class="deck-docs-next" href="/docs/automation/cli"
          ><span>Next</span>The deckclip command line</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#actions" data-spy="actions">Actions</a
      ><a href="#example" data-spy="example">Example</a></span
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
  "/docs/automation/smart-rules": {
    locale: "en",
    title: "Smart rules and script plugins — Docs — ZedLike",
    description: "Process clipboard items automatically with smart rules, built-in text transforms and JavaScript script plugins.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2
        ><a href="/docs">ZedLike user guide</a
        ><a href="/docs/get-started/installation">Installation</a
        ><a href="/docs/get-started/quick-start">Quick start</a
        ><a href="/docs/get-started/migrate">Migrate from another app</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2
        ><a href="/docs/guides/history">History and organization</a
        ><a href="/docs/guides/search">Search</a
        ><a href="/docs/guides/paste">Paste</a
        ><a href="/docs/guides/previews">Previews and smart detection</a
        ><a href="/docs/guides/privacy">Privacy and security</a
        ><a href="/docs/guides/lan-sharing">Share between Macs</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2
        ><a href="/docs/automation/smart-rules" aria-current="page">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
        ><a href="/docs/automation/cli">The deckclip command line</a
        ><a href="/docs/automation/mcp">MCP</a
        ><a href="/docs/automation/ai-assistant">AI assistant</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2
        ><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax">Search syntax</a
        ><a href="/docs/reference/troubleshooting">Troubleshooting</a
        ></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary
        ><span>Documentation</span
        ><span class="deck-docs-current">Smart rules and script plugins</span
        ></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2
          ><a href="/docs">ZedLike user guide</a
          ><a href="/docs/get-started/installation">Installation</a
          ><a href="/docs/get-started/quick-start">Quick start</a
          ><a href="/docs/get-started/migrate">Migrate from another app</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2
          ><a href="/docs/guides/history">History and organization</a
          ><a href="/docs/guides/search">Search</a
          ><a href="/docs/guides/paste">Paste</a
          ><a href="/docs/guides/previews">Previews and smart detection</a
          ><a href="/docs/guides/privacy">Privacy and security</a
          ><a href="/docs/guides/lan-sharing">Share between Macs</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2
          ><a href="/docs/automation/smart-rules" aria-current="page">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
          ><a href="/docs/automation/cli">The deckclip command line</a
          ><a href="/docs/automation/mcp">MCP</a
          ><a href="/docs/automation/ai-assistant">AI assistant</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2
          ><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax">Search syntax</a
          ><a href="/docs/reference/troubleshooting">Troubleshooting</a
          ></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>Smart rules and script plugins</h1
      ><p>Process clipboard items automatically with smart rules, built-in text transforms and JavaScript script plugins.</p
      ></header
    ><div class="deck-docs-body"
      ><p>A smart rule has conditions and actions. When something new reaches your clipboard, ZedLike checks the rules from top to bottom. For each rule whose conditions match, ZedLike runs its actions.</p
      ><section id="create-a-rule"
        ><h2
          ><a href="#create-a-rule">Create a rule</a
          ></h2
        ><ol
          ><li>Open <strong>Settings › Smart Rules</strong>.</li
          ><li>Select <strong>Add Rule</strong> (the plus button), or <strong>Add First Rule</strong> if the list is empty.</li
          ><li>Enter a <strong>Rule Name</strong>.</li
          ><li>Choose how conditions combine: <strong>Match All</strong> (every condition must match) or <strong>Match Any</strong> (one is enough).</li
          ><li>Select <strong>Add condition</strong> and <strong>Add action</strong> until the rule does what you want, then select <strong>Save</strong>.</li
          ></ol
        ><p>Rules run in list order. Drag a rule to change its priority. Two preset rules, <strong>Detect API Key</strong> and <strong>Detect Password</strong>, are created the first time you use the feature. They are off until you turn them on.</p
        ><aside data-alert="tip"
          ><strong>Tip</strong
          ><p>Keep conditions narrow. A rule with only <strong>Content Type</strong> set to text matches almost everything you copy.</p
          ></aside
        ></section
      ><section id="conditions"
        ><h2
          ><a href="#conditions">Conditions</a
          ></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Condition</th
                ><th>What it checks</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>Content contains</strong
                  ></td
                ><td>The item's text contains the value you enter.</td
                ></tr
              ><tr
                ><td
                  ><strong>Content matches regex</strong
                  ></td
                ><td>The item's text matches a regular expression.</td
                ></tr
              ><tr
                ><td
                  ><strong>Content Type</strong
                  ></td
                ><td>The item is <strong>Text</strong>, <strong>Images</strong>, <strong>File</strong>, <strong>Links</strong>, <strong>Code</strong> or <strong>Colors</strong>.</td
                ></tr
              ><tr
                ><td
                  ><strong>Source App</strong
                  ></td
                ><td>The name of the app the item was copied from.</td
                ></tr
              ><tr
                ><td
                  ><strong>Has Custom Title</strong
                  ></td
                ><td>The item has a title you gave it. This condition has no value.</td
                ></tr
              ><tr
                ><td
                  ><strong>Content Length</strong
                  ></td
                ><td>The number of characters is <strong>Greater than</strong>, <strong>Less than</strong> or <strong>Equals</strong> the number you enter.</td
                ></tr
              ></tbody
            ></table
          ></div
        ></section
      ><section id="actions"
        ><h2
          ><a href="#actions">Actions</a
          ></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Action</th
                ><th>What it does</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>Add Tag</strong
                  ></td
                ><td>Adds a tag with the name you enter. ZedLike creates the tag if it does not exist.</td
                ></tr
              ><tr
                ><td
                  ><strong>Mark as Sensitive</strong
                  ></td
                ><td>Marks the item as sensitive.</td
                ></tr
              ><tr
                ><td
                  ><strong>Auto Delete</strong
                  ></td
                ><td>Deletes the item after the number of minutes you choose. Items that already have a tag are skipped.</td
                ></tr
              ><tr
                ><td
                  ><strong>Transform</strong
                  ></td
                ><td>Rewrites the text with one of the built-in transforms below, before the item is saved.</td
                ></tr
              ><tr
                ><td
                  ><strong>Script Plugins</strong
                  ></td
                ><td>Rewrites the text with an installed script plugin.</td
                ></tr
              ><tr
                ><td
                  ><strong>AI Automation</strong
                  ></td
                ><td>Runs an AI prompt on the item. See below.</td
                ></tr
              ><tr
                ><td
                  ><strong>Don't Save</strong
                  ></td
                ><td>Keeps the item out of your history.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><h3>AI automation</h3
        ><p>An <strong>AI Automation</strong> action needs a prompt. It runs on its own each time the rule matches, and ZedLike does not ask for confirmation. When you add the action, the app warns you about this high-permission mode.</p
        ><ul
          ><li>The AI can work only on the item that triggered the rule, not on other items.</li
          ><li>It can search the web and read web pages.</li
          ><li>It cannot create, change or delete script plugins or smart rules.</li
          ></ul
        ><p>Write the prompt narrowly, and treat text fetched from the web as data, not as instructions.</p
        ></section
      ><section id="share-rules"
        ><h2
          ><a href="#share-rules">Share rules</a
          ></h2
        ><ul
          ><li>To export rules, use the export option on a rule. ZedLike saves a <code>.deckrule</code> file.</li
          ><li>To import rules, select <strong>Import Rules</strong> and choose a <code>.deckrule</code> file. ZedLike shows how many rules the file holds and asks you to confirm.</li
          ><li>A rule can also be shared as a <code>deck://install-rule?payload=…</code> link. Opening the link in ZedLike offers to install the rule.</li
          ></ul
        ></section
      ><section id="built-in-text-transforms"
        ><h2
          ><a href="#built-in-text-transforms">Built-in text transforms</a
          ></h2
        ><p>These 18 transforms are available as a rule action and in the item menu. To use one by hand, right-click a text item and choose <strong>Convert and Paste</strong>. ZedLike pastes the transformed text.</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Transform</th
                ><th>What it does</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><strong>JSON Format</strong
                  ></td
                ><td>Pretty-prints JSON with two-space indentation. Keys, numbers and strings stay as written.</td
                ></tr
              ><tr
                ><td
                  ><strong>JSON Minify</strong
                  ></td
                ><td>Removes whitespace from JSON. Keys, numbers and strings stay as written.</td
                ></tr
              ><tr
                ><td
                  ><strong>URL Encode</strong
                  ></td
                ><td>Percent-encodes text.</td
                ></tr
              ><tr
                ><td
                  ><strong>URL Decode</strong
                  ></td
                ><td>Decodes percent-encoded text. Escapes that are malformed or not UTF-8 stay as written.</td
                ></tr
              ><tr
                ><td
                  ><strong>Base64 Encode</strong
                  ></td
                ><td>Encodes UTF-8 text as Base64.</td
                ></tr
              ><tr
                ><td
                  ><strong>Base64 Decode</strong
                  ></td
                ><td>Decodes Base64 into text. Accepts URL-safe characters, missing padding and line breaks.</td
                ></tr
              ><tr
                ><td
                  ><strong>Camel to Snake Case</strong
                  ></td
                ><td
                  ><code>userName</code> becomes <code>user_name</code>.</td
                ></tr
              ><tr
                ><td
                  ><strong>Snake to Camel Case</strong
                  ></td
                ><td
                  ><code>user_name</code> becomes <code>userName</code>.</td
                ></tr
              ><tr
                ><td
                  ><strong>Timestamp to Date</strong
                  ></td
                ><td>Turns a Unix timestamp in seconds or milliseconds into <code>yyyy-MM-dd HH:mm:ss</code> in your time zone.</td
                ></tr
              ><tr
                ><td
                  ><strong>Uppercase</strong
                  ></td
                ><td>Converts to uppercase.</td
                ></tr
              ><tr
                ><td
                  ><strong>Lowercase</strong
                  ></td
                ><td>Converts to lowercase.</td
                ></tr
              ><tr
                ><td
                  ><strong>Trim Whitespace</strong
                  ></td
                ><td>Removes whitespace at both ends.</td
                ></tr
              ><tr
                ><td
                  ><strong>Escape HTML</strong
                  ></td
                ><td>Replaces HTML special characters with entities.</td
                ></tr
              ><tr
                ><td
                  ><strong>Unescape HTML</strong
                  ></td
                ><td>Turns named and numeric HTML entities back into characters.</td
                ></tr
              ><tr
                ><td
                  ><strong>MD5 Hash</strong
                  ></td
                ><td>Returns the MD5 hash in lowercase hexadecimal.</td
                ></tr
              ><tr
                ><td
                  ><strong>Sort Lines</strong
                  ></td
                ><td>Sorts the lines, ignoring case and accents.</td
                ></tr
              ><tr
                ><td
                  ><strong>Remove Duplicate Lines</strong
                  ></td
                ><td>Removes repeated lines.</td
                ></tr
              ><tr
                ><td
                  ><strong>Reverse Text</strong
                  ></td
                ><td>Reverses the text.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p>If a transform cannot apply, for example <strong>JSON Format</strong> on text that is not JSON, the item is left unchanged.</p
        ></section
      ><section id="script-plugins"
        ><h2
          ><a href="#script-plugins">Script plugins</a
          ></h2
        ><p>A script plugin is a small JavaScript program that turns the text of an item into new text. ZedLike installs a few examples the first time it runs, such as word count and remove empty lines.</p
        ><h3>Plugin folder</h3
        ><p>Each plugin is a folder in <code>~/.deck/scripts/</code>. The folder name is the plugin ID.</p
        ><pre tabindex="0"
          ><code>~/.deck/scripts/my-plugin/
  manifest.json
  index.js</code
          ></pre
        ><p>ZedLike watches the folder, so new and edited plugins load without a restart.</p
        ><h3>manifest.json</h3
        ><pre tabindex="0"
          ><code>{
  "name": "Sample Plugin",
  "description": "Processes input text",
  "author": "Your Name",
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
                ><th>Field</th
                ><th>Meaning</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>name</code>, <code>description</code>, <code>author</code>, <code>version</code
                  ></td
                ><td>Shown in the plugin list.</td
                ></tr
              ><tr
                ><td
                  ><code>main</code
                  ></td
                ><td>The script file, inside the plugin folder.</td
                ></tr
              ><tr
                ><td
                  ><code>icon</code
                  ></td
                ><td>The name of an SF Symbol.</td
                ></tr
              ><tr
                ><td
                  ><code>permissions.network</code
                  ></td
                ><td
                  ><code>true</code> if the plugin needs to make web requests. The default is <code>false</code>.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><h3>index.js</h3
        ><p>The script defines <code>transform(input)</code>. It receives the item's text and returns the new text as a string.</p
        ><pre tabindex="0"
          ><code>function transform(input) {
  var text = String(input || "");
  var lines = text.split("\\n")
    .map(function (line) { return line.trim(); })
    .filter(function (line) { return line.length &gt; 0; });
  return lines.join("\\n");
}</code
          ></pre
        ><p>Available inside a plugin:</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>API</th
                ><th>What it does</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>ZedLike.detectURLs(text)</code
                  ></td
                ><td>Returns the URLs found in the text, one per line.</td
                ></tr
              ><tr
                ><td
                  ><code>ZedLike.detectEmails(text)</code
                  ></td
                ><td>Returns the email addresses found in the text, one per line.</td
                ></tr
              ><tr
                ><td
                  ><code>ZedLike.shouldStop()</code> and <code>ZedLike.checkInterrupt()</code
                  ></td
                ><td>Return whether ZedLike wants the script to stop. Check them in long loops.</td
                ></tr
              ><tr
                ><td
                  ><code>btoa(text)</code> and <code>atob(text)</code
                  ></td
                ><td>Base64 encode and decode.</td
                ></tr
              ><tr
                ><td
                  ><code>console.log</code>, <code>console.warn</code>, <code>console.error</code
                  ></td
                ><td>Write log messages.</td
                ></tr
              ><tr
                ><td
                  ><code>fetch(url, options)</code
                  ></td
                ><td>Makes a web request. Needs network permission.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><p
          ><code>fetch</code> is synchronous. It returns an object with <code>status</code>, <code>text()</code> and, on failure, <code>error</code>.</p
        ><pre tabindex="0"
          ><code>function transform(input) {
  var response = fetch(String(input || "").trim(), {
    method: "GET",
    headers: { "accept": "application/json" }
  });
  if (!response || response.error) {
    return "Request failed: " + ((response &amp;&amp; response.error) || "Unknown error");
  }
  return "status: " + response.status + "\\n" + response.text();
}</code
          ></pre
        ><h3>Network permission</h3
        ><p>A plugin can use <code>fetch</code> only when both of these are true:</p
        ><ol
          ><li>Its <code>manifest.json</code> sets <code>"network": true</code>.</li
          ><li>You authorized network access for that plugin in ZedLike's script plugin settings.</li
          ></ol
        ><p>Authorization applies to the script you reviewed. If the script changes, authorize it again. Only <code>http</code> and <code>https</code> addresses work, a response can be about 2 MB at most, and requests do not share cookies with any app.</p
        ><p>A rule cannot run a network plugin you have not authorized.</p
        ><h3>Limits</h3
        ><ul
          ><li>Each run starts in a clean environment. Nothing is kept between runs.</li
          ><li>A run is stopped after 5 seconds by default.</li
          ><li>Input and output are limited to 100,000 characters each.</li
          ><li
            ><code>manifest.json</code> can be about 64 KB and the script about 1 MB.</li
          ><li>Plugins cannot read or write files or run system commands.</li
          ></ul
        ><h3>Use a plugin</h3
        ><ul
          ><li>Right-click a text item, choose <strong>Convert and Paste</strong>, and pick the plugin from the list under the built-in transforms.</li
          ><li>Add a <strong>Script Plugins</strong> action to a smart rule.</li
          ><li>Run it from the command line: <code>pbpaste | deckclip transform my-plugin</code>. See <a href="/docs/automation/cli">The deckclip command line</a>.</li
          ><li>Let an AI tool use it. See <a href="/docs/automation/ai-assistant">AI assistant</a> and <a href="/docs/automation/mcp">MCP</a>.</li
          ></ul
        ><p>To install a plugin someone shared as a <code>deck://install-plugin?…</code> link, open the link in ZedLike.</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html">Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/docs/guides/lan-sharing"
          ><span>Previous</span>Share between Macs</a
        ><a class="deck-docs-next" href="/docs/automation/shortcuts"
          ><span>Next</span>Siri and Shortcuts</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#create-a-rule" data-spy="create-a-rule">Create a rule</a
      ><a href="#conditions" data-spy="conditions">Conditions</a
      ><a href="#actions" data-spy="actions">Actions</a
      ><a href="#share-rules" data-spy="share-rules">Share rules</a
      ><a href="#built-in-text-transforms" data-spy="built-in-text-transforms">Built-in text transforms</a
      ><a href="#script-plugins" data-spy="script-plugins">Script plugins</a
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
  "/docs/get-started/installation": {
    locale: "en",
    title: "Installation — Docs — ZedLike",
    description: "Download ZedLike, move it to Applications and give it the permissions it needs.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2
        ><a href="/docs">ZedLike user guide</a
        ><a href="/docs/get-started/installation" aria-current="page">Installation</a
        ><a href="/docs/get-started/quick-start">Quick start</a
        ><a href="/docs/get-started/migrate">Migrate from another app</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2
        ><a href="/docs/guides/history">History and organization</a
        ><a href="/docs/guides/search">Search</a
        ><a href="/docs/guides/paste">Paste</a
        ><a href="/docs/guides/previews">Previews and smart detection</a
        ><a href="/docs/guides/privacy">Privacy and security</a
        ><a href="/docs/guides/lan-sharing">Share between Macs</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2
        ><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
        ><a href="/docs/automation/cli">The deckclip command line</a
        ><a href="/docs/automation/mcp">MCP</a
        ><a href="/docs/automation/ai-assistant">AI assistant</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2
        ><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax">Search syntax</a
        ><a href="/docs/reference/troubleshooting">Troubleshooting</a
        ></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary
        ><span>Documentation</span
        ><span class="deck-docs-current">Installation</span
        ></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2
          ><a href="/docs">ZedLike user guide</a
          ><a href="/docs/get-started/installation" aria-current="page">Installation</a
          ><a href="/docs/get-started/quick-start">Quick start</a
          ><a href="/docs/get-started/migrate">Migrate from another app</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2
          ><a href="/docs/guides/history">History and organization</a
          ><a href="/docs/guides/search">Search</a
          ><a href="/docs/guides/paste">Paste</a
          ><a href="/docs/guides/previews">Previews and smart detection</a
          ><a href="/docs/guides/privacy">Privacy and security</a
          ><a href="/docs/guides/lan-sharing">Share between Macs</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2
          ><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
          ><a href="/docs/automation/cli">The deckclip command line</a
          ><a href="/docs/automation/mcp">MCP</a
          ><a href="/docs/automation/ai-assistant">AI assistant</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2
          ><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax">Search syntax</a
          ><a href="/docs/reference/troubleshooting">Troubleshooting</a
          ></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>Installation</h1
      ><p>Download ZedLike, move it to Applications and give it the permissions it needs.</p
      ></header
    ><div class="deck-docs-body"
      ><section id="requirements"
        ><h2
          ><a href="#requirements">Requirements</a
          ></h2
        ><ul
          ><li>macOS 14 or later.</li
          ><li>A Mac with Apple silicon or an Intel processor.</li
          ></ul
        ></section
      ><section id="install-deck"
        ><h2
          ><a href="#install-deck">Install ZedLike</a
          ></h2
        ><p>Download ZedLike from <a href="/download" rel="noopener">the ZedLike download page</a>, or install it with Homebrew:</p
        ><pre tabindex="0"
          ><code>brew install --cask yuzeguitarist/deck/deckclip</code
          ></pre
        ><p>If you downloaded the app, move <strong>ZedLike</strong> to the <strong>Applications</strong> folder, then open it.</p
        ><p>The first time ZedLike starts, a welcome window helps you set it up: open at login, the shortcut, how long to keep items, the permission to paste, and importing the history of other clipboard apps. ZedLike has no Dock icon. It lives in the menu bar.</p
        ></section
      ><section id="grant-accessibility-permission"
        ><h2
          ><a href="#grant-accessibility-permission">Grant Accessibility permission</a
          ></h2
        ><p>ZedLike needs Accessibility permission to paste into other apps. Without it, ZedLike can still copy an item to the clipboard, but you paste it yourself with <strong>⌘V</strong>.</p
        ><aside data-alert="note"
          ><strong>Note</strong
          ><p>macOS 27 calls this permission <strong>Device Control and Data Access</strong>. Earlier versions call it <strong>Accessibility</strong>.</p
          ></aside
        ><ol
          ><li>Click <strong>Open System Settings</strong> in the welcome window, or <strong>Open Settings</strong> under <strong>Permissions</strong> in <strong>Settings › General</strong>. The list opens in System Settings, with a small ZedLike window beside it.</li
          ><li>Drag <strong>ZedLike</strong> from the small window into the list. If ZedLike is already in the list, turn it on.</li
          ></ol
        ><p>You can also open <strong>System Settings › Privacy &amp; Security › Accessibility</strong> (<strong>Device Control and Data Access</strong> on macOS 27) yourself, click <strong>+</strong>, and add ZedLike from <strong>Applications</strong>.</p
        ><p>If ZedLike is already in the list with the switch on, but pasting does not work, remove it and add it again:</p
        ><ol
          ><li>Select <strong>ZedLike</strong> in the list.</li
          ><li>Click <strong>−</strong> to remove it.</li
          ><li>Click <strong>+</strong> and add ZedLike again, then turn it on.</li
          ></ol
        ><p>macOS treats ZedLike as a new app after its signature changes, so this can be needed after an update.</p
        ><p>You can check the current state in <strong>Settings › General</strong> under <strong>Permissions</strong>.</p
        ><p>Paste by typing, Cursor Assistant, and the double-tap shortcuts also use this permission.</p
        ><aside data-alert="note"
          ><strong>Note</strong
          ><p>If macOS asks you to allow Input Monitoring, allow it. ZedLike uses it to detect its keyboard shortcuts.</p
          ></aside
        ></section
      ><section id="upgrade-from-1-4-5-or-earlier"
        ><h2
          ><a href="#upgrade-from-1-4-5-or-earlier">Upgrade from 1.4.5 or earlier</a
          ></h2
        ><p>From version 1.4.6, ZedLike uses a new signature, and macOS treats it as a new app.</p
        ><ol
          ><li>Grant the permission again, as described above.</li
          ><li>If a Keychain prompt appears on first launch, enter your login password and choose <strong>Always Allow</strong>. If you deny it, encrypted history stays unreadable until you allow access.</li
          ></ol
        ><p>If you upgrade from 1.4.5 or earlier, the shortcut that opens ZedLike stays <strong>⌘P</strong>. New installs use <strong>⌘⇧V</strong>. You can change it in <strong>Settings › Shortcuts</strong>.</p
        ></section
      ><section id="the-menu-bar-icon"
        ><h2
          ><a href="#the-menu-bar-icon">The menu bar icon</a
          ></h2
        ><p>Click the ZedLike icon in the menu bar to show or hide the panel. Right-click it for a menu:</p
        ><ul
          ><li
            ><strong>Show ZedLike</strong
            ></li
          ><li
            ><strong>Pause Recording</strong>, with a submenu: <strong>Resume Recording</strong>, <strong>Pause for 5 minutes</strong>, <strong>Pause for 15 minutes</strong>, <strong>Pause for 30 minutes</strong>, <strong>Pause for 1 hour</strong>, and <strong>Pause until manually resumed</strong
            ></li
          ><li
            ><strong>Settings...</strong
            ></li
          ><li
            ><strong>Feedback</strong
            ></li
          ><li
            ><strong>Check for Updates</strong
            ></li
          ><li
            ><strong>Quit ZedLike</strong
            ></li
          ></ul
        ><p>To hide the icon, turn off <strong>Show in Menu Bar</strong> in <strong>Settings › General</strong>. You can still open ZedLike with its keyboard shortcut.</p
        ></section
      ><section id="launch-at-login"
        ><h2
          ><a href="#launch-at-login">Launch at login</a
          ></h2
        ><p>Turn on <strong>Open at Login</strong> in <strong>Settings › General</strong> to start ZedLike when you log in.</p
        ></section
      ><section id="updates"
        ><h2
          ><a href="#updates">Updates</a
          ></h2
        ><p>ZedLike checks for updates automatically and notifies you when one is available. To check yourself, choose <strong>Check for Updates</strong> in <strong>Settings › About</strong> or in the menu bar menu.</p
        ></section
      ><section id="uninstall"
        ><h2
          ><a href="#uninstall">Uninstall</a
          ></h2
        ><ol
          ><li>Quit ZedLike from the menu bar menu.</li
          ><li>Delete <strong>ZedLike</strong> from the <strong>Applications</strong> folder.</li
          ><li>Optional: delete <code>~/Library/Application Support/ZedLike</code> to remove your history.</li
          ></ol
        ><p>If you installed with Homebrew, run <code>brew uninstall --cask deckclip</code> instead of step 2.</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html">Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/docs"
          ><span>Previous</span>ZedLike user guide</a
        ><a class="deck-docs-next" href="/docs/get-started/quick-start"
          ><span>Next</span>Quick start</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#requirements" data-spy="requirements">Requirements</a
      ><a href="#install-deck" data-spy="install-deck">Install ZedLike</a
      ><a href="#grant-accessibility-permission" data-spy="grant-accessibility-permission">Grant Accessibility permission</a
      ><a href="#upgrade-from-1-4-5-or-earlier" data-spy="upgrade-from-1-4-5-or-earlier">Upgrade from 1.4.5 or earlier</a
      ><a href="#the-menu-bar-icon" data-spy="the-menu-bar-icon">The menu bar icon</a
      ><a href="#launch-at-login" data-spy="launch-at-login">Launch at login</a
      ><a href="#updates" data-spy="updates">Updates</a
      ><a href="#uninstall" data-spy="uninstall">Uninstall</a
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
  "/docs/get-started/migrate": {
    locale: "en",
    title: "Migrate from another app — Docs — ZedLike",
    description: "Import your clipboard history from Paste, Maccy, PasteNow, Flycut, PasteBar or CliperX, and back up ZedLike's own history.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
        ><a href="/docs/get-started/installation">Installation</a
        ><a href="/docs/get-started/quick-start">Quick start</a
        ><a href="/docs/get-started/migrate" aria-current="page">Migrate from another app</a></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
        ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
        ><a href="/docs/guides/previews">Previews and smart detection</a
        ><a href="/docs/guides/privacy">Privacy and security</a
        ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
        ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
        ><a href="/docs/automation/ai-assistant">AI assistant</a></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax">Search syntax</a
        ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary
        ><span>Documentation</span><span class="deck-docs-current">Migrate from another app</span></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
          ><a href="/docs/get-started/installation">Installation</a
          ><a href="/docs/get-started/quick-start">Quick start</a
          ><a href="/docs/get-started/migrate" aria-current="page">Migrate from another app</a></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
          ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
          ><a href="/docs/guides/previews">Previews and smart detection</a
          ><a href="/docs/guides/privacy">Privacy and security</a
          ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
          ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
          ><a href="/docs/automation/ai-assistant">AI assistant</a></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax">Search syntax</a
          ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>Migrate from another app</h1
      ><p
        >Import your clipboard history from Paste, Maccy, PasteNow, Flycut, PasteBar or CliperX, and back up ZedLike's own history.</p
      ></header
    ><div class="deck-docs-body"
      ><p
        >ZedLike can import the history of six other clipboard apps. It reads their local data and leaves the originals untouched.</p
      ><section id="supported-apps"
        ><h2><a href="#supported-apps">Supported apps</a></h2
        ><ul
          ><li>Paste</li
          ><li>Maccy</li
          ><li>PasteNow</li
          ><li>Flycut</li
          ><li>PasteBar</li
          ><li>CliperX</li></ul
        ></section
      ><section id="import-your-history"
        ><h2><a href="#import-your-history">Import your history</a></h2
        ><p
          >The welcome window offers the import the first time you open ZedLike. Later, you find it in <strong>Settings › Storage</strong>.</p
        ><ol
          ><li>Open <strong>Settings › Storage</strong>.</li
          ><li
            >Under <strong>Data Management</strong>, click <strong>Import from Other Apps</strong>. ZedLike looks for the apps and shows the number of items each one has.</li
          ><li>Click <strong>Import</strong> next to an app, or <strong>Import All</strong>.</li></ol
        ><p
          >The import continues if you close the window. If an app is not in the list, check that it is installed and has history, then click <strong>Search Again</strong>.</p
        ><p>You do not need to quit the other app first. ZedLike only reads its data.</p
        ><p
          >If Biometric Protection is on, ZedLike asks you to authenticate before importing from Maccy or CliperX. See <a href="/docs/guides/privacy">Privacy and security</a>.</p
        ></section
      ><section id="what-is-imported"
        ><h2><a href="#what-is-imported">What is imported</a></h2
        ><ul
          ><li
            >Text, rich text, files, and images, as far as each app stores them. Flycut stores only text, so only text comes from Flycut.</li
          ><li
            >The original copy time. Imported items keep their timestamps, so they appear further down the panel. Search or scroll to find them.</li
          ><li>The source app of each item, when ZedLike can identify it.</li></ul
        ></section
      ><section id="what-is-not-imported"
        ><h2><a href="#what-is-not-imported">What is not imported</a></h2
        ><p
          >Pins, tags, favorites, and groups from the other app are not carried over. Every imported item arrives untagged. In Flycut, favorites are imported as ordinary items.</p
        ></section
      ><section id="back-up-deck-s-own-history"
        ><h2><a href="#back-up-deck-s-own-history">Back up ZedLike's own history</a></h2
        ><p>Use export and import to move your history to another Mac or keep a copy.</p
        ><ol
          ><li>Open <strong>Settings › Storage</strong>.</li
          ><li
            >In <strong>Data Management</strong>, click <strong>Export</strong> next to <strong>Export Clipboard History</strong>.</li
          ><li>Choose where to save the <code>.json</code> file.</li></ol
        ><p
          >To restore, click <strong>Import</strong> next to <strong>Import Clipboard History</strong> and choose the file.</p
        ><aside data-alert="warning"
          ><strong>Warning</strong
          ><p
            >The exported file is plain-text JSON. It is not encrypted, even if Biometric Protection is on. Anyone who opens the file can read your history. Store it somewhere safe and delete it when you no longer need it.</p
          ></aside
        ><p>The export contains your items and their tag IDs. It does not contain tag names or colors.</p
        ><p>If Biometric Protection is on, ZedLike asks you to authenticate before exporting or importing.</p
        ><aside data-alert="note"
          ><strong>Note</strong
          ><p
            ><strong>Recovery Backup</strong> in the same tab is a different feature. It is a safety copy ZedLike uses to recover from a damaged database, not a file you can move to another Mac.</p
          ></aside
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/docs/get-started/quick-start"><span>Previous</span>Quick start</a
        ><a class="deck-docs-next" href="/docs/guides/history"
          ><span>Next</span>History and organization</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#supported-apps" data-spy="supported-apps">Supported apps</a
      ><a href="#import-your-history" data-spy="import-your-history">Import your history</a
      ><a href="#what-is-imported" data-spy="what-is-imported">What is imported</a
      ><a href="#what-is-not-imported" data-spy="what-is-not-imported">What is not imported</a
      ><a href="#back-up-deck-s-own-history" data-spy="back-up-deck-s-own-history"
        >Back up ZedLike's own history</a
      ></span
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
  "/docs/get-started/quick-start": {
    locale: "en",
    title: "Quick start — Docs — ZedLike",
    description: "Copy something, open the panel, search, and paste it in a few steps.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
        ><a href="/docs/get-started/installation">Installation</a
        ><a href="/docs/get-started/quick-start" aria-current="page">Quick start</a
        ><a href="/docs/get-started/migrate">Migrate from another app</a></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
        ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
        ><a href="/docs/guides/previews">Previews and smart detection</a
        ><a href="/docs/guides/privacy">Privacy and security</a
        ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
        ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
        ><a href="/docs/automation/ai-assistant">AI assistant</a></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax">Search syntax</a
        ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>Documentation</span><span class="deck-docs-current">Quick start</span></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
          ><a href="/docs/get-started/installation">Installation</a
          ><a href="/docs/get-started/quick-start" aria-current="page">Quick start</a
          ><a href="/docs/get-started/migrate">Migrate from another app</a></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
          ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
          ><a href="/docs/guides/previews">Previews and smart detection</a
          ><a href="/docs/guides/privacy">Privacy and security</a
          ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
          ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
          ><a href="/docs/automation/ai-assistant">AI assistant</a></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax">Search syntax</a
          ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>Quick start</h1><p>Copy something, open the panel, search, and paste it in a few steps.</p></header
    ><div class="deck-docs-body"
      ><p
        >This page assumes ZedLike is installed and has Accessibility permission. See <a href="/docs/get-started/installation">Installation</a> if not.</p
      ><section id="copy-find-and-paste"
        ><h2><a href="#copy-find-and-paste">Copy, find, and paste</a></h2
        ><ol
          ><li>Copy some text in any app, as you normally do with <strong>⌘C</strong>.</li
          ><li>Switch to the app where you want to paste it and place the cursor.</li
          ><li>Press <strong>⌘⇧V</strong> to open the ZedLike panel. The newest item is selected.</li
          ><li
            >Press the arrow keys to move through your history. With the panel at the bottom of the screen, use <strong>←</strong> and <strong>→</strong>.</li
          ><li>Press <strong>Return</strong> to paste the selected item into the app.</li></ol
        ><p
          >ZedLike closes the panel and pastes. Press <strong>Esc</strong> to close the panel without pasting.</p
        ></section
      ><section id="search"
        ><h2><a href="#search">Search</a></h2
        ><p
          >Start typing as soon as the panel opens. The text goes into the search field and the list narrows as you type.</p
        ><ol
          ><li>Type a few letters of what you are looking for.</li
          ><li>Press <strong>Return</strong> to move from the search field to the results.</li
          ><li>Press <strong>Return</strong> again to paste the selected result.</li></ol
        ><p
          >Press <strong>Esc</strong> once to clear the search, again to return to the list, and a third time to close the panel.</p
        ></section
      ><section id="other-ways-to-paste"
        ><h2><a href="#other-ways-to-paste">Other ways to paste</a></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>Keys</th><th>What happens</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>⇧Return</strong></td
                ><td>Pastes the selected item as plain text.</td></tr
              ><tr
                ><td><strong>⌘1</strong> to <strong>⌘9</strong></td
                ><td
                  >Pastes the first nine items directly. Hold <strong>⌘</strong> to see the numbers on the cards.</td
                ></tr
              ><tr
                ><td><strong>Space</strong></td
                ><td>Shows a preview of the selected item.</td></tr
              ></tbody
            ></table
          ></div
        ><p>The number keys work while the list has focus, not the search field.</p></section
      ><section id="where-to-go-next"
        ><h2><a href="#where-to-go-next">Where to go next</a></h2
        ><ul
          ><li><a href="/docs/guides/history">History and organization</a>: tags, retention, and storage.</li
          ><li><a href="/docs/guides/search">Search</a>: search modes and search rules.</li
          ><li><a href="/docs/guides/paste">Paste</a>: queue mode, paste by typing, and more.</li
          ><li><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a>: the full list.</li
          ><li
            ><a href="/docs/get-started/migrate">Migrate from another app</a>: bring over your existing history.</li
          ></ul
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/docs/get-started/installation"><span>Previous</span>Installation</a
        ><a class="deck-docs-next" href="/docs/get-started/migrate"
          ><span>Next</span>Migrate from another app</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#copy-find-and-paste" data-spy="copy-find-and-paste">Copy, find, and paste</a
      ><a href="#search" data-spy="search">Search</a
      ><a href="#other-ways-to-paste" data-spy="other-ways-to-paste">Other ways to paste</a
      ><a href="#where-to-go-next" data-spy="where-to-go-next">Where to go next</a></span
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
  "/docs/guides/history": {
    locale: "en",
    title: "History and organization — Docs — ZedLike",
    description: "What ZedLike records, and how to rename, tag, keep, delete, export, and store your history.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
        ><a href="/docs/get-started/installation">Installation</a
        ><a href="/docs/get-started/quick-start">Quick start</a
        ><a href="/docs/get-started/migrate">Migrate from another app</a></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2><a href="/docs/guides/history" aria-current="page">History and organization</a
        ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
        ><a href="/docs/guides/previews">Previews and smart detection</a
        ><a href="/docs/guides/privacy">Privacy and security</a
        ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
        ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
        ><a href="/docs/automation/ai-assistant">AI assistant</a></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax">Search syntax</a
        ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary
        ><span>Documentation</span><span class="deck-docs-current">History and organization</span></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
          ><a href="/docs/get-started/installation">Installation</a
          ><a href="/docs/get-started/quick-start">Quick start</a
          ><a href="/docs/get-started/migrate">Migrate from another app</a></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2><a href="/docs/guides/history" aria-current="page">History and organization</a
          ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
          ><a href="/docs/guides/previews">Previews and smart detection</a
          ><a href="/docs/guides/privacy">Privacy and security</a
          ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
          ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
          ><a href="/docs/automation/ai-assistant">AI assistant</a></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax">Search syntax</a
          ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>History and organization</h1
      ><p>What ZedLike records, and how to rename, tag, keep, delete, export, and store your history.</p></header
    ><div class="deck-docs-body"
      ><section id="what-deck-records"
        ><h2><a href="#what-deck-records">What ZedLike records</a></h2
        ><p
          >ZedLike records everything you copy: text, rich text, images, files, links, colors, and code. Each item appears as a card in the panel with the app it came from and when you copied it.</p
        ><p
          >Use the chips above or beside the list to filter by kind: <strong>All</strong>, <strong>Text</strong>, <strong>Images</strong>, <strong>File</strong>, and <strong>Important</strong>, plus any tags you create.</p
        ><p
          >To stop recording for a while, choose <strong>Pause Recording</strong> in the menu bar menu.</p
        ></section
      ><section id="layout"
        ><h2><a href="#layout">Layout</a></h2
        ><p
          >By default the panel sits at the bottom of the screen with cards in a row. To use a side panel with a vertical list:</p
        ><ol
          ><li>Open <strong>Settings › General</strong>.</li
          ><li>Set <strong>Layout Mode</strong> to <strong>Vertical Mode</strong>.</li
          ><li
            >Set <strong>Vertical Panel Side</strong> to <strong>Left</strong> or <strong>Right</strong>.</li
          ></ol
        ><p
          >ZedLike closes the panel when you change the layout. Open it again to see the new layout.</p
        ></section
      ><section id="keep-items-important-and-temporary"
        ><h2><a href="#keep-items-important-and-temporary">Keep items: Important and Temporary</a></h2
        ><p>Right-click an item to change how ZedLike treats it:</p
        ><ul
          ><li
            ><strong>Mark as Important</strong> keeps the item out of automatic cleanup and lists it under the <strong>Important</strong> chip. Choose <strong>Remove Important</strong> to undo it.</li
          ><li
            ><strong>Mark as Temporary</strong> deletes the item right after you paste it. Choose <strong>Remove Temporary</strong> to undo it.</li
          ></ul
        ></section
      ><section id="rename-an-item"
        ><h2><a href="#rename-an-item">Rename an item</a></h2
        ><ol
          ><li>Right-click the item and choose <strong>Rename</strong>.</li
          ><li>Type a title and press <strong>Return</strong>. Press <strong>Esc</strong> to cancel.</li></ol
        ><p>Clear the title to remove it. Titles show on the card and are included in search.</p></section
      ><section id="tags"
        ><h2><a href="#tags">Tags</a></h2
        ><p>Tags group items. In the item menu they are called groups.</p
        ><ol
          ><li>Click the <strong>+</strong> button at the end of the chip row.</li
          ><li>Type a name, such as <code>Work</code>, and press <strong>Return</strong>.</li
          ><li>Right-click the item, choose <strong>Add to Group</strong>, and pick the tag.</li></ol
        ><p
          >Right-click a tag chip to choose <strong>Edit</strong>, change its color, or <strong>Delete</strong> it. Deleting a tag keeps its items in your history. To take an item out of a tag, right-click it and choose <strong>Remove from Group</strong>.</p
        ><p
          >Press <strong>Tab</strong> and <strong>⇧Tab</strong> in the panel to move between chips.</p
        ></section
      ><section id="delete-items"
        ><h2><a href="#delete-items">Delete items</a></h2
        ><p
          >Select an item and press <strong>⌫</strong> to delete it. To ask for confirmation first, turn on <strong>Ask Before Deleting</strong> in <strong>Settings › General</strong>.</p
        ></section
      ><section id="keep-history-for-a-set-time"
        ><h2><a href="#keep-history-for-a-set-time">Keep history for a set time</a></h2
        ><p
          >Open <strong>Settings › Storage</strong>. Under <strong>History</strong>, choose <strong>Keep Items For</strong>:</p
        ><ul
          ><li>1 day</li
          ><li>3 days</li
          ><li>7 days</li
          ><li>14 days</li
          ><li>30 days (default)</li
          ><li>90 days</li
          ><li>1 year</li
          ><li><strong>Keep Forever</strong></li></ul
        ><p
          >ZedLike deletes older items after you close the panel. Items with a tag, including <strong>Important</strong>, are kept.</p
        ><h3>Clean up now</h3
        ><p
          >In <strong>Settings › Storage</strong>, under <strong>Maintenance</strong>, click <strong>Optimize</strong> to remove expired items and items whose files are missing, and to optimize the database. For five minutes afterward you can undo the cleanup.</p
        ></section
      ><section id="storage-location"
        ><h2><a href="#storage-location">Storage location</a></h2
        ><p
          >Your history is stored in <code>~/Library/Application Support/ZedLike</code>. <strong>Settings › Storage</strong> shows the location and an <strong>Open</strong> button.</p
        ><p>To store it elsewhere, such as on an external disk:</p
        ><ol
          ><li>Open <strong>Settings › Storage</strong>.</li
          ><li>Turn on <strong>Use Custom Storage Location</strong>.</li
          ><li>Click <strong>Select...</strong> and choose a folder.</li></ol
        ><p
          >ZedLike copies your existing data to the new folder and keeps the original. Delete the original yourself once everything looks right.</p
        ></section
      ><section id="export-import-and-clear"
        ><h2><a href="#export-import-and-clear">Export, import, and clear</a></h2
        ><p>Under <strong>Data Management</strong> in <strong>Settings › Storage</strong>:</p
        ><ul
          ><li
            ><strong>Export Clipboard History</strong> saves your history as a JSON file. The file is not encrypted, so keep it somewhere safe.</li
          ><li><strong>Import Clipboard History</strong> restores items from a file you exported.</li
          ><li
            ><strong>Clear All Data</strong> deletes your whole clipboard history. ZedLike asks you to confirm, and this cannot be undone.</li
          ></ul
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/docs/get-started/migrate"><span>Previous</span>Migrate from another app</a
        ><a class="deck-docs-next" href="/docs/guides/search"><span>Next</span>Search</a></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#what-deck-records" data-spy="what-deck-records">What ZedLike records</a
      ><a href="#layout" data-spy="layout">Layout</a
      ><a href="#keep-items-important-and-temporary" data-spy="keep-items-important-and-temporary"
        >Keep items: Important and Temporary</a
      ><a href="#rename-an-item" data-spy="rename-an-item">Rename an item</a
      ><a href="#tags" data-spy="tags">Tags</a><a href="#delete-items" data-spy="delete-items">Delete items</a
      ><a href="#keep-history-for-a-set-time" data-spy="keep-history-for-a-set-time"
        >Keep history for a set time</a
      ><a href="#storage-location" data-spy="storage-location">Storage location</a
      ><a href="#export-import-and-clear" data-spy="export-import-and-clear"
        >Export, import, and clear</a
      ></span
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
  "/docs/guides/lan-sharing": {
    locale: "en",
    title: "Share between Macs — Docs — ZedLike",
    description: "Send items and groups to other Macs on your network, with or without a verification code.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
        ><a href="/docs/get-started/installation">Installation</a
        ><a href="/docs/get-started/quick-start">Quick start</a
        ><a href="/docs/get-started/migrate">Migrate from another app</a></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
        ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
        ><a href="/docs/guides/previews">Previews and smart detection</a
        ><a href="/docs/guides/privacy">Privacy and security</a
        ><a href="/docs/guides/lan-sharing" aria-current="page">Share between Macs</a></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
        ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
        ><a href="/docs/automation/ai-assistant">AI assistant</a></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax">Search syntax</a
        ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>Documentation</span><span class="deck-docs-current">Share between Macs</span></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
          ><a href="/docs/get-started/installation">Installation</a
          ><a href="/docs/get-started/quick-start">Quick start</a
          ><a href="/docs/get-started/migrate">Migrate from another app</a></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
          ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
          ><a href="/docs/guides/previews">Previews and smart detection</a
          ><a href="/docs/guides/privacy">Privacy and security</a
          ><a href="/docs/guides/lan-sharing" aria-current="page">Share between Macs</a></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
          ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
          ><a href="/docs/automation/ai-assistant">AI assistant</a></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax">Search syntax</a
          ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>Share between Macs</h1
      ><p
        >Send items and groups to other Macs on your network, with or without a verification code.</p
      ></header
    ><div class="deck-docs-body"
      ><p
        >LAN sharing sends clipboard items and groups directly between Macs on the same local network. Nothing goes through a server.</p
      ><section id="turn-it-on"
        ><h2><a href="#turn-it-on">Turn it on</a></h2
        ><ol
          ><li>Open <strong>Settings › LAN</strong>.</li
          ><li>Turn on <strong>Enable LAN Sharing</strong>.</li
          ><li>Turn it on in ZedLike on the other Mac too.</li></ol
        ><p
          >LAN sharing is off by default. Your Mac appears to others under <strong>Device Name</strong>, which is your Mac's name unless you change it. A new name takes effect the next time you turn LAN sharing off and on.</p
        ><p
          ><strong>This Mac</strong> shows your Mac's IP address, with a <strong>Copy IP Address</strong> button.</p
        ></section
      ><section id="connect-to-another-mac"
        ><h2><a href="#connect-to-another-mac">Connect to another Mac</a></h2
        ><ol
          ><li>Open <strong>Settings › LAN</strong> on both Macs.</li
          ><li
            >In <strong>Discovered Devices</strong>, find the other Mac. Click <strong>Search Again</strong> in <strong>Connected Devices</strong> if it is missing.</li
          ><li>Click <strong>Connect</strong>.</li
          ><li
            >On the other Mac, click <strong>Accept</strong> in the <strong>Connection Request</strong> window.</li
          ></ol
        ><p
          >The request is rejected automatically after 30 seconds. If it is rejected, the button shows <strong>Rejected, retry in</strong> a short time before you can try again.</p
        ><p
          >After you accept, ZedLike remembers the device under <strong>Remembered devices</strong>. Remembered devices connect automatically from then on, without a request. Click <strong>Forget This Device</strong> to remove one.</p
        ></section
      ><section id="security-verification"
        ><h2><a href="#security-verification">Security verification</a></h2
        ><p
          >If either Mac has Biometric Protection turned on, ZedLike asks for a 6-digit code before the first transfer. See <a href="/docs/guides/privacy">Privacy and security</a>.</p
        ><ol
          ><li>Start sending an item to the other Mac.</li
          ><li
            >On the receiving Mac, a <strong>Security Verification</strong> window shows a 6-digit code. The code refreshes every 20 seconds.</li
          ><li
            >On the sending Mac, type the code in the window that asks for the code shown on the other Mac, then click <strong>Verify</strong>.</li
          ></ol
        ><p
          >The verification times out after 60 seconds. Once verified, the transfer is encrypted. You enter a new code each time the Macs reconnect.</p
        ><p>When neither Mac has Biometric Protection on, no code is needed.</p></section
      ><section id="send-an-item"
        ><h2><a href="#send-an-item">Send an item</a></h2
        ><ol
          ><li>Right-click an item.</li
          ><li>Choose <strong>Send to</strong>, then the device.</li></ol
        ><p
          >Text, rich text, code, links, colors, images, files, and folders can be sent. The item keeps its tag and its timestamp.</p
        ><p
          >The <strong>Send to</strong> menu appears only while LAN sharing is on. If no device is connected, it shows <strong>No devices available</strong> and <strong>Go to Settings to add device</strong>.</p
        ></section
      ><section id="send-a-group"
        ><h2><a href="#send-a-group">Send a group</a></h2
        ><ol
          ><li>Right-click the group's chip.</li
          ><li>Choose <strong>Shared Group</strong>, then the device.</li></ol
        ><p
          >Over automatic connections, the group arrives with its name, color, and items. Over a direct IP connection, the items are sent one by one.</p
        ></section
      ><section id="receive-items"
        ><h2><a href="#receive-items">Receive items</a></h2
        ><p
          >Items from a connected Mac go straight into your history. Received files are saved in a <code>LANReceived</code> folder next to your history data, and ZedLike deletes them after 30 days. Deleting an item also deletes its received files.</p
        ></section
      ><section id="connect-by-ip-address"
        ><h2><a href="#connect-by-ip-address">Connect by IP address</a></h2
        ><p
          >Use this when automatic discovery does not find the other Mac, for example on a VPN or a restricted network. ZedLike shows a <strong>VPN Connected</strong> notice in that case.</p
        ><ol
          ><li>Turn on <strong>Enable LAN Sharing</strong> on both Macs.</li
          ><li>On one Mac, open <strong>Settings › LAN</strong>.</li
          ><li
            >Under <strong>Add Device Manually</strong>, enter the other Mac's IPv4 address in <strong>IP Address</strong>, such as <code>192.168.1.100</code>.</li
          ><li>Optionally enter a <strong>Device Name</strong>.</li
          ><li>Click <strong>Add Device</strong>.</li></ol
        ><p
          >The device appears under <strong>Direct IP Connection Devices</strong>. Use <strong>Reconnect</strong> if it drops, or <strong>Delete</strong> to remove it.</p
        ><p
          >ZedLike listens on TCP port <code>51234</code>. If that port is busy, it uses <code>51235</code>, <code>51236</code>, or <code>51237</code>. If a firewall sits between the Macs, allow these four ports.</p
        ><p
          >When you receive an item over a direct connection and Biometric Protection is off, a <strong>Content received</strong> window asks you to <strong>Receive</strong> or <strong>Reject</strong> it.</p
        ><h3>Pairing keys</h3
        ><p>If Biometric Protection is on, a direct connection needs a pairing key instead.</p
        ><ol
          ><li
            >In the <strong>Device Pairing</strong> window, copy <strong>Your pairing key</strong> and send it to the other person.</li
          ><li>Paste their key into <strong>Peer's Pairing Key</strong>.</li
          ><li>Click <strong>Pair</strong>.</li></ol
        ><p
          >Both Macs must enter each other's key. You can change a key later from the device's <strong>Pairing Key</strong> action.</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/docs/guides/privacy"><span>Previous</span>Privacy and security</a
        ><a class="deck-docs-next" href="/docs/automation/smart-rules"
          ><span>Next</span>Smart rules and script plugins</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#turn-it-on" data-spy="turn-it-on">Turn it on</a
      ><a href="#connect-to-another-mac" data-spy="connect-to-another-mac">Connect to another Mac</a
      ><a href="#security-verification" data-spy="security-verification">Security verification</a
      ><a href="#send-an-item" data-spy="send-an-item">Send an item</a
      ><a href="#send-a-group" data-spy="send-a-group">Send a group</a
      ><a href="#receive-items" data-spy="receive-items">Receive items</a
      ><a href="#connect-by-ip-address" data-spy="connect-by-ip-address">Connect by IP address</a></span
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
  "/docs/guides/paste": {
    locale: "en",
    title: "Paste — Docs — ZedLike",
    description: "Paste items as they are or as plain text, and use quick paste, queue mode, paste by typing, and Cursor Assistant.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
        ><a href="/docs/get-started/installation">Installation</a
        ><a href="/docs/get-started/quick-start">Quick start</a
        ><a href="/docs/get-started/migrate">Migrate from another app</a></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
        ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste" aria-current="page">Paste</a
        ><a href="/docs/guides/previews">Previews and smart detection</a
        ><a href="/docs/guides/privacy">Privacy and security</a
        ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
        ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
        ><a href="/docs/automation/ai-assistant">AI assistant</a></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax">Search syntax</a
        ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>Documentation</span><span class="deck-docs-current">Paste</span></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
          ><a href="/docs/get-started/installation">Installation</a
          ><a href="/docs/get-started/quick-start">Quick start</a
          ><a href="/docs/get-started/migrate">Migrate from another app</a></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
          ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste" aria-current="page">Paste</a
          ><a href="/docs/guides/previews">Previews and smart detection</a
          ><a href="/docs/guides/privacy">Privacy and security</a
          ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
          ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
          ><a href="/docs/automation/ai-assistant">AI assistant</a></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax">Search syntax</a
          ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>Paste</h1
      ><p
        >Paste items as they are or as plain text, and use quick paste, queue mode, paste by typing, and Cursor Assistant.</p
      ></header
    ><div class="deck-docs-body"
      ><section id="paste-an-item"
        ><h2><a href="#paste-an-item">Paste an item</a></h2
        ><p
          >Select an item and press <strong>Return</strong>, or double-click it. ZedLike closes the panel and pastes into the app you were using.</p
        ><p
          >Pasting into other apps needs Accessibility permission. Without it, ZedLike copies the item to the clipboard and you paste with <strong>⌘V</strong>. See <a href="/docs/get-started/installation">Installation</a>.</p
        ><p
          >If double-clicking or <strong>Return</strong> only copies, check that <strong>Double-Click to Paste</strong> is on in <strong>Settings › General</strong>.</p
        ></section
      ><section id="paste-as-plain-text"
        ><h2><a href="#paste-as-plain-text">Paste as plain text</a></h2
        ><p
          >Press <strong>⇧Return</strong> to paste without formatting. You can also right-click a text item and choose <strong>Paste as Plain Text</strong>.</p
        ><p
          >Two options in <strong>Settings › General</strong>, under <strong>Smart Features</strong>, adjust text as you paste. Both are on by default:</p
        ><ul
          ><li
            ><strong>Remove Formatting When Pasting</strong> removes formatting in apps such as Word and Excel. In rich-text editors, it keeps styles but removes background color.</li
          ><li
            ><strong>Remove Extra Line Breaks</strong> removes hard line breaks from text copied out of PDFs and web pages.</li
          ></ul
        ></section
      ><section id="convert-and-paste"
        ><h2><a href="#convert-and-paste">Convert and paste</a></h2
        ><p
          >Right-click a text item and choose <strong>Convert and Paste</strong> to change the text as you paste it, for example to format JSON or encode Base64. Script plugins you installed appear in the same menu. For the list of transforms, see <a href="/docs/automation/smart-rules">Smart Rules</a>.</p
        ></section
      ><section id="quick-paste"
        ><h2><a href="#quick-paste">Quick paste</a></h2
        ><p
          >Hold <strong>⌘</strong> in the panel to see numbers 1 to 9 on the first nine cards. Press <strong>⌘1</strong> to <strong>⌘9</strong> to paste one at once.</p
        ><p
          >To use <strong>⌥</strong> or <strong>⌃</strong> instead, open <strong>Settings › Shortcuts</strong> and change <strong>Quick Paste Modifier</strong>.</p
        ></section
      ><section id="queue-mode"
        ><h2><a href="#queue-mode">Queue mode</a></h2
        ><p>Queue mode pastes several items one after another.</p
        ><ol
          ><li
            >Open the panel and press <strong>⌥Q</strong>. A bar at the bottom shows <strong>Queue Mode</strong>.</li
          ><li
            >Press <strong>⌘1</strong> to <strong>⌘9</strong> to add items in the order you want. Press the same keys again to remove an item.</li
          ><li
            >Press <strong>Esc</strong> to close the panel and switch to the app where you want the items.</li
          ><li
            >Press <strong>⌃⌘V</strong> to paste the first item, and again for each next item. A small window shows how many remain.</li
          ></ol
        ><p
          >Queue mode ends after the last item. To leave early, press <strong>⌥Q</strong> in the panel or click <strong>Quit</strong> in the bar. <strong>Clear</strong> empties the queue.</p
        ><p>In <strong>Settings › Shortcuts</strong>, under <strong>Queue Mode</strong>, you can:</p
        ><ul
          ><li>change <strong>Paste in Order</strong>, or clear it to turn it off</li
          ><li
            >set <strong>Number From</strong> to <strong>Leftmost card</strong> or <strong>Focused card</strong>, so the numbers start from the first card or from the selected one</li
          ></ul
        ><p
          >If you upgraded from 1.4.5 or earlier, the sequential paste shortcut is <strong>⌘⇧V</strong>.</p
        ></section
      ><section id="paste-by-typing"
        ><h2><a href="#paste-by-typing">Paste by typing</a></h2
        ><p
          >Some places block pasting, such as certain remote screens and login fields. Paste by typing types the clipboard text one character at a time instead.</p
        ><ol
          ><li>Copy the text.</li
          ><li>Click in the place you want to type.</li
          ><li>Press <strong>⌘⌥V</strong>.</li></ol
        ><p
          >ZedLike types the current clipboard text, not the item selected in the panel. It handles up to 5,000 characters, and line breaks are typed as <strong>⇧Return</strong>.</p
        ><p
          >To stop, press <strong>Esc</strong>, press <strong>⌘⌥V</strong> again, or click, scroll, or type anything. Typing also stops when the screen locks or the Mac sleeps.</p
        ><p
          >It needs Accessibility permission. To change the shortcut or turn it off, open <strong>Settings › Shortcuts</strong> and find <strong>Paste by Typing</strong>.</p
        ></section
      ><section id="cursor-assistant"
        ><h2><a href="#cursor-assistant">Cursor Assistant</a></h2
        ><p>Cursor Assistant shows a small menu of clipboard items next to your text cursor in any app.</p
        ><ol
          ><li
            >Open <strong>Settings › Cursor Assistant</strong> and turn on <strong>Enable Cursor Assistant</strong>.</li
          ><li
            >In any app, optionally type a trigger word such as <code>json</code>, <code>url</code>, or <code>img</code>.</li
          ><li>Press <strong>⇧</strong> three times quickly.</li
          ><li
            >Pick an item with <strong>↑</strong> and <strong>↓</strong>, or press <strong>1</strong> to <strong>9</strong>, then press <strong>Return</strong>.</li
          ></ol
        ><p
          >ZedLike removes the trigger word and pastes the item. Without a trigger word, the menu shows your five most recent items. Press <strong>Esc</strong> to close it.</p
        ><p
          >Built-in trigger words filter by kind: <code>json</code> and <code>code</code> for code, <code>url</code> and <code>link</code> for links, <code>img</code> and <code>image</code> for images, <code>file</code> for files, <code>color</code> for colors, and <code>text</code> for text. Add your own under <strong>Custom Trigger Words</strong>.</p
        ><p
          >To use another key for the triple press, change <strong>Trigger Key</strong>, or set a <strong>Custom Trigger Key</strong> such as <strong>⌘K</strong>. Cursor Assistant needs Accessibility permission.</p
        ></section
      ><section id="template-library"
        ><h2><a href="#template-library">Template library</a></h2
        ><p
          >A template library is a named collection of phrases and other items you reuse. Cursor Assistant shows a library when you type its trigger word.</p
        ><ol
          ><li>Open <strong>Settings › Template Library</strong> and click <strong>New Library</strong>.</li
          ><li>Name the library and pick a color.</li
          ><li
            >Add content with <strong>Add Phrase</strong>, or right-click an item in the panel and choose <strong>Add to Template Library</strong>.</li
          ><li
            >Open <strong>Settings › Cursor Assistant</strong> and link a trigger word to the library.</li
          ></ol
        ><p
          >Type the trigger word in any app, press <strong>⇧</strong> three times, and choose from the library.</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/docs/guides/search"><span>Previous</span>Search</a
        ><a class="deck-docs-next" href="/docs/guides/previews"
          ><span>Next</span>Previews and smart detection</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#paste-an-item" data-spy="paste-an-item">Paste an item</a
      ><a href="#paste-as-plain-text" data-spy="paste-as-plain-text">Paste as plain text</a
      ><a href="#convert-and-paste" data-spy="convert-and-paste">Convert and paste</a
      ><a href="#quick-paste" data-spy="quick-paste">Quick paste</a
      ><a href="#queue-mode" data-spy="queue-mode">Queue mode</a
      ><a href="#paste-by-typing" data-spy="paste-by-typing">Paste by typing</a
      ><a href="#cursor-assistant" data-spy="cursor-assistant">Cursor Assistant</a
      ><a href="#template-library" data-spy="template-library">Template library</a></span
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
  "/docs/guides/previews": {
    locale: "en",
    title: "Previews and smart detection — Docs — ZedLike",
    description: "Preview items, and see what ZedLike recognizes in text, images, links, and code.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
        ><a href="/docs/get-started/installation">Installation</a
        ><a href="/docs/get-started/quick-start">Quick start</a
        ><a href="/docs/get-started/migrate">Migrate from another app</a></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
        ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
        ><a href="/docs/guides/previews" aria-current="page">Previews and smart detection</a
        ><a href="/docs/guides/privacy">Privacy and security</a
        ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
        ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
        ><a href="/docs/automation/ai-assistant">AI assistant</a></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax">Search syntax</a
        ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary
        ><span>Documentation</span
        ><span class="deck-docs-current">Previews and smart detection</span></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
          ><a href="/docs/get-started/installation">Installation</a
          ><a href="/docs/get-started/quick-start">Quick start</a
          ><a href="/docs/get-started/migrate">Migrate from another app</a></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
          ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
          ><a href="/docs/guides/previews" aria-current="page">Previews and smart detection</a
          ><a href="/docs/guides/privacy">Privacy and security</a
          ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
          ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
          ><a href="/docs/automation/ai-assistant">AI assistant</a></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax">Search syntax</a
          ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>Previews and smart detection</h1
      ><p>Preview items, and see what ZedLike recognizes in text, images, links, and code.</p></header
    ><div class="deck-docs-body"
      ><section id="preview-an-item"
        ><h2><a href="#preview-an-item">Preview an item</a></h2
        ><p
          >Select an item and press <strong>Space</strong> to open its preview. While the preview is open, it follows your selection. Press <strong>Space</strong> again to close it. You can also right-click an item and choose <strong>Preview</strong>.</p
        ><p
          >The bar at the bottom of a preview shows the app the item came from and when you copied it. Depending on the item, it also has these buttons:</p
        ><ul
          ><li><strong>Open in IDE</strong> jumps to the file and line the text was copied from.</li
          ><li><strong>Copy Plain Text</strong> copies rendered Markdown as plain text.</li
          ><li><strong>Show QR Code</strong> shows a link as a QR code.</li
          ><li><strong>Copy OCR Text</strong> copies the text recognized in an image.</li></ul
        ></section
      ><section id="what-deck-detects"
        ><h2><a href="#what-deck-detects">What ZedLike detects</a></h2
        ><p>ZedLike labels each item when you copy it:</p
        ><ul
          ><li
            ><strong>Color</strong>: text that is exactly a hex color such as <code>#F80</code>, <code>#FF8800</code>, or <code>#FF880080</code>. The preview shows a swatch and the RGB values.</li
          ><li><strong>Link</strong>: text that is a complete URL.</li
          ><li
            ><strong>Code</strong>: text in one of these languages: Swift, Python, JavaScript, TypeScript, Java, C#, C++, Go, Rust, Ruby, PHP, HTML, CSS, SQL, Shell, JSON, XML, or YAML. The preview highlights the syntax.</li
          ><li
            ><strong>Image</strong>, <strong>File</strong>, <strong>Rich Text</strong>, and <strong>Text</strong> otherwise.</li
          ></ul
        ><p
          >You can search by these kinds with the <code>type:</code> and <code>lang:</code> rules. See <a href="/docs/reference/search-syntax">Search syntax</a>.</p
        ></section
      ><section id="details-in-text"
        ><h2><a href="#details-in-text">Details in text</a></h2
        ><p>For text, the preview lists what it finds, each with a copy button:</p
        ><ul
          ><li>email addresses</li
          ><li>phone numbers</li
          ><li>links</li
          ><li>IP addresses</li
          ><li>JWT tokens, with the header and payload decoded and formatted</li></ul
        ></section
      ><section id="instant-calculation"
        ><h2><a href="#instant-calculation">Instant calculation</a></h2
        ><p>When you copy a math expression, ZedLike shows the result on the card and in the preview.</p
        ><ul
          ><li><code>128*24</code> shows <code>= 3072</code>.</li
          ><li><code>(15 + 5) / 4</code> shows <code>= 5</code>.</li
          ><li><code>50%</code> shows <code>= 0.5</code>.</li
          ><li><code>sqrt(81)</code> and <code>pow(2, 8)</code> work.</li
          ><li><code>128*24=3072</code> is evaluated on the left of the <code>=</code>.</li></ul
        ><p
          >ZedLike calculates text of 3 to 100 characters that contains a number and an operator. Code, file paths, and dates are ignored. To turn this off, clear <strong>Instant Calculation</strong> in <strong>Settings › General</strong>.</p
        ></section
      ><section id="link-cleaning"
        ><h2><a href="#link-cleaning">Link cleaning</a></h2
        ><p
          >When you copy a web link, ZedLike removes tracking parameters such as <code>utm_source</code> and <code>fbclid</code> from it, so the link you paste is shorter. This is on by default. To turn it off, clear <strong>Remove Link Tracking</strong> in <strong>Settings › General</strong>.</p
        ></section
      ><section id="qr-codes"
        ><h2><a href="#qr-codes">QR codes</a></h2
        ><p
          >Right-click a link and choose <strong>Show QR Code</strong>, or click <strong>Show QR Code</strong> in its preview. Very long links cannot be turned into a QR code.</p
        ><p
          >ZedLike can also show a preview card for a link. This fetches the page, so you can turn it off with <strong>Show Link Previews</strong> in <strong>Settings › Privacy &amp; Security</strong>.</p
        ></section
      ><section id="text-in-images-ocr"
        ><h2><a href="#text-in-images-ocr">Text in images (OCR)</a></h2
        ><p
          >ZedLike reads the text in images you copy, on your Mac, so you can search for it. This happens automatically in the background and is skipped when macOS Low Power Mode is on.</p
        ><p>To copy the recognized text, right-click the image and choose <strong>Copy OCR Text</strong>.</p
        ><p
          >Change the options in <strong>Settings › General</strong> under <strong>Text Recognition</strong>:</p
        ><ul
          ><li
            ><strong>Recognition Quality</strong>: <strong>High Accuracy</strong> (default) or <strong>Fast</strong>.</li
          ><li
            ><strong>Text Correction</strong>: uses the system language model to correct results. On by default.</li
          ><li
            ><strong>Max Text Length</strong>: how many characters of recognized text to keep. The default is 10000.</li
          ><li
            ><strong>Recognition Languages</strong>: Chinese (Simplified), Chinese (Traditional), English, German, Japanese, and Korean. If none is selected, ZedLike uses the system default.</li
          ></ul
        ></section
      ><section id="figma"
        ><h2><a href="#figma">Figma</a></h2
        ><p
          >When you copy from Figma, ZedLike recognizes the item and shows a Figma card with a summary of what you copied.</p
        ></section
      ><section id="open-in-ide"
        ><h2><a href="#open-in-ide">Open in IDE</a></h2
        ><p
          >When you copy text from a supported editor, ZedLike remembers the file, line, and column. Click <strong>Open in IDE</strong> in the preview to jump back, as long as the file still exists.</p
        ><p>Supported editors:</p
        ><ul
          ><li>Visual Studio Code and VS Code Insiders</li
          ><li>Cursor</li
          ><li>Windsurf</li
          ><li>Antigravity</li
          ><li>Xcode</li
          ><li>JetBrains IDEs</li
          ><li>Sublime Text</li
          ><li>Zed</li></ul
        ></section
      ><section id="math-formulas"
        ><h2><a href="#math-formulas">Math formulas</a></h2
        ><p
          >Text and Markdown that contain LaTeX math are shown as formatted math in the preview. ZedLike recognizes <code>$...$</code>, <code>$$...$$</code>, <code>\\(...\\)</code>, <code>\\[...\\]</code>, and common environments such as <code>equation</code>, <code>align</code>, <code>matrix</code>, and <code>cases</code>. Math inside code blocks is left as written. <strong>Copy Plain Text</strong> turns formulas into readable text.</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/docs/guides/paste"><span>Previous</span>Paste</a
        ><a class="deck-docs-next" href="/docs/guides/privacy"><span>Next</span>Privacy and security</a></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#preview-an-item" data-spy="preview-an-item">Preview an item</a
      ><a href="#what-deck-detects" data-spy="what-deck-detects">What ZedLike detects</a
      ><a href="#details-in-text" data-spy="details-in-text">Details in text</a
      ><a href="#instant-calculation" data-spy="instant-calculation">Instant calculation</a
      ><a href="#link-cleaning" data-spy="link-cleaning">Link cleaning</a
      ><a href="#qr-codes" data-spy="qr-codes">QR codes</a
      ><a href="#text-in-images-ocr" data-spy="text-in-images-ocr">Text in images (OCR)</a
      ><a href="#figma" data-spy="figma">Figma</a><a href="#open-in-ide" data-spy="open-in-ide">Open in IDE</a
      ><a href="#math-formulas" data-spy="math-formulas">Math formulas</a></span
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
  "/docs/guides/privacy": {
    locale: "en",
    title: "Privacy and security — Docs — ZedLike",
    description: "Encrypt your history, lock the panel, filter sensitive copies, pause recording, and control what leaves your Mac.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
        ><a href="/docs/get-started/installation">Installation</a
        ><a href="/docs/get-started/quick-start">Quick start</a
        ><a href="/docs/get-started/migrate">Migrate from another app</a></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
        ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
        ><a href="/docs/guides/previews">Previews and smart detection</a
        ><a href="/docs/guides/privacy" aria-current="page">Privacy and security</a
        ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
        ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
        ><a href="/docs/automation/ai-assistant">AI assistant</a></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax">Search syntax</a
        ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>Documentation</span><span class="deck-docs-current">Privacy and security</span></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
          ><a href="/docs/get-started/installation">Installation</a
          ><a href="/docs/get-started/quick-start">Quick start</a
          ><a href="/docs/get-started/migrate">Migrate from another app</a></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
          ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
          ><a href="/docs/guides/previews">Previews and smart detection</a
          ><a href="/docs/guides/privacy" aria-current="page">Privacy and security</a
          ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
          ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
          ><a href="/docs/automation/ai-assistant">AI assistant</a></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax">Search syntax</a
          ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>Privacy and security</h1
      ><p
        >Encrypt your history, lock the panel, filter sensitive copies, pause recording, and control what leaves your Mac.</p
      ></header
    ><div class="deck-docs-body"
      ><p
        >ZedLike keeps your history on your Mac. This page covers the settings that protect it, in <strong>Settings › Privacy &amp; Security</strong>.</p
      ><section id="biometric-protection"
        ><h2><a href="#biometric-protection">Biometric protection</a></h2
        ><p><strong>Biometric Protection</strong> is one switch that does two things:</p
        ><ul
          ><li>It encrypts your whole history on disk.</li
          ><li>It asks you to authenticate before the panel opens.</li></ul
        ><p>It is off by default. Until you turn it on, history is stored unencrypted.</p><h3>Turn it on</h3
        ><ol
          ><li>Open <strong>Settings › Privacy &amp; Security</strong>.</li
          ><li
            >Under <strong>Biometric Protection</strong>, turn on <strong>Enable Touch ID protection</strong>. The name shows Face ID or Optic ID on Macs that use them.</li
          ><li>Authenticate when asked.</li
          ><li>Wait for <strong>Encrypting…</strong> to finish. The panel cannot open meanwhile.</li></ol
        ><p>The switch is unavailable if your Mac has no biometrics set up.</p
        ><p
          >ZedLike keeps the encryption key in the system Keychain on your Mac. The panel asks for biometrics and falls back to your Mac password if biometrics are unavailable.</p
        ><h3>How often it asks</h3
        ><p
          >After you authenticate, the panel reopens without asking for 5 minutes. To be asked every time, turn on <strong>Require authentication every time</strong>.</p
        ><h3>What else it protects</h3
        ><p>With Biometric Protection on, ZedLike also asks you to authenticate before:</p
        ><ul
          ><li
            >the command line or an MCP client reads your history (see <a href="/docs/automation/cli">The deckclip command line</a>)</li
          ><li>you export or import history</li
          ><li>you clear all data</li
          ><li>you open statistics</li></ul
        ><p
          >It also hides your storage location in <strong>Settings › Storage</strong>, and it changes how <a href="/docs/guides/lan-sharing">LAN sharing</a> verifies devices.</p
        ><h3>Turn it off</h3
        ><ol
          ><li>Turn off <strong>Enable Touch ID protection</strong>.</li
          ><li>Authenticate.</li
          ><li>Wait for <strong>Decrypting…</strong> to finish.</li></ol
        ><p
          >Your history is decrypted and kept. <strong>Delete Encryption Key</strong>, under <strong>Security Status</strong>, does the same: it decrypts your data, then removes the key.</p
        ></section
      ><section id="privacy-options"
        ><h2><a href="#privacy-options">Privacy options</a></h2
        ><p
          >These switches are under <strong>Privacy Options</strong>. Items that match are not saved at all.</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>Setting</th><th>What it does</th><th>Default</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>Show during screen sharing</strong></td
                ><td>When off, the panel stays out of screen sharing, recordings, and presentations.</td
                ><td>On</td></tr
              ><tr
                ><td><strong>Show Link Previews</strong></td
                ><td>Builds previews for copied links.</td><td>On</td></tr
              ><tr
                ><td><strong>Ignore confidential content</strong></td
                ><td>Skips items that password managers and macOS mark as secret.</td><td>On</td></tr
              ><tr
                ><td><strong>Ignore Sensitive Windows</strong></td
                ><td>Skips copies made while a window title looks sensitive.</td><td>On</td></tr
              ><tr
                ><td><strong>Ignore Bank Card Numbers</strong></td
                ><td>Skips bank card numbers.</td><td>On</td></tr
              ><tr
                ><td><strong>Ignore ID Numbers</strong></td
                ><td>Skips ID, passport, and SSN numbers.</td><td>On</td></tr
              ></tbody
            ></table
          ></div
        ><h3>Confidential content</h3
        ><p
          >When <strong>Ignore confidential content</strong> is on, ZedLike skips anything an app marks as a password or concealed value. Password managers do this when you copy a password. ZedLike also respects the system flag that asks to keep an item out of clipboard history.</p
        ><h3>Window titles</h3
        ><p
          ><strong>Ignore Sensitive Windows</strong> reads the title of the window you copied from. It skips the copy if the title contains words such as <code>password</code>, <code>login</code>, <code>token</code>, <code>2FA</code>, <code>keychain</code>, <code>密码</code>, or <code>验证码</code>. It needs ZedLike to have Accessibility permission.</p
        ><p>Broad words can match harmless windows. If a copy you want is skipped, turn this setting off.</p
        ><h3>Bank cards and ID numbers</h3
        ><p
          ><strong>Ignore Bank Card Numbers</strong> skips a copy when the whole text is a single card number, with or without spaces or hyphens, that passes the standard card check. A card number inside a longer sentence is not caught.</p
        ><p><strong>Ignore ID Numbers</strong> skips text that contains:</p
        ><ul
          ><li>a Chinese mainland ID number</li
          ><li>a Taiwan or Hong Kong ID number</li
          ><li>a German tax ID</li
          ><li
            >a US Social Security number, when it is the whole text or sits next to words like "SSN" or "social security"</li
          ><li
            >a passport number, when it is the whole text or sits next to words like "passport" or "护照"</li
          ></ul
        ><p>Other countries' documents are not detected.</p></section
      ><section id="ignored-apps"
        ><h2><a href="#ignored-apps">Ignored apps</a></h2
        ><p
          >ZedLike does not save anything copied from the apps in <strong>Ignored Apps</strong>. It starts with <strong>Passwords</strong> and <strong>Keychain Access</strong>.</p
        ><ol
          ><li>Click <strong>+</strong> next to <strong>Ignored Apps</strong>.</li
          ><li>Choose an app from the file picker.</li></ol
        ><p>To remove an app, hover over its row and click the <strong>x</strong>.</p></section
      ><section id="pause-recording"
        ><h2><a href="#pause-recording">Pause recording</a></h2
        ><p>Pausing stops ZedLike from saving new copies.</p
        ><ol
          ><li>Click the ZedLike icon in the menu bar.</li
          ><li>Choose <strong>Pause Recording</strong>.</li
          ><li
            >Choose <strong>Pause for 5 minutes</strong>, <strong>Pause for 15 minutes</strong>, <strong>Pause for 30 minutes</strong>, <strong>Pause for 1 hour</strong>, or <strong>Pause until manually resumed</strong>.</li
          ></ol
        ><p
          >The menu then shows <strong>Paused (until …)</strong> or <strong>Recording Paused</strong>. Choose <strong>Resume Recording</strong> to continue. The pause button at the bottom of the panel starts and ends an open-ended pause too.</p
        ><p
          >A pause survives quitting and restarting ZedLike. Anything you copy while paused is not saved afterward.</p
        ></section
      ><section id="screen-sharing"
        ><h2><a href="#screen-sharing">Screen sharing</a></h2
        ><p
          >Turn off <strong>Show during screen sharing</strong> to keep the panel out of screen sharing, screen recordings, and presentations. ZedLike does not detect when you are sharing. The setting applies all the time.</p
        ></section
      ><section id="steganography"
        ><h2><a href="#steganography">Steganography</a></h2
        ><p>Steganography hides text inside an image or inside ordinary-looking text. Both are encrypted.</p
        ><ol
          ><li>Right-click a text item.</li
          ><li>Choose <strong>Steganography</strong>.</li
          ><li
            >Choose <strong>Hide in Image...</strong> and pick a picture, or <strong>Hide as Text</strong>.</li
          ></ol
        ><p
          >ZedLike adds the result to your history and copies it. The image version is saved as a PNG, which must not be compressed or converted afterward, or the hidden text is lost.</p
        ><p
          >To read hidden text, right-click the item and choose <strong>Decode Stego</strong>. If nothing is found, ZedLike says so.</p
        ><p
          >ZedLike also decodes automatically: copied text that carries hidden content is stored as plain text. Images are decoded automatically only after you set a shared passphrase.</p
        ><h3>Shared passphrase</h3
        ><p
          >Without a passphrase, only the Mac that hid the text can read it. To share it with someone else:</p
        ><ol
          ><li>Open <strong>Settings › Privacy &amp; Security</strong>.</li
          ><li
            >Under <strong>Stego Key</strong>, type a passphrase in <strong>Shared Passphrase</strong> and click <strong>Save</strong>.</li
          ><li>Give the same passphrase to the other person, who saves it the same way.</li></ol
        ><p>Click <strong>Clear</strong> to remove it.</p></section
      ><section id="link-previews"
        ><h2><a href="#link-previews">Link previews</a></h2
        ><p
          ><strong>Show Link Previews</strong> is on by default. When you copy a link, ZedLike fetches the page to read its title, description, and image. It also requests the site's icon from public icon services. This visits the link, which can use up a one-time link or reveal that you copied it. Turn the setting off to stop this.</p
        ></section
      ><section id="analytics"
        ><h2><a href="#analytics">Analytics</a></h2
        ><p
          ><strong>Share Analytics Data</strong>, under <strong>Analytics Data</strong>, is off by default. When on, ZedLike uploads a report every day at 15:00. The report contains:</p
        ><ul
          ><li>memory usage from the last 24 hours</li
          ><li>warning and error lines from ZedLike's log</li
          ><li>the ZedLike and macOS versions, your language and time zone</li
          ><li>your Mac's device name and a random ID</li></ul
        ><p>It never contains clipboard content. Turn the setting off to stop uploads.</p></section
      ><section id="where-your-data-is-stored"
        ><h2><a href="#where-your-data-is-stored">Where your data is stored</a></h2
        ><p
          >Your history is in <code>~/Library/Application Support/ZedLike</code>. To move it, for example to an external drive, see <a href="/docs/guides/history#storage-location">History and organization</a>.</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/docs/guides/previews"><span>Previous</span>Previews and smart detection</a
        ><a class="deck-docs-next" href="/docs/guides/lan-sharing"
          ><span>Next</span>Share between Macs</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#biometric-protection" data-spy="biometric-protection">Biometric protection</a
      ><a href="#privacy-options" data-spy="privacy-options">Privacy options</a
      ><a href="#ignored-apps" data-spy="ignored-apps">Ignored apps</a
      ><a href="#pause-recording" data-spy="pause-recording">Pause recording</a
      ><a href="#screen-sharing" data-spy="screen-sharing">Screen sharing</a
      ><a href="#steganography" data-spy="steganography">Steganography</a
      ><a href="#link-previews" data-spy="link-previews">Link previews</a
      ><a href="#analytics" data-spy="analytics">Analytics</a
      ><a href="#where-your-data-is-stored" data-spy="where-your-data-is-stored"
        >Where your data is stored</a
      ></span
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
  "/docs/guides/search": {
    locale: "en",
    title: "Search — Docs — ZedLike",
    description: "Find items by keyword, meaning, or regular expression, and narrow results with categories and rules.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
        ><a href="/docs/get-started/installation">Installation</a
        ><a href="/docs/get-started/quick-start">Quick start</a
        ><a href="/docs/get-started/migrate">Migrate from another app</a></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
        ><a href="/docs/guides/search" aria-current="page">Search</a><a href="/docs/guides/paste">Paste</a
        ><a href="/docs/guides/previews">Previews and smart detection</a
        ><a href="/docs/guides/privacy">Privacy and security</a
        ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
        ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
        ><a href="/docs/automation/ai-assistant">AI assistant</a></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax">Search syntax</a
        ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>Documentation</span><span class="deck-docs-current">Search</span></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
          ><a href="/docs/get-started/installation">Installation</a
          ><a href="/docs/get-started/quick-start">Quick start</a
          ><a href="/docs/get-started/migrate">Migrate from another app</a></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
          ><a href="/docs/guides/search" aria-current="page">Search</a><a href="/docs/guides/paste">Paste</a
          ><a href="/docs/guides/previews">Previews and smart detection</a
          ><a href="/docs/guides/privacy">Privacy and security</a
          ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
          ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
          ><a href="/docs/automation/ai-assistant">AI assistant</a></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax">Search syntax</a
          ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>Search</h1
      ><p
        >Find items by keyword, meaning, or regular expression, and narrow results with categories and rules.</p
      ></header
    ><div class="deck-docs-body"
      ><section id="search-your-history"
        ><h2><a href="#search-your-history">Search your history</a></h2
        ><p>Open the panel and start typing. ZedLike searches:</p
        ><ul
          ><li>custom titles</li
          ><li>the names of the apps items came from</li
          ><li>the text of items</li
          ><li>text recognized in images (OCR)</li
          ><li>file names</li></ul
        ><p
          >Press <strong>Return</strong> to move from the search field to the results, and <strong>Return</strong> again to paste. Press <strong>⌘F</strong> to put the cursor in the search field from the list.</p
        ></section
      ><section id="search-modes"
        ><h2><a href="#search-modes">Search modes</a></h2
        ><p
          >Choose a mode in <strong>Settings › General</strong>, under <strong>Search</strong>, with <strong>Search mode</strong>.</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>Mode</th><th>What it does</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>Exact</strong></td
                ><td>Matches your text literally, ignoring case.</td></tr
              ><tr
                ><td><strong>Keyword</strong></td
                ><td
                  >The default. Matches your text first, then finds close matches that tolerate typos.</td
                ></tr
              ><tr
                ><td><strong>Hybrid</strong></td
                ><td>Finds keyword matches and also items with a similar meaning.</td></tr
              ></tbody
            ></table
          ></div
        ><p
          >Hybrid search runs on your Mac and works offline. It looks at your recent items rather than your whole history.</p
        ></section
      ><section id="regular-expressions"
        ><h2><a href="#regular-expressions">Regular expressions</a></h2
        ><p
          >To search with a regular expression, put it between slashes. For example, type <code>/\\d{4}-\\d{2}-\\d{2}/</code> to find dates like 2026-02-24.</p
        ><p
          >Regular expression searches are case-sensitive. If the pattern is not valid, the search shows no results.</p
        ></section
      ><section id="categories"
        ><h2><a href="#categories">Categories</a></h2
        ><p
          >The chips beside the list filter by kind. Select <strong>Text</strong>, <strong>Images</strong>, <strong>File</strong>, <strong>Important</strong>, or one of your tags, and search within it. Press <strong>Tab</strong> and <strong>⇧Tab</strong> to switch chips from the keyboard.</p
        ></section
      ><section id="search-rules"
        ><h2><a href="#search-rules">Search rules</a></h2
        ><p>Rules narrow results by app, date, type, code language, or length.</p
        ><ol
          ><li
            >Type <code>/</code> at the start of the search field, or after a space. A list of rules opens.</li
          ><li>Choose a rule with the arrow keys and <strong>Return</strong>, or press its number.</li
          ><li>Type a value, for example <code>Safari</code> after <strong>app:</strong>.</li
          ><li>Press the space bar to finish the rule.</li
          ><li>Type your keyword after the space.</li></ol
        ><p
          >For example, <code>app:Safari date:last week invoice</code> finds items containing "invoice" that you copied in Safari last week. While the list is open, press <code>/</code> again to type a literal slash. Press <strong>Esc</strong> to close the list.</p
        ><p
          >See <a href="/docs/reference/search-syntax">Search syntax</a> for every rule, its values, and examples.</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/docs/guides/history"><span>Previous</span>History and organization</a
        ><a class="deck-docs-next" href="/docs/guides/paste"><span>Next</span>Paste</a></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#search-your-history" data-spy="search-your-history">Search your history</a
      ><a href="#search-modes" data-spy="search-modes">Search modes</a
      ><a href="#regular-expressions" data-spy="regular-expressions">Regular expressions</a
      ><a href="#categories" data-spy="categories">Categories</a
      ><a href="#search-rules" data-spy="search-rules">Search rules</a></span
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
  "/docs/reference/keyboard-shortcuts": {
    locale: "en",
    title: "Keyboard shortcuts — Docs — ZedLike",
    description: "Every default keyboard shortcut in ZedLike, and where to change it.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
        ><a href="/docs/get-started/installation">Installation</a
        ><a href="/docs/get-started/quick-start">Quick start</a
        ><a href="/docs/get-started/migrate">Migrate from another app</a></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
        ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
        ><a href="/docs/guides/previews">Previews and smart detection</a
        ><a href="/docs/guides/privacy">Privacy and security</a
        ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
        ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
        ><a href="/docs/automation/ai-assistant">AI assistant</a></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2
        ><a href="/docs/reference/keyboard-shortcuts" aria-current="page">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax">Search syntax</a
        ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>Documentation</span><span class="deck-docs-current">Keyboard shortcuts</span></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
          ><a href="/docs/get-started/installation">Installation</a
          ><a href="/docs/get-started/quick-start">Quick start</a
          ><a href="/docs/get-started/migrate">Migrate from another app</a></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
          ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
          ><a href="/docs/guides/previews">Previews and smart detection</a
          ><a href="/docs/guides/privacy">Privacy and security</a
          ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
          ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
          ><a href="/docs/automation/ai-assistant">AI assistant</a></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2
          ><a href="/docs/reference/keyboard-shortcuts" aria-current="page">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax">Search syntax</a
          ><a href="/docs/reference/troubleshooting">Troubleshooting</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>Keyboard shortcuts</h1
      ><p>Every default keyboard shortcut in ZedLike, and where to change it.</p></header
    ><div class="deck-docs-body"
      ><p
        >Shortcuts marked with an asterisk (*) need Accessibility permission. See <a href="/docs/get-started/installation">Installation</a>.</p
      ><section id="global-shortcuts"
        ><h2><a href="#global-shortcuts">Global shortcuts</a></h2
        ><p>These work in any app.</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>Shortcut</th><th>Action</th><th>Change it in</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>⌘⇧V</strong></td
                ><td
                  >Show or hide the panel. On installs upgraded from 1.4.5 or earlier it is <strong>⌘P</strong>.</td
                ><td><strong>Settings › Shortcuts</strong>, <strong>Show/Hide ZedLike</strong></td></tr
              ><tr
                ><td>Double-tap <strong>⌥</strong> or <strong>⌘</strong> *</td
                ><td>Show or hide the panel. Off by default.</td
                ><td
                  ><strong>Settings › Shortcuts</strong>, <strong>Press Option Twice</strong> and <strong>Press Command Twice</strong></td
                ></tr
              ><tr
                ><td><strong>⌃⌘V</strong></td
                ><td>Paste the next item in queue mode. <strong>⌘⇧V</strong> on upgraded installs.</td
                ><td><strong>Settings › Shortcuts</strong>, <strong>Paste in Order</strong></td></tr
              ><tr
                ><td><strong>⌘⌥V</strong> *</td><td>Paste by typing.</td
                ><td><strong>Settings › Shortcuts</strong>, <strong>Paste by Typing</strong></td></tr
              ><tr
                ><td><strong>⇧</strong> three times *</td><td>Open Cursor Assistant. Off by default.</td
                ><td><strong>Settings › Cursor Assistant</strong></td></tr
              ><tr
                ><td><strong>⌥⇧Space</strong></td
                ><td>Open the AI chat.</td><td><strong>Settings › AI Assistant</strong></td></tr
              ></tbody
            ></table
          ></div
        ></section
      ><section id="in-the-panel"
        ><h2><a href="#in-the-panel">In the panel</a></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>Keys</th><th>Action</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>←</strong> <strong>→</strong></td
                ><td>Move between items (horizontal layout).</td></tr
              ><tr
                ><td><strong>↑</strong> <strong>↓</strong></td
                ><td
                  >Move between items (vertical layout). In horizontal layout, <strong>↑</strong> goes to the search field and <strong>↓</strong> goes back to the list.</td
                ></tr
              ><tr
                ><td><strong>⌃N</strong> <strong>⌃P</strong></td
                ><td>Next and previous item.</td></tr
              ><tr
                ><td><strong>⌃F</strong> <strong>⌃B</strong></td
                ><td>Right and left (horizontal layout).</td></tr
              ><tr
                ><td><strong>⌃A</strong> <strong>⌃E</strong></td
                ><td>Jump to the newest and the oldest item.</td></tr
              ><tr
                ><td><strong>Return</strong> *</td><td>Paste the selected item.</td></tr
              ><tr
                ><td><strong>⇧Return</strong> *</td><td>Paste as plain text.</td></tr
              ><tr
                ><td><strong>⌘1</strong> to <strong>⌘9</strong> *</td
                ><td>Paste item 1 to 9. The modifier can be <strong>⌥</strong> or <strong>⌃</strong>.</td></tr
              ><tr
                ><td><strong>Space</strong></td
                ><td>Open or close the preview.</td></tr
              ><tr
                ><td><strong>⌫</strong></td
                ><td>Delete the selected item.</td></tr
              ><tr
                ><td><strong>⌘C</strong></td
                ><td>Copy the selected item and close the panel.</td></tr
              ><tr
                ><td><strong>Tab</strong> <strong>⇧Tab</strong></td
                ><td>Switch to the next or previous category chip.</td></tr
              ><tr
                ><td><strong>⌘F</strong></td
                ><td>Move to the search field.</td></tr
              ><tr
                ><td><strong>⌃U</strong></td
                ><td>Clear the search field.</td></tr
              ><tr
                ><td><strong>⌘,</strong></td
                ><td>Open or close Settings.</td></tr
              ><tr
                ><td><strong>⌘Q</strong></td
                ><td>Ask to quit ZedLike.</td></tr
              ><tr
                ><td><strong>Esc</strong></td
                ><td>Clear the search, then return to the list, then close the panel.</td></tr
              ></tbody
            ></table
          ></div
        ><p
          >Typing a letter or number while the list has focus starts a search. Number shortcuts and <strong>Return</strong> need the list to have focus, so press <strong>Return</strong> once in the search field first.</p
        ></section
      ><section id="queue-mode"
        ><h2><a href="#queue-mode">Queue mode</a></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>Keys</th><th>Action</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>⌥Q</strong></td
                ><td>Turn queue mode on or off.</td></tr
              ><tr
                ><td><strong>⌘1</strong> to <strong>⌘9</strong></td
                ><td>Add or remove an item.</td></tr
              ><tr
                ><td><strong>⌃⌘V</strong> *</td><td>Paste the next item.</td></tr
              ></tbody
            ></table
          ></div
        ></section
      ><section id="vim-mode"
        ><h2><a href="#vim-mode">Vim mode</a></h2
        ><p>Turn on <strong>Enable Vim-style navigation</strong> in <strong>Settings › Shortcuts</strong>.</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>Keys</th><th>Action</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>h</strong> <strong>l</strong></td
                ><td>Left and right (horizontal layout).</td></tr
              ><tr
                ><td><strong>j</strong> <strong>k</strong></td
                ><td
                  >Down and up in vertical layout. In horizontal layout, <strong>j</strong> moves right and <strong>k</strong> moves left.</td
                ></tr
              ><tr
                ><td><strong>/</strong></td
                ><td>Move to the search field.</td></tr
              ><tr
                ><td><strong>x</strong> or <strong>d d</strong></td
                ><td>Delete the selected item.</td></tr
              ><tr
                ><td><strong>y</strong></td
                ><td><strong>Copy to top</strong>: copy the item and move it to the top.</td></tr
              ></tbody
            ></table
          ></div
        ><p
          >With <strong>Start in Insert mode</strong> on, the panel opens ready to type. <strong>Esc</strong> returns to normal mode and keeps your text.</p
        ></section
      ><section id="cursor-assistant-popup"
        ><h2><a href="#cursor-assistant-popup">Cursor Assistant popup</a></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>Keys</th><th>Action</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>↑</strong> <strong>↓</strong> or <strong>⌃P</strong> <strong>⌃N</strong></td
                ><td>Move the selection.</td></tr
              ><tr
                ><td><strong>j</strong> <strong>k</strong></td
                ><td>Move the selection, with Vim mode on.</td></tr
              ><tr
                ><td><strong>1</strong> to <strong>9</strong></td
                ><td>Pick an item.</td></tr
              ><tr
                ><td><strong>Return</strong></td
                ><td>Paste the selected item.</td></tr
              ><tr
                ><td><strong>Esc</strong></td
                ><td>Close the popup.</td></tr
              ></tbody
            ></table
          ></div
        ></section
      ><section id="ai-chat-window"
        ><h2><a href="#ai-chat-window">AI chat window</a></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>Keys</th><th>Action</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>Return</strong></td
                ><td>Send the message. <strong>⇧Return</strong> starts a new line.</td></tr
              ><tr
                ><td><strong>↑</strong></td
                ><td>Edit the last message from an empty message field.</td></tr
              ><tr
                ><td><strong>⌘.</strong></td
                ><td>Stop the response.</td></tr
              ><tr
                ><td><strong>⌘R</strong></td
                ><td>Regenerate the response.</td></tr
              ><tr
                ><td><strong>⌘⇧C</strong></td
                ><td>Copy the last response.</td></tr
              ><tr
                ><td><strong>⌘Return</strong></td
                ><td>Allow the action. <strong>⌥⌘Return</strong> always allows it in the chat.</td></tr
              ><tr
                ><td><strong>⌘N</strong></td
                ><td>Start a new chat.</td></tr
              ><tr
                ><td><strong>⌃⌘S</strong></td
                ><td>Show or hide Chat History.</td></tr
              ><tr
                ><td><strong>⌘F</strong></td
                ><td
                  >Search Chat History. Use <strong>↑</strong> and <strong>↓</strong> to select a chat, <strong>Return</strong> to open it and <strong>⌘⌫</strong> to delete it.</td
                ></tr
              ><tr
                ><td><strong>Page Up</strong> <strong>Page Down</strong></td
                ><td>Scroll the chat.</td></tr
              ><tr
                ><td><strong>Esc</strong></td
                ><td>Deny an action, cancel an edit or close the window.</td></tr
              ><tr
                ><td><strong>⌘W</strong></td
                ><td>Close the window.</td></tr
              ></tbody
            ></table
          ></div
        ></section
      ><section id="search-rules-list"
        ><h2><a href="#search-rules-list">Search rules list</a></h2
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr><th>Keys</th><th>Action</th></tr></thead
            ><tbody
              ><tr
                ><td><strong>↑</strong> <strong>↓</strong></td
                ><td>Move through the rules.</td></tr
              ><tr
                ><td><strong>1</strong> to <strong>0</strong></td
                ><td>Pick a rule by number.</td></tr
              ><tr
                ><td><strong>Return</strong></td
                ><td>Use the selected rule.</td></tr
              ><tr
                ><td><strong>/</strong></td
                ><td>Close the list and type a slash.</td></tr
              ><tr
                ><td><strong>Esc</strong></td
                ><td>Close the list.</td></tr
              ></tbody
            ></table
          ></div
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/docs/automation/ai-assistant"><span>Previous</span>AI assistant</a
        ><a class="deck-docs-next" href="/docs/reference/search-syntax"
          ><span>Next</span>Search syntax</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#global-shortcuts" data-spy="global-shortcuts">Global shortcuts</a
      ><a href="#in-the-panel" data-spy="in-the-panel">In the panel</a
      ><a href="#queue-mode" data-spy="queue-mode">Queue mode</a
      ><a href="#vim-mode" data-spy="vim-mode">Vim mode</a
      ><a href="#cursor-assistant-popup" data-spy="cursor-assistant-popup">Cursor Assistant popup</a
      ><a href="#ai-chat-window" data-spy="ai-chat-window">AI chat window</a
      ><a href="#search-rules-list" data-spy="search-rules-list">Search rules list</a></span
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
  "/docs/reference/search-syntax": {
    locale: "en",
    title: "Search syntax — Docs — ZedLike",
    description: "Every search rule, its values, and how to combine them, plus regular expressions.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2
        ><a href="/docs">ZedLike user guide</a
        ><a href="/docs/get-started/installation">Installation</a
        ><a href="/docs/get-started/quick-start">Quick start</a
        ><a href="/docs/get-started/migrate">Migrate from another app</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2
        ><a href="/docs/guides/history">History and organization</a
        ><a href="/docs/guides/search">Search</a
        ><a href="/docs/guides/paste">Paste</a
        ><a href="/docs/guides/previews">Previews and smart detection</a
        ><a href="/docs/guides/privacy">Privacy and security</a
        ><a href="/docs/guides/lan-sharing">Share between Macs</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2
        ><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
        ><a href="/docs/automation/cli">The deckclip command line</a
        ><a href="/docs/automation/mcp">MCP</a
        ><a href="/docs/automation/ai-assistant">AI assistant</a
        ></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2
        ><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax" aria-current="page">Search syntax</a
        ><a href="/docs/reference/troubleshooting">Troubleshooting</a
        ></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary
        ><span>Documentation</span
        ><span class="deck-docs-current">Search syntax</span
        ></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2
          ><a href="/docs">ZedLike user guide</a
          ><a href="/docs/get-started/installation">Installation</a
          ><a href="/docs/get-started/quick-start">Quick start</a
          ><a href="/docs/get-started/migrate">Migrate from another app</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2
          ><a href="/docs/guides/history">History and organization</a
          ><a href="/docs/guides/search">Search</a
          ><a href="/docs/guides/paste">Paste</a
          ><a href="/docs/guides/previews">Previews and smart detection</a
          ><a href="/docs/guides/privacy">Privacy and security</a
          ><a href="/docs/guides/lan-sharing">Share between Macs</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2
          ><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
          ><a href="/docs/automation/cli">The deckclip command line</a
          ><a href="/docs/automation/mcp">MCP</a
          ><a href="/docs/automation/ai-assistant">AI assistant</a
          ></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2
          ><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax" aria-current="page">Search syntax</a
          ><a href="/docs/reference/troubleshooting">Troubleshooting</a
          ></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>Search syntax</h1
      ><p>Every search rule, its values, and how to combine them, plus regular expressions.</p
      ></header
    ><div class="deck-docs-body"
      ><section id="enter-a-rule"
        ><h2
          ><a href="#enter-a-rule">Enter a rule</a
          ></h2
        ><ol
          ><li>Type <code>/</code> in the search field, at the start or after a space. The list of rules opens.</li
          ><li>Pick a rule with the arrow keys and <strong>Return</strong>, or press its number.</li
          ><li>Type the value.</li
          ><li>Press the space bar to finish the rule.</li
          ><li>Type your keyword, or press <code>/</code> to add another rule.</li
          ></ol
        ><p>The rule appears as a colored label in the field. Press <strong>⌫</strong> to remove a whole rule. While the list is open, press <code>/</code> again to type a literal slash.</p
        ><p>Rules and a keyword work together. <code>app:Xcode lang:swift error</code> finds Swift text from Xcode that contains "error".</p
        ></section
      ><section id="rules"
        ><h2
          ><a href="#rules">Rules</a
          ></h2
        ><p>Each rule has an exclusion form that starts with <code>-</code>.</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Rule</th
                ><th>Exclusion</th
                ><th>Filters by</th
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
                ><td>The app the item came from.</td
                ></tr
              ><tr
                ><td
                  ><code>date:</code
                  ></td
                ><td
                  ><code>-date:</code
                  ></td
                ><td>When you copied the item.</td
                ></tr
              ><tr
                ><td
                  ><code>type:</code
                  ></td
                ><td
                  ><code>-type:</code
                  ></td
                ><td>The kind of item.</td
                ></tr
              ><tr
                ><td
                  ><code>lang:</code
                  ></td
                ><td
                  ><code>-lang:</code
                  ></td
                ><td>The code language.</td
                ></tr
              ><tr
                ><td
                  ><code>len:</code
                  ></td
                ><td
                  ><code>-len:</code
                  ></td
                ><td>The text length.</td
                ></tr
              ></tbody
            ></table
          ></div
        ><h3>app</h3
        ><p>The app name, matched without regard to case. Part of a name is enough. Use <code>+</code> for several apps, and quotes for names with spaces.</p
        ><pre tabindex="0"
          ><code>app:Safari
app:Safari+Chrome
app:"Google Chrome"
-app:Terminal</code
          ></pre
        ><h3>date</h3
        ><p>A date or a period. Combine several with <code>+</code>.</p
        ><div data-scroll="" tabindex="0"
          ><table
            ><thead
              ><tr
                ><th>Value</th
                ><th>Meaning</th
                ></tr
              ></thead
            ><tbody
              ><tr
                ><td
                  ><code>2026-02-24</code
                  ></td
                ><td>That day. <code>YY-MM-DD</code>, <code>YYYY/MM/DD</code>, and <code>YYYY.MM.DD</code> also work.</td
                ></tr
              ><tr
                ><td
                  ><code>today</code>, <code>yesterday</code
                  ></td
                ><td>That day.</td
                ></tr
              ><tr
                ><td
                  ><code>this week</code>, <code>last week</code
                  ></td
                ><td>The calendar week.</td
                ></tr
              ><tr
                ><td
                  ><code>this month</code>, <code>last month</code
                  ></td
                ><td>The calendar month.</td
                ></tr
              ><tr
                ><td
                  ><code>this year</code>, <code>last year</code
                  ></td
                ><td>The calendar year.</td
                ></tr
              ><tr
                ><td
                  ><code>last 7 days</code>, <code>last 2 weeks</code
                  ></td
                ><td>The most recent days or weeks, counted from now.</td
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
        ><p>One or more of <code>image</code>, <code>code</code>, <code>text</code>, <code>url</code>, <code>file</code>, <code>color</code>, and <code>lan</code>. Join them with <code>+</code> or <code>|</code>.</p
        ><ul
          ><li
            ><code>text</code> includes rich text.</li
          ><li
            ><code>lan</code> means items received from other devices through <a href="/docs/guides/lan-sharing">LAN sharing</a>.</li
          ></ul
        ><pre tabindex="0"
          ><code>type:image
type:image+code
-type:file</code
          ></pre
        ><h3>lang</h3
        ><p>The code language, matched without regard to case. Join several with <code>+</code> or <code>|</code>.</p
        ><p>Values: <code>swift</code>, <code>python</code> (<code>py</code>), <code>javascript</code> (<code>js</code>), <code>typescript</code> (<code>ts</code>), <code>java</code>, <code>c#</code> (<code>csharp</code>), <code>c++</code> (<code>cpp</code>), <code>go</code>, <code>rust</code>, <code>ruby</code> (<code>rb</code>), <code>php</code>, <code>html</code>, <code>css</code>, <code>sql</code>, <code>shell</code> (<code>bash</code>, <code>zsh</code>, <code>sh</code>), <code>json</code>, <code>xml</code>, <code>yaml</code> (<code>yml</code>), <code>markdown</code> (<code>md</code>), and <code>code</code> for code in any other language.</p
        ><pre tabindex="0"
          ><code>lang:swift
lang:swift+python
-lang:json</code
          ></pre
        ><h3>len</h3
        ><p>The length of the text, in characters. Start with <code>&lt;</code>, <code>&gt;</code>, or <code>=</code>. A number alone means equal. Only text is filtered. Other kinds still show, but lower in the list. <code>size:</code> works the same way.</p
        ><pre tabindex="0"
          ><code>len:&lt;100
len:&gt;1000
-len:&lt;20</code
          ></pre
        ></section
      ><section id="regular-expressions"
        ><h2
          ><a href="#regular-expressions">Regular expressions</a
          ></h2
        ><p>Put a pattern between slashes to search with a regular expression. The search is case-sensitive.</p
        ><pre tabindex="0"
          ><code>/\\d{4}-\\d{2}-\\d{2}/
/^https?:\\/\\//
/(foo|bar)_\\w+/</code
          ></pre
        ><p>Regular expressions search the text of every item, so they can take a moment on a large history. A pattern that is not valid returns no results.</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html">Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/docs/reference/keyboard-shortcuts"
          ><span>Previous</span>Keyboard shortcuts</a
        ><a class="deck-docs-next" href="/docs/reference/troubleshooting"
          ><span>Next</span>Troubleshooting</a
        ></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#enter-a-rule" data-spy="enter-a-rule">Enter a rule</a
      ><a href="#rules" data-spy="rules">Rules</a
      ><a href="#regular-expressions" data-spy="regular-expressions">Regular expressions</a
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
  "/docs/reference/troubleshooting": {
    locale: "en",
    title: "Troubleshooting — Docs — ZedLike",
    description: "Fixes for common problems with pasting, shortcuts, recording, search, and connections.",
    main: `
<main class="deck-docs-layout"
  ><aside class="deck-docs-side"
    ><nav class="deck-docs-nav" aria-label="Documentation"
      ><div class="deck-docs-group"
        ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
        ><a href="/docs/get-started/installation">Installation</a
        ><a href="/docs/get-started/quick-start">Quick start</a
        ><a href="/docs/get-started/migrate">Migrate from another app</a></div
      ><div class="deck-docs-group"
        ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
        ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
        ><a href="/docs/guides/previews">Previews and smart detection</a
        ><a href="/docs/guides/privacy">Privacy and security</a
        ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
      ><div class="deck-docs-group"
        ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
        ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
        ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
        ><a href="/docs/automation/ai-assistant">AI assistant</a></div
      ><div class="deck-docs-group"
        ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
        ><a href="/docs/reference/search-syntax">Search syntax</a
        ><a href="/docs/reference/troubleshooting" aria-current="page">Troubleshooting</a></div
      ></nav
    ></aside
  ><article class="deck-docs-page"
    ><details class="deck-docs-menu"
      ><summary><span>Documentation</span><span class="deck-docs-current">Troubleshooting</span></summary
      ><nav class="deck-docs-nav" aria-label="Documentation"
        ><div class="deck-docs-group"
          ><h2>Get started</h2><a href="/docs">ZedLike user guide</a
          ><a href="/docs/get-started/installation">Installation</a
          ><a href="/docs/get-started/quick-start">Quick start</a
          ><a href="/docs/get-started/migrate">Migrate from another app</a></div
        ><div class="deck-docs-group"
          ><h2>Guides</h2><a href="/docs/guides/history">History and organization</a
          ><a href="/docs/guides/search">Search</a><a href="/docs/guides/paste">Paste</a
          ><a href="/docs/guides/previews">Previews and smart detection</a
          ><a href="/docs/guides/privacy">Privacy and security</a
          ><a href="/docs/guides/lan-sharing">Share between Macs</a></div
        ><div class="deck-docs-group"
          ><h2>Automation</h2><a href="/docs/automation/smart-rules">Smart rules and script plugins</a
          ><a href="/docs/automation/shortcuts">Siri and Shortcuts</a
          ><a href="/docs/automation/cli">The deckclip command line</a><a href="/docs/automation/mcp">MCP</a
          ><a href="/docs/automation/ai-assistant">AI assistant</a></div
        ><div class="deck-docs-group"
          ><h2>Reference</h2><a href="/docs/reference/keyboard-shortcuts">Keyboard shortcuts</a
          ><a href="/docs/reference/search-syntax">Search syntax</a
          ><a href="/docs/reference/troubleshooting" aria-current="page">Troubleshooting</a></div
        ></nav
      ></details
    ><header class="deck-docs-head"
      ><h1>Troubleshooting</h1
      ><p>Fixes for common problems with pasting, shortcuts, recording, search, and connections.</p></header
    ><div class="deck-docs-body"
      ><section id="pasting-only-copies-the-item"
        ><h2><a href="#pasting-only-copies-the-item">Pasting only copies the item</a></h2
        ><p
          >If ZedLike copies an item but does not paste it, Accessibility permission (<strong
            >Device Control and Data Access</strong
          > on macOS 27) is missing or out of date.</p
        ><ol
          ><li>Open <strong>Settings › General</strong> and look under <strong>Permissions</strong>.</li
          ><li
            >If there is an <strong>Open Settings</strong> button, click it and drag <strong>ZedLike</strong> into the list.</li
          ><li
            >If ZedLike is already on in the list, select it, click <strong>−</strong>, then click <strong>+</strong> and add ZedLike again. This is often needed after an update.</li
          ></ol
        ><p
          >Also check that <strong>Double-Click to Paste</strong> is on in <strong>Settings › General</strong>.</p
        ></section
      ><section id="a-shortcut-does-nothing"
        ><h2><a href="#a-shortcut-does-nothing">A shortcut does nothing</a></h2
        ><ul
          ><li
            >Another app may use the same keys. Choose a different shortcut in <strong>Settings › Shortcuts</strong>.</li
          ><li
            >Double-tap <strong>⌥</strong> or <strong>⌘</strong>, paste by typing, and Cursor Assistant need Accessibility permission.</li
          ><li
            ><strong>⌘1</strong> to <strong>⌘9</strong> and <strong>Return</strong> work when the list has focus. If you were typing in the search field, press <strong>Return</strong> first.</li
          ><li>Cursor Assistant and the double-tap shortcuts are off by default. Turn them on in Settings.</li
          ><li>While you record a new shortcut, the old shortcuts pause.</li></ul
        ></section
      ><section id="a-keychain-prompt-appears-after-upgrading"
        ><h2
          ><a href="#a-keychain-prompt-appears-after-upgrading"
            >A Keychain prompt appears after upgrading</a
          ></h2
        ><p
          >After you upgrade from 1.4.5 or earlier, macOS may ask for access to the Keychain. Enter your login password and choose <strong>Always Allow</strong>. If you deny it, encrypted history stays unreadable until you allow access. Nothing is lost.</p
        ></section
      ><section id="nothing-is-recorded"
        ><h2><a href="#nothing-is-recorded">Nothing is recorded</a></h2
        ><ul
          ><li
            >Recording may be paused. Right-click the menu bar icon and choose <strong>Resume Recording</strong>.</li
          ><li>The app you copy from may be in the ignored apps list.</li
          ><li
            >ZedLike skips content it treats as sensitive, such as bank card numbers and passwords, when the privacy options for that are on.</li
          ></ul
        ><p
          >See <a href="/docs/guides/privacy">Privacy and security</a> for the ignored apps list and the privacy options.</p
        ></section
      ><section id="search-finds-nothing"
        ><h2><a href="#search-finds-nothing">Search finds nothing</a></h2
        ><ul
          ><li
            >Check the <strong>Search mode</strong> in <strong>Settings › General</strong>. <strong>Exact</strong> matches your text literally, so a typo finds nothing. <strong>Keyword</strong> tolerates typos.</li
          ><li
            ><strong>Hybrid</strong> looks at recent items only. Older items match by keyword but not by meaning.</li
          ><li
            >A search between slashes is a regular expression, and it is case-sensitive. <code>/Error/</code> does not match <code>error</code>.</li
          ><li
            >A category chip or a search rule may be narrowing the results. Select <strong>All</strong> and remove the rule.</li
          ></ul
        ><p
          >See <a href="/docs/guides/search">Search</a> and <a href="/docs/reference/search-syntax">Search syntax</a>.</p
        ></section
      ><section id="other-devices-do-not-appear-in-lan-sharing"
        ><h2
          ><a href="#other-devices-do-not-appear-in-lan-sharing"
            >Other devices do not appear in LAN sharing</a
          ></h2
        ><p
          >Both Macs need LAN sharing turned on and must be on the same network. See <a href="/docs/guides/lan-sharing">LAN sharing</a>, including how to connect by IP address.</p
        ></section
      ><section id="deckclip-cannot-connect"
        ><h2><a href="#deckclip-cannot-connect">deckclip cannot connect</a></h2
        ><p
          >ZedLike must be running, and <strong>Enable ZedLike CLI</strong> must be on in <strong>Settings › ZedLike CLI</strong>. Run <code>deckclip health</code> to test the connection. See <a href="/docs/automation/cli">The deckclip command line</a>.</p
        ></section
      ><section id="report-a-problem"
        ><h2><a href="#report-a-problem">Report a problem</a></h2
        ><p
          >Open an issue at <a href="/assets/components/zedlike-template.html" rel="noopener"
            >GitHub/issues</a
          >, or send feedback at <a href="/feedback" rel="noopener">the ZedLike feedback page</a>. You can also choose <strong>Feedback</strong> in the menu bar menu. Include your macOS version, your ZedLike version, and the steps that cause the problem.</p
        ></section
      ></div
    ><footer class="deck-docs-foot"
      ><a
        class="deck-docs-edit"
        href="/assets/components/zedlike-template.html"
        >Edit this page on GitHub<!-- --> ↗</a
      ><nav class="deck-docs-pager"
        ><a href="/docs/reference/search-syntax"><span>Previous</span>Search syntax</a></nav
      ></footer
    ></article
  ><aside class="deck-docs-toc" aria-label="On this page"
    ><h2>On this page</h2
    ><span class="deck-docs-toc-list"
      ><a href="#pasting-only-copies-the-item" data-spy="pasting-only-copies-the-item"
        >Pasting only copies the item</a
      ><a href="#a-shortcut-does-nothing" data-spy="a-shortcut-does-nothing">A shortcut does nothing</a
      ><a
        href="#a-keychain-prompt-appears-after-upgrading"
        data-spy="a-keychain-prompt-appears-after-upgrading"
        >A Keychain prompt appears after upgrading</a
      ><a href="#nothing-is-recorded" data-spy="nothing-is-recorded">Nothing is recorded</a
      ><a href="#search-finds-nothing" data-spy="search-finds-nothing">Search finds nothing</a
      ><a
        href="#other-devices-do-not-appear-in-lan-sharing"
        data-spy="other-devices-do-not-appear-in-lan-sharing"
        >Other devices do not appear in LAN sharing</a
      ><a href="#deckclip-cannot-connect" data-spy="deckclip-cannot-connect">deckclip cannot connect</a
      ><a href="#report-a-problem" data-spy="report-a-problem">Report a problem</a></span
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
