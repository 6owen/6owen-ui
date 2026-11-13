# Distortion Footer

分类：**Footer**。预览：`detail.html?t=distortion-footer`。安装：`r/distortion-footer.json`。

从提供的 china-university 页脚提取截图中的版权栏和品牌大字。保留原有文字纹理尺寸、15×15 位移网格、鼠标半径、强度和 shader。鼠标或触控笔划过文字会产生局部变形，随后平滑复原。原项目文件保持原样。

```tsx
import { DistortionFooter } from '@/components/ui/distortion-footer'

<DistortionFooter
  text="6owen-ui Distortion Footer"
  copyright="© 2026 DaXue. All rights reserved."
  links={[
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Security', href: '/security' },
  ]}
/>
```

| 属性 | 默认值 | 说明 |
| --- | --- | --- |
| `text` | `6owen-ui Distortion Footer` | 品牌大字。 |
| `copyright` | `© 2026 DaXue. All rights reserved.` | 版权行，接受 React 节点。 |
| `links` | Privacy / Terms / Security | 含 `label`、`href` 和普通链接属性的数组。默认地址为 `#`，请替换为实际页面。 |
| `defaultTheme` | `light` | 非受控主题初值，支持 `light` / `system` / `dark`。 |
| `theme` / `onThemeChange` | — | 受控主题与变更回调，可连接应用的主题 Provider。 |
| `paused` | `false` | 暂停文字交互；恢复后继续复原。 |
| footer 属性 / `ref` / `children` | — | 外层元素属性与补充内容。 |

主题按钮默认只控制此组件，不改写页面根节点或持久化应用设置。System 会跟随操作系统的浅色/深色变化。默认高度约 372px；窄容器下版权栏换行，文字区高度降为 180px。首页缩略图等比缩放完整页脚。

也可以单独使用文字面板：

```tsx
import { DistortionTextPanel } from '@/components/ui/distortion-footer'

<DistortionTextPanel
  text="YOUR STUDIO"
  canvasBackground="#fcfcf9"
  textColor="#111827"
  style={{ height: 280 }}
/>
```

面板还接受 `fontFamily`、`paused` 和普通 div 属性。默认使用原项目的 Outfit 品牌字体；如指定自定义字体，调用方负责提供对应字体声明，面板会在字体加载完成后重绘。Outfit 与版权栏的 Work Sans 字体均已本地打包，并附 SIL OFL 许可。

停止移动后，指针速度和位移会衰减至零，再停止动画帧。离屏、后台标签页、暂停以及系统减少动态效果都会停止动画；没有 WebGL 时保留可读的 SVG 文字。触摸不会触发扭曲，保留页面滚动。

卸载、主题/文字变化和初始化失败均会清理渲染器、几何体、材质、纹理、观察器及事件监听器。文字面板带有可访问名称，装饰画布隐藏于辅助技术。

来源文件、原始快照校验值、字体说明见 [SOURCES.md](../components/ui/distortion-footer/SOURCES.md)。
