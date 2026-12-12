# 静态部署

[返回文档索引](README.md)

6owen-ui 的组件库是静态站点，不需要应用服务器、数据库或运行时密钥。构建使用 Node.js 24，版本见 [`.node-version`](../.node-version)。

```sh
npm ci
npm run build:site
```

`build:site` 和 `build` 使用同一构建入口。只发布生成的 `dist/`，其中包含首页、组件详情、设计系统、资源、`r/` 安装包、`.well-known/skills/` 和文档。开发文件及继承的上游 demo、账户和支付页面不会进入发布目录。本地预览流程见[本地开发](development.md)。

## Netlify

线上入口：[6owen-ui.netlify.app](https://6owen-ui.netlify.app/)。仓库中的 [`netlify.toml`](../netlify.toml) 已设置：

| 配置 | 值 |
| --- | --- |
| Build command | `npm run build:site` |
| Publish directory | `dist` |
| 环境变量 | 无必需项 |

导入 Git 仓库并选择发布分支。使用 `main` 的 Git 集成时，推送到 `main` 才会触发对应部署；仅在本地提交不会发布。分支连接与部署结果以 Netlify 控制台为准。

安装并登录 Netlify CLI 后：

```sh
# 构建并创建预览部署
netlify deploy

# 构建并发布到生产环境
netlify deploy --prod
```

尚未关联站点时，CLI 会提示选择或创建站点。未全局安装 CLI 时，可使用 `npx --yes netlify-cli deploy`；生产发布加 `--prod`。

配置参考：[Netlify file-based configuration](https://docs.netlify.com/build/configure-builds/file-based-configuration/)。

## Cloudflare Workers Static Assets

[`wrangler.jsonc`](../wrangler.jsonc) 指定 Worker 名称为 `6owen-ui`，部署前运行 `npm run build:site`，静态资源目录为 `dist/`。如该名称已用于其他项目，请先修改 `name`。

安装 Wrangler 4 并完成账户登录后：

```sh
wrangler login
wrangler deploy --dry-run
wrangler deploy
```

`wrangler deploy --dry-run` 用于发布前校验，`wrangler deploy` 才执行发布。可使用 `wrangler dev` 在本地预览。

使用 Workers Git 集成时，deploy command 设为 `npx wrangler deploy`；Wrangler 会执行配置内的构建，控制台无需再填写单独的 build command。

Cloudflare Pages 也可以发布同一份 `dist/`：build command 为 `npm run build:site`，output directory 为 `dist`。仓库自带的 Wrangler 配置面向 Workers。

配置参考：[Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/get-started/)。

## 发布后检查

检查 `/`、`/detail.html?t=soft-button`、`/design-systems.html` 和 `/r/soft-button.json`。组件安装命令使用当前站点的 origin。不存在的文件应返回 404；此站点不需要 SPA fallback。

本文说明配置和操作步骤，不表示已执行部署或完成线上验收。查看实际部署记录和目标站点后，再确认发布结果。
