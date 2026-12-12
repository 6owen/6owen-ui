<h1 align="center">6owen-ui</h1>

<p align="center">
  <strong>把喜欢的界面细节，变成自己的组件。</strong><br />
  <sub>Components, made personal.</sub>
</p>

<p align="center">
  <a href="https://6owen-ui.netlify.app/">在线浏览</a> ·
  <a href="#界面预览">界面预览</a> ·
  <a href="#开始使用">开始使用</a> ·
  <a href="docs/README.md">文档</a>
</p>

<br />

6owen-ui 是我收集、打磨并在项目中使用的 React 组件、应用模板和网站设计系统。从一颗按钮的质感，到一本书的翻页，再到完整的工作区布局，把值得留下的界面细节整理在一起。

在网站上按类别浏览，试用不同样式和变体，查看源码，再把需要的部分带进自己的项目。设计系统则提供可直接交给 Agent 的设计说明与提示词，帮助页面保持一致的视觉风格。

## 界面预览

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="resources/readme/components-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="resources/readme/components-light.png" />
  <img src="resources/readme/components-light.png" alt="6owen-ui 组件首页：分类导航与 BoAI Hero、Grid Hero、Soft Button 的交互预览" width="1440" />
</picture>

<p align="center"><sub>先看效果，再看代码。截图来自 <a href="https://6owen-ui.netlify.app/">线上网站</a>，主图随 GitHub 明暗主题切换。</sub></p>

<details>
<summary>更多界面：组件详情与设计系统</summary>

### 把交互细节看清楚

在组件详情中试用效果、调整参数，切换 CSS / React 查看源码。这里展示的是支持拖动、滚轮与键盘浏览的 [Coverflow CD Shelf](https://6owen-ui.netlify.app/detail.html?t=coverflow-cd-shelf)。

<img src="resources/readme/component-detail.png" alt="Coverflow CD Shelf 详情：唱片封面、倒影、前后切换与源码标签" width="1440" loading="lazy" />

### 把视觉风格带进下一个页面

[Design Systems](https://6owen-ui.netlify.app/design-systems.html) 将页面预览、配色、字体与布局规则放在一起。切换 Web / Mobile 和明暗预览，也可以直接复制提示词，或下载 DESIGN.md 与 PROMPT.md。

<img src="resources/readme/design-systems.png" alt="Fieldwork 设计系统：页面预览、设备与主题切换、配色和排版规范" width="1440" loading="lazy" />

</details>

## 能做什么

- **挑选有细节的组件** — 按类别、样式与变体浏览 Header、按钮、卡片、书架、画廊、背景、光标和设备样机。
- **把源码带回项目** — 预览效果、查看 CSS / React，复制源码或通过 shadcn registry 按需安装。
- **从模板开始搭建** — 复用 BoAI Agent、Tonal Workspace 和 Landing Page 的布局、控件与本地交互示例。
- **复用一套设计语言** — 用设计系统中的设计说明、提示词和示例页面，指导 Agent 继续生成一致的界面。

## 开始使用

打开 [组件网站](https://6owen-ui.netlify.app/)，选一个喜欢的组件。以 [Soft Button](https://6owen-ui.netlify.app/detail.html?t=soft-button) 为例，在已配置 shadcn 与 Tailwind CSS v4 的 React 项目中运行：

```sh
npx shadcn@latest add https://6owen-ui.netlify.app/r/soft-button.json
```

然后在页面中使用：

```tsx
import { SoftButton } from "@/components/ui/soft-button"

export function Example() {
  return <SoftButton variant="secondary" size="medium">Confirm</SoftButton>
}
```

各组件的依赖与样式要求不同，安装前可查看详情页的说明。也可以从 CSS / React 标签复制源码，按自己的项目结构调整。更多用法见 [安装指南](https://6owen-ui.netlify.app/detail.html?doc=installation)。

## 给 AI Agent 安装 Skill

在需要使用组件的项目中运行：

```sh
npx skills add 6owen/6owen-ui --skill 6owen-ui
```

然后可以直接问：「用 `$6owen-ui` 给现有首页加一条 35mm 胶片带」或「用 `$6owen-ui` 找一个完整的编剧工作室首页模板」。Agent 会查阅随 Skill 安装的组件索引，按需要选择并安装组件。[查看 Skill](skills/6owen-ui/SKILL.md)

## 开发与文档

组件和站点交互使用 **React · TypeScript**。构建会从组件目录生成可独立部署的静态站点。

- [文档入口](docs/README.md) · [本地开发与新增组件](docs/development.md)
- [设计系统](docs/design-systems.md) · [预览加载与性能](docs/preview-performance.md)
- [Netlify / Cloudflare 部署](docs/deployment.md) · [来源与许可](docs/credits.md)

<details>
<summary>从源码启动</summary>

准备 **Node.js 24 和 npm**。

```sh
git clone https://github.com/6owen/6owen-ui.git
cd 6owen-ui
npm ci
npm run dev
```

打开 [http://127.0.0.1:4173](http://127.0.0.1:4173)。`npm run dev` 首次启动时构建站点，之后自动监听源码并重建。等终端提示完成后刷新页面。

- `npm run check:components` 检查组件、站点和测试的 TypeScript 类型。
- `npm test` 构建并运行全部测试。
- `npm run build` 或 `npm run build:site` 生成用于部署的 `dist/`，本地安装文件在 `dist/r/`。
- `npm run build:design-systems` 单独构建设计系统集合。

组件目录以 [components/catalog.json](components/catalog.json) 为准，网站预览、源码面板与安装条目由它统一生成。

</details>

## 致谢与来源

由 [6owen](https://github.com/6owen) 整理与维护。网站框架改编自 [Transitions.dev](https://github.com/Jakubantalik/transitions.dev)，组件包含原创、提取和改编作品，具体来源见 [Credits](docs/credits.md)。

代码、字体与演示素材按各自随附的许可和来源说明使用。旧 README 的组件说明与开发记录保留在 [历史归档](docs/archive/readme-2026-11-07.md)。
