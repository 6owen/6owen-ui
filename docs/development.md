# 本地开发

[返回文档索引](README.md)

## 启动预览

准备 Node.js 24（见 [`.node-version`](../.node-version)）、npm 和 Python 3。当前开发服务器使用 Python 的静态文件服务。

```sh
git clone https://github.com/6owen/6owen-ui.git
cd 6owen-ui
npm ci
npm run build
npm run dev
```

打开 [http://127.0.0.1:4173/](http://127.0.0.1:4173/)。组件详情示例为 `/detail.html?t=soft-button`，设计系统入口为 `/design-systems.html`。

`npm run dev` 只启动静态服务器，不监听源码变化。修改组件或设计系统源文件后，重新运行 `npm run build`，再刷新浏览器。

## 目录与生成关系

| 位置 | 用途 |
| --- | --- |
| [`components/catalog.json`](../components/catalog.json) | 组件分类、来源、预览、依赖、用法与 registry 文件清单 |
| [`components/ui/`](../components/ui/) | 可安装的 React 组件、样式与来源说明 |
| [`components/preview/`](../components/preview/) | 组件演示、交互设置与隔离挂载 |
| [`components/site/`](../components/site/) | 站点 Brickyard 页脚、共享链接配置及延迟加载入口 |
| [`design-systems/`](../design-systems/) | 设计系统 catalog、DESIGN.md、Prompt 和预览源码 |
| [`build/`](../build/) | 组件、设计系统和静态站构建脚本，以及专项检查 |
| [`assets/components/`](../assets/components/) / [`r/`](../r/) | 构建生成的预览资源与 shadcn registry 条目 |
| [`docs/`](./) | 组件使用说明、设计系统、来源与开发文档 |
| `dist/` | `npm run build:site` 生成的静态部署产物 |

[`cli/`](../cli/)、[`cli-legacy/`](../cli-legacy/)、[`refine/`](../refine/) 和上游 transition 示例保留为参考资料；当前组件库由 `components/catalog.json` 驱动。

## 新增组件或视觉样式

1. 在 `components/ui/` 添加组件、样式与必要的来源和许可说明。CSS 选择器与自定义属性应限制在组件范围内。
2. 在 `components/preview/` 添加默认导出的 React 预览组件，接受 `{ compact?: boolean }`，并提供对应变体和尺寸的演示。
3. 在 `components/catalog.json` 注册唯一 `id`、`category`、组件与预览路径、导出名、用法、依赖和 registry 文件。可参考 `soft-button`；应用模板使用 `registry:block`，普通组件默认 `registry:ui`。
4. 更新对应组件文档、[组件说明](../components/ui/README.md)与[来源记录](credits.md)，再运行构建、类型检查和相关组件的专项检查。

构建会为每个样式生成 `detail.html?t=<id>`、源码面板和 `r/<id>.json`。`aliases` 用于保留旧的详情路由。设计系统的添加流程见[设计系统文档](design-systems.md)。

## 常用命令

| 命令 | 用途 |
| --- | --- |
| `npm run build` | 构建组件与设计系统 |
| `npm run build:components` | 只构建组件预览、源码资源和 registry |
| `npm run build:design-systems` | 只构建设计系统 |
| `npm run build:site` | 重建并整理完整的 `dist/` 静态站 |
| `npm run check:components` | 组件 TypeScript 检查 |
| `npm run test:design-systems` | 设计系统生成、导航与交互检查 |
| `npm run test:preview-loading` | 构建后的预览加载和资源预算检查 |

专项检查以 [`package.json`](../package.json) 的 `test:*` 脚本及各组件文档为准。例如 `npm run test:composer`、`npm run test:shelves`、`npm run test:theme-toggler`。按改动范围执行相关检查；截图展示与文档校验不代替组件交互验证。

站点页脚使用 `BrickyardFooter`，当前 Library 链接分为 Library / Components 两列，Docs、Project、品牌首页链接、介绍和署名均保留。内容统一维护于 [`components/site/footer-content.json`](../components/site/footer-content.json)。[`build/site-footer.mjs`](../build/site-footer.mjs) 用实际 React 组件生成静态 HTML，再为首页、组件/文档页、设计系统目录和设计系统详情注入共享资源。导航在 JavaScript 加载前即可使用；接近页脚时才加载 React，积木场景继续按组件规则延迟初始化。常规构建命令会同步重建页脚；专项检查为 `npm run test:site-footer`。

预览按组件加载，详情页只初始化选中组件，首页卡片接近视口时才加载。源码、字体和图片分别缓存；具体实现和验证见[预览性能](preview-performance.md)。发布配置见[部署说明](deployment.md)。
