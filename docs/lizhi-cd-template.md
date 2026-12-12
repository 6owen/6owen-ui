# 李志的 CD 机

[原站](https://zhuang.bi/?astra) · [组件详情](../detail.html?t=lizhi-cd-template) · [整页预览](../assets/components/lizhi-cd-template.html)

这是 2026 年 12 月 12 日保存的 B&B 1701 浏览器发布版。模板沿用原站的播放器、选碟架、明暗主题、触控和快捷键，保留 21 张专辑的封面、269 首曲目资料和 7 个操作音效。

## 运行原版

在已安装依赖的 6owen-ui 仓库中执行以下命令，打开终端打印的 `/?astra` 地址。

```sh
cd templates/lizhi-cd
npm run dev
```

单独安装 `lizhi-cd-template` 后，在该目录先运行 `npm install`。使用 Node.js 24。`npm run build` 可直接还原 `dist/` 下的 52 个静态文件。原版的绝对路径和 Service Worker 需要独立站点的根目录。React 页面可用 `<LizhiCdTemplate src={playerUrl} />` 嵌入这个独立地址。

## 文件与接口

- `source/` 保存原站发布的 HTML、JS、CSS、SVG、曲库、应用清单和 Service Worker。`media.json` 以 Base64 保存二进制文件，供安装包无损还原。
- `prepare.mjs` 只在生成组件库预览时调整资源路径、延迟歌曲加载并停用站点级 Service Worker。独立构建完整保留原始文件。
- `server.mjs` 为本地预览按需转发曲库里的音频请求。播放依赖原站接口和网络。歌曲文件及原站后端未打包。单独托管静态文件时，需要提供同源的 `/api/audio/` 服务或相应文件。
- 访客数来自 `visitors.json` 的保存值。留言界面保留，本地服务不转发反馈。

原站将音频来源标为 [ventuss/nanjing-lizhi](https://huggingface.co/datasets/ventuss/nanjing-lizhi)。网站设计、代码、音乐和封面归各自权利人所有。公开使用前请核对授权范围。
