# 本地开发

[返回文档索引](README.md)

## 启动

使用 [Node.js 24](../.node-version) 和 npm。在仓库根目录运行以下命令。

```sh
npm ci
npm run dev
```

首次构建完成后，打开 [首页](http://127.0.0.1:4173/)、[Soft Button](http://127.0.0.1:4173/detail.html?t=soft-button) 或 [设计系统](http://127.0.0.1:4173/design-systems.html)。可用 `PORT=4174 npm run dev` 更换端口。

开发服务只提供 `dist/`。修改组件、站点、目录数据或素材后，等终端提示构建完成，再刷新页面。编译出错时保留上一次成功的站点，修复源码后会自动重试。

## 在哪里改

| 位置 | 维护内容 |
| --- | --- |
| [components/ui](../components/ui/) | 可安装的 React 组件、局部样式、素材和许可 |
| [components/preview](../components/preview/) | 演示控件、按需加载、Shadow DOM 和弹出层。整页预览在 [templates](../components/preview/templates/) |
| [components/catalog.json](../components/catalog.json) | 组件 ID、旧链接别名、分类、示例、预览入口、依赖与安装文件清单 |
| [templates/deckclip](../templates/deckclip/) | ZedLike 独立 Next.js 项目，包含自己的依赖与构建配置 |
| [templates/lizhi-cd](../templates/lizhi-cd/) | [李志的 CD 机](lizhi-cd-template.md)的原站前端、媒体包和本地预览服务 |
| [site](../site/) | `pages/` 放 HTML 模板，`scripts/` 和 `styles/` 放浏览器交互与样式，`footer/` 放共享页脚，`design-systems/` 放设计系统界面 |
| [design-systems](../design-systems/) | [设计系统](design-systems.md)目录、DESIGN.md、PROMPT.md 和示例页面 |
| [assets](../assets/) | 站点标识、字体与预览素材 |
| [build](../build/) | [站点构建](../build/site.mjs)、[目录与安装包](../build/catalog.mjs)、[预览编译](../build/previews.mjs)和页面渲染 |
| [tests](../tests/) | 组件行为、预览生命周期、安装文件与站点交互测试 |
| [docs](./) | 使用指南、开发说明与[来源记录](credits.md) |

`dist/` 由构建生成，可以从干净的检出目录重建。HTML、`dist/assets/components/`、`dist/assets/site-footer/` 和 `dist/r/` 无需提交。已发布的 `/detail.html?t=<id>`、`/assets/components/` 和 `/r/<id>.json` 沿用原有地址。本地工具若直接读取文件，请先运行 `npm run build`，再读取 `dist/r/<id>.json`。

[Skill 组件索引](../skills/6owen-ui/references/catalog.md)供 GitHub 安装使用，随组件构建同步更新，目录变更时一起提交。上游过渡效果和历史页面见 [legacy](../legacy/)，独立 CLI 和 Refine 仍按各自包的流程维护。

## 新增组件

1. 在 `components/ui/` 添加组件、样式、素材与来源说明。约束 CSS 选择器和自定义属性的作用域。
2. 在 `components/preview/` 添加默认导出的 React 预览，接受 `{ compact?: boolean }`。首页使用紧凑模式，详情页展示交互和变体。包含全局样式、固定导航或整页滚动的模板用 `previewDocument` 单独预览。
3. 在 `components/catalog.json` 登记组件。参考 `soft-button` 填写导出名、用法、依赖与安装路径。普通组件默认 `registry:ui`，应用模板用 `registry:block`。重命名时用 `aliases` 保留旧链接。
4. 更新[组件清单](../components/ui/README.md)、[文档索引](README.md)和[来源记录](credits.md)。在 `tests/` 增加 `*.test.tsx` 或 `*.test.mjs`，运行类型检查和测试，再打开首页与详情试用。

## 构建与验证

| 命令 | 用途 |
| --- | --- |
| `npm run check:components` | 按根目录 [tsconfig.json](../tsconfig.json) 检查组件、站点和测试的 TypeScript 类型 |
| `npm test` | 重新构建一次，自动发现并运行全部测试 |
| `npm run test:site` | 导航、筛选、复制、设计系统、页脚和安装文件 |
| `npm run test:registry` | 逐个编译安装包，核对源码面板、旧链接及 Skill 索引 |
| `npm run test:preview-loading` | [预览加载与性能](preview-performance.md)、模板尺寸和资源预算 |
| `npm run build` 或 `npm run build:site` | 重建完整的 [静态部署目录](deployment.md) |
| `npm run build:components` | 重建组件页、预览、registry 和 Skill |
| `npm run build:design-systems` | 重建设计系统页面及资源 |

原有 `test:*` 命令保留，也可用 `node tests/run.mjs shelves carousel` 按文件名运行多组测试。依赖发布产物的测试会先构建站点。修改共享样式、页脚或跨页面导航后，使用完整构建核对各页面。

[页脚内容](../site/footer/footer-content.json)和 [React 页脚](../site/footer/footer.tsx)同时用于静态 HTML 和客户端挂载。即使脚本还没有加载，导航链接也可用。交互脚本在页脚接近视口时加载。
