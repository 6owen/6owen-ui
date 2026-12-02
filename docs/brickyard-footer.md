# Brickyard Footer

分类：**Footer**。预览：`detail.html?t=brickyard-footer`。安装：`r/brickyard-footer.json`。

从 [Brickyard Footer demo](https://brickyard-footer.vercel.app/) 移植的可交互页脚：四组导航、中央骰子标志、80 块左右的彩色积木和柔和阴影。积木从上方落下后可以拖拽、抛掷。点击骰子，模拟协作光标会搬运积木，拼出笑脸、爱心或花朵；完成后可再次点击，打散并重建。这些光标是本地动画，不代表真实在线用户。

```tsx
import { BrickyardFooter } from '@/components/ui/brickyard-footer'

<BrickyardFooter />
```

| 属性 | 默认 | 说明 |
| --- | --- | --- |
| `brandName` | `Brickyard` | 骰子旁的品牌文字。 |
| `brandHref` | — | 品牌文字作为独立首页链接，骰子仍是构建按钮。 |
| `tagline` | — | 品牌下方的介绍文字。 |
| `groups` | 原 demo 的四组链接 | 最多四组，每组含 `title` 和 `links`；链接含 `label`、`href` 以及普通 a 标签属性。前两组在左，后两组在右。 |
| `paused` | `false` | 暂停物理模拟、骰子和协作动画。恢复后从原进度继续。 |
| `style` / `className` | — | 自定义高度和外层样式。默认高度 760px，最小高度 600px。 |
| `children` / footer 属性 / `ref` | — | 透传给 footer 元素，可补充自己的页脚内容。 |

```tsx
<BrickyardFooter
  brandName="Your studio"
  groups={[
    { title: 'Studio', links: [{ label: 'About', href: '/about' }] },
    { title: 'Work', links: [{ label: 'Projects', href: '/projects' }] },
    { title: 'Elsewhere', links: [{ label: 'GitHub', href: 'https://github.com/your-studio' }] },
    { title: 'Say hello', links: [{ label: 'Email', href: 'mailto:hello@example.com' }] },
  ]}
  style={{ height: 800 }}
/>
```

默认链接保留原 demo 的 `#` 占位地址；使用时替换为实际目标。宽容器保持原版左右四列和中央标志；窄容器把标志移到导航上方。首页缩略图等比缩放完整场景，详情页则按实际容器宽度响应。

依赖 `three` 和 `cannon-es`。积木、骰子、光标和阴影均由代码生成，没有运行时 CDN、外部模型、纹理或字体请求。Geist 字体和 OFL 许可随组件一起安装。

场景进入视口后才初始化；离屏、切换标签页或设置 `paused` 时停止动画帧。卸载会解除指针捕获、监听器和观察器，清空物理世界与定时任务，并释放两个 WebGL 渲染器、几何体、材质、环境和阴影资源。多个实例各自持有场景与 DOM，不使用全局 ID。

系统启用减少动态效果时显示静止积木堆，并关闭骰子构建；导航仍可使用。WebGL 不可用或上下文丢失时显示基础页脚和静态标志。鼠标、触控笔可以拖拽积木；触摸画布保留页面纵向滚动，纵向手势可能由浏览器接管。

原版参考与代码快照、校验值和许可边界见 [SOURCES.md](../components/ui/brickyard-footer/SOURCES.md)。
