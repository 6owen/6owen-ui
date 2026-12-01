# Hero Film Track 和 Draw Footer

这两个组件可以分别安装。Hero 取自首页的 `.laper-hero-film-track`。Footer 取自页面最底部的 `.landing-draw-scope.laper-monologue-desk-floor`，是位于链接导航下方的品牌签名。[原页](https://laper.ai/)

## Hero Film Track

```tsx
import { HeroFilmTrack } from "@/components/ui/hero-film-track"

export function FilmStrip() {
  return <HeroFilmTrack />
}
```

轨道占满父容器的宽度。上下两排齿孔之间，12 幅构图示例沿水平方向循环移动。默认画面随组件安装，可离线显示。WebGL 绘制画框光晕和绿色流光，无法创建 WebGL 上下文时仍可看到滚动的图片。

用 `images` 传入自己的图片地址数组，用 `speed` 调整滚动速度（默认每秒 44 个 CSS 像素），或用 `paused` 暂停。跨域图片需要允许 CORS 才能参与 WebGL 绘制。

## Draw Footer

```tsx
import { DrawFooter } from "@/components/ui/draw-footer"

export function Footer() {
  return <DrawFooter wordmark="Studio" theme="dark" />
}
```

默认字标为 Studio，`wordmark` 适合短品牌名。`theme` 支持 `dark` 和 `light`。字标进入视口后描边一次，启用减少动态效果时直接显示完成的轮廓。
