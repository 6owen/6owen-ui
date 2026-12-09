# Studio Landing Template

Studio 是一个编剧与电影制作工作台的首页模板。它沿用参考页的深色机框、衬线标题、35mm 胶片带和分栏编辑台，以虚构项目《The Last Ferry》串起剧本、镜头、诊断和写作指南。[设计参考](https://laper.ai/)

## 预览与安装

在组件库的 Template 分类打开 Studio Landing Template。详情页 **Copy prompt** 左侧的 **Open full site** 可打开独立页面。详情页的安装命令使用 shadcn 的 `registry:block`，会一并安装样式、素材和复用的组件。

```tsx
import { StudioLandingTemplate } from "@/components/ui/studio-landing-template"

export default function Page() {
  return <StudioLandingTemplate />
}
```

建议在独立路由挂载一个实例。组件库的演示使用 iframe，因此工作台弹窗、页内导航和滚动都在模板页面内运行。

## 替换内容

| 文件 | 可修改的内容 |
| --- | --- |
| `studio-landing-template.tsx` | 页首、导航、剧本下载、工作台入口 |
| `studio-landing-template/hero.tsx` | 初始剧本、场景名、镜头顺序、分镜播放速度 |
| `studio-landing-template/materials.tsx`、`materials.css` | 分隔条和页脚的两种凹孔点阵、轨道压线、面板边缘和阴影 |
| `studio-landing-template/media.ts` | 六张本地 mock 剧照，依次为码头、无线电、峡湾、船员、阶梯和归港。可按相同顺序替换为自己的图片 URL 或导入资源 |
| `studio-landing-template/middle.tsx` | 四种创作工作区、流程、剧本诊断和技术模块的演示数据 |
| `studio-landing-template/lower.tsx` | 创作原则、房间笔记、指南、常见问题及页脚链接 |

点击 **Start writing** 可在弹窗内选场并编辑剧本，**Cinema** 可播放、暂停或拖动六个镜头组成的分镜预演。**Resources → Sample screenplay** 下载初始草稿的 Fountain 文件。编辑内容保存在本次页面会话中，刷新后恢复示例数据。

六张场景图由本项目生成，随安装包提供。分镜预演以本地剧照按时间播放；剧本分析、创作工作区和社区内容也使用本地示例数据。

剧本编辑器的稿纸沿用组件库的本地纸纹，以 35% 透明度正片叠底。机框的颗粒、卡片的细纹和点阵由 CSS 绘制。桌面页脚两侧各有一块 18 × 3 孔板，窄屏时两块孔板改为在文字上下排列，章节分隔条保留交错孔排。
