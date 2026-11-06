# README 截图

这些图片于 2026-11-07 从 [6owen-ui 线上网站](https://6owen-ui.netlify.app/) 的真实浏览器页面采集，视口均为 1440 × 960。使用独立浏览器会话，保留网站实际内容与 Netlify 标识，没有拼接或替换界面内容。

| 文件 | 页面 | 状态 |
| --- | --- | --- |
| `components-light.png` | `/` | 浅色主题，All 分类，默认排序，页面顶部 |
| `components-dark.png` | `/` | 深色主题，All 分类，默认排序，页面顶部 |
| `component-detail.png` | `/detail.html?t=coverflow-cd-shelf` | 浅色主题，Preview 标签，默认唱片 |
| `design-systems.png` | `/design-systems.html` | Fieldwork，Preview / Web / Light |

重新采集时打开对应线上地址，设置同样的视口，通过网站外观菜单选择主题，并等待字体、图片和可见组件预览加载完毕后截取当前视口。首页的可见组件容器应为 `data-preview-state="ready"`；截图中不应出现 Loading preview。

根 README 使用 `<picture>` 按阅读者的 `prefers-color-scheme` 选择首页主图，其余截图收纳在 `<details>` 中。图片仅记录采集时的线上展示状态。
