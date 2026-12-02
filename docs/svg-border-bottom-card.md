# Border Bottom SVG Card

分类：**SVG**。预览：`detail.html?t=svg-border-bottom-card`。安装：`r/svg-border-bottom-card.json`。

复现参考图中的黑色卡片、白色下方区域和连续波浪底边。预览保留空白表面，方便直接查看边缘效果。

```tsx
import { SvgBorderBottomCard } from '@/components/ui/svg-border-bottom-card'

<div style={{ background: '#fff' }}>
  <SvgBorderBottomCard style={{ minHeight: 248 }}>
    {/* 任意卡片内容 */}
  </SvgBorderBottomCard>
</div>
```

支持 `children`、`className`、`style`、普通 div 属性和 ref。卡片默认黑底、白字、32px 内边距、248px 最小高度，并在下方保留 48px 外边距容纳装饰层。不要对卡片自身设置 `overflow: hidden`，否则会裁掉向外延伸的底边。

也可以单独使用 `SvgBorderBottomEdge`，放入已有的 `position: relative` 区块，沿用原始绝对定位。此时由调用方为下方预留至少 48px 空白。

```tsx
import { SvgBorderBottomEdge } from '@/components/ui/svg-border-bottom-card'

<div style={{ position: 'relative', background: '#0b0b0b', minHeight: 248, marginBottom: 48 }}>
  <SvgBorderBottomEdge />
</div>
```

原始定位参数完整保留：`bottom: -48px`、`height: 56px`、`background-position: -9px 0`、`background-size: 845px 56px` 和 `repeat-x`。SVG 不随容器宽度拉伸，宽屏通过横向平铺延续波浪。

SVG 本身是白色波浪带，上下都有轮廓。下方应使用白色背景，以融合同一条带的下沿；卡片内容底部留出 8px 装饰重叠空间。装饰层设置 `aria-hidden="true"` 和 `pointer-events: none`。

原文件已下载到 [assets/svg/hero-edge.svg](../assets/svg/hero-edge.svg)，可直接保存；安装包也将原文件写入 `public/svg/hero-edge.svg`。CSS 内嵌相同 SVG，使用时无需请求 Arc。素材来源：[Arc farewell](https://arc.net/farewell/)、[原始 SVG](https://arc.net/farewell/assets/hero-edge.svg)。详细出处和校验值见 [SOURCES.md](../components/ui/svg-border-bottom-card/SOURCES.md)。
