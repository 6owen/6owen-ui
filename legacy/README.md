# 上游参考资料

这里保留 [Transitions.dev](https://github.com/Jakubantalik/transitions.dev) 的过渡效果数据、提取器、模板和原版条款快照。它们与 6owen-ui 的组件目录独立，网站构建不会发布这些文件。原版条款和隐私页面中的链接属于历史站点。

在仓库根目录可重建上游资料。

- `npm run build:transitions` 从 `recipes.json`、`tokens.css`、`templates/` 和 `snippets/` 生成 `skills/transitions-dev/`。也可以将 `SOURCE_HTML` 指向可信的原始 Transitions.dev HTML 导出文件。
- `python3 legacy/build-transition-pages.py` 读取 `transitions-data.json`，生成历史 `transitions/` 和 `sitemap.xml`。这些页面使用上游域名，生成结果不提交。
- `npm --prefix refine run build:website-demo` 按当前 Refine 源码生成 `website-demo.html`。生成器与历史演示文件的版本有差异，如需当时页面请使用下面的快照。

原站的登录、付费、产品演示、配套媒体和重构前的静态快照可在[归档版本](https://github.com/6owen/6owen-ui/tree/4f8adddc4a72970890481a74c0d30025acda1c6e)查阅。若本地已有该提交，可将完整旧版解包到单独的临时目录。

```sh
snapshot=$(mktemp -d)
git archive 4f8adddc4a72970890481a74c0d30025acda1c6e | tar -x -C "$snapshot"
echo "$snapshot"
```

独立的 [CLI](../cli/)、[兼容包](../cli-legacy/)、[Refine](../refine/) 和 [Skills](../skills/) 保留各自的发布路径。
