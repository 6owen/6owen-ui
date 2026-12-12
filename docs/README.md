# 文档

[项目首页](../README.md) · [在线组件库](https://6owen-ui.netlify.app/) · [在线使用指南](https://6owen-ui.netlify.app/detail.html?doc=introduction)

## 使用与维护

- [本地开发](development.md)：环境、启动、目录结构、新增组件与检查命令。
- [静态部署](deployment.md)：Netlify、Cloudflare Workers / Pages 的构建与发布配置。
- [设计系统](design-systems.md)：使用和编写独立的 DESIGN.md、Prompt 与页面预览。
- [预览性能](preview-performance.md)：按需加载、资源缓存与加载检查。
- [来源与许可](credits.md)：组件、字体、素材及上游框架的出处和许可说明。

组件的实时目录、安装文件和依赖以 [`components/catalog.json`](../components/catalog.json) 为准。下表链接详细说明；没有独立文档的样式链接到对应源码。

## 组件与模板

| 分类 | 文档 |
| --- | --- |
| Template | [BoAI Agent Template](boai-agent-template.md) · [Tonal Workspace Template](tonal-workspace-template.md) · [Template Landing Page](template-landing-page.md) · [Studio Landing Template](studio-landing-template.md) · [ZedLike](zedlike-template.md) · [Winkfold](winkfold-template.md) · [李志的 CD 机](lizhi-cd-template.md) |
| Page Sections | [BoAI Hero](boai-hero.md) · [Grid Hero](grid-hero.md) · [Hero Film Track](hero-film-track-and-draw-footer.md) · [Scroll Hide Header / Scroll Fade Header](scroll-headers.md) · [Draw Footer](hero-film-track-and-draw-footer.md) · [Brickyard Footer](brickyard-footer.md) · [Distortion Footer](distortion-footer.md) |
| Controls | [Soft Button](../components/ui/soft-button.tsx) · [Capsule Button](grid-hero.md) · [Texture Button](../components/ui/texture-button.tsx) · [Zed Button](zed-button.md) · [Neumorphic Button](neumorphic-button.md) · [Game Button](tactile.md) · [View Transition Theme Toggler](view-transition-theme-toggler.md) · [Search](seek.md) |
| Chat | [Chat Composer](chat-composer.md) · [Glossy Bubble / Glass Avatar](glossy-chat.md) · [Porthole Avatar](tactile.md) |
| Cards & Profiles | [Border Card](border-card.md) · [Customize Card](customize-card.md) · [Soft Card](soft-card.md) · [Texture Card](texture-card.md) · [Profile Receipt / Career Receipt](paper-craft.md) |
| Gallery & Media | [Gallery Folder](gallery-folder.md) · [Frosted Folder Lookbook](frosted-folder-lookbook.md) · [Zoom Gallery](zoom-gallery.md) · [Image Compare](image-compare.md) · [Carousel](carousel.md) · [Now Playing](sound.md) |
| Books & Shelves | [Paper Book](paper-craft.md) · [Sketchbook](sketchbook.md) · [Leaf Book](leaf-book.md) · [Bookshelf / CD Shelf](shelves.md) · [Coverflow CD Shelf](coverflow-cd-shelf.md) |
| Background · Animated | [Silk](silk.md) · [Sunlight Shadows](evergarden-backgrounds.md) |
| Background · Pattern | [Texture Overlay](texture-overlay.md) · [Fan Pattern](fan-pattern.md) |
| Background · Noise | [Background Image Texture](bg-image-texture.md) · [Zed Noise](zed-noise.md) · [Noise](noise.md) · [Arc Noise](arc-noise.md) |
| Background · Paper / Glass | [SVG Paper / Laper Paper / Black Paper](paper-backgrounds.md) · [Fluted Glass](fluted-glass.md) · [Paper Texture](evergarden-backgrounds.md) |
| Cursor | [Pixel Cat](pixel-cat.md) · [Eye Tracker](eye-tracker.md) · [Curly Cursor](curly-cursor.md) · [Mouse Tail GSAP / Mouse Tail](mouse-tails.md) |
| Stickers & Badges | [Sticker Forge](sticker-forge.md) · [Metal Badge](metal-badge.md)（[代码检查记录](metal-badge-review.md)） |
| Mockup | [Glass Phone Mockup](glass-phone-mockup.md) · [Glass Pad Mockup](glass-pad-mockup.md) · [Safari](safari.md) · [iPhone](iphone.md) · [Pad](pad.md) |
| SVG | [Border Bottom SVG Card](svg-border-bottom-card.md) |

## 历史与来源

[2026-11-07 README 归档](archive/readme-2026-11-07.md) 保留改版前的完整介绍、组件细节和原有命令。历史内容按其记录时间阅读；当前配置以源码与对应专题文档为准。

站点框架改编自 [Transitions.dev](https://github.com/Jakubantalik/transitions.dev)。各组件与素材的来源、许可范围不同，详见 [Credits](credits.md) 及随组件提供的许可文件。
