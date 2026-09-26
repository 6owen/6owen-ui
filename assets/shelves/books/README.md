<!-- input: 微信读书「已读」书架的书名、原始封面与阅读链接。
output: 首页书架的 11 张本地封面及来源清单。
pos: 首页书籍素材目录；更新时同步本注释和所属目录 README。 -->

> 一旦我所属的文件夹有所变化，请更新我。

2026-09-07 从用户已登录 Chrome 的[微信读书「已读」书架](https://weread.qq.com/web/shelf/archive/1788787439)保存，按页面顺序排列；封面保持下载时的原始字节与比例。
在 `src/components/home-shelves/personal.ts` 手动维护本地快照，`title` 去掉中英文括号及其中内容，保留非括号副标题；作者来自公开书籍页，《置身事内》《我的世界观》从封面核对。书脊配色按封面选取，仅用于界面展示。
《置身事内》《我的世界观》使用书架中的用户导入版封面，原阅读链接需要微信读书登录；其余为微信读书公开书籍页。封面版权归各自权利人所有。

| 文件 | 地位 | 功能 / 阅读链接 |
| --- | --- | --- |
| `chang-an-de-li-zhi.jpg` | 书籍封面 | [长安的荔枝](https://weread.qq.com/web/reader/cc932860813ab67c2g014597) |
| `san-ti-quan-ji.jpg` | 书籍封面 | [三体全集](https://weread.qq.com/web/reader/ce032b305a9bc1ce0b0dd2a) |
| `fan-ren-xiu-xian-zhuan.jpg` | 书籍封面 | [凡人修仙传](https://weread.qq.com/web/reader/f8932040571886f89dbe6b5) |
| `zang-di-mi-ma.jpg` | 书籍封面 | [藏地密码](https://weread.qq.com/web/reader/018324f05c896401803c751) |
| `tai-ping-ke-zhan.jpg` | 书籍封面 | [太平客栈](https://weread.qq.com/web/reader/ca732ef071f43f7dca70bdd) |
| `da-feng-da-geng-ren.jpg` | 书籍封面 | [大奉打更人](https://weread.qq.com/web/reader/72432c2071c4a37d72460a5) |
| `fu-han.jpg` | 书籍封面 | [覆汉](https://weread.qq.com/web/reader/b65324d0714878dab653f19) |
| `shao-song.jpg` | 书籍封面 | [绍宋](https://weread.qq.com/web/reader/fad3207071a04972fadd9a5) |
| `zhi-shen-shi-nei.jpg` | 书籍封面 | [置身事内](https://weread.qq.com/web/reader/8fb42cf3643425f366551326d77326a7a42675a37356637356332444a4749795ab) |
| `zhong-nian-zhi-lu.jpg` | 书籍封面 | [中年之路：人格的第二次成型](https://weread.qq.com/web/reader/4a6323d0813ab763eg019c3e) |
| `wo-de-shi-jie-guan.jpg` | 书籍封面 | [我的世界观](https://weread.qq.com/web/reader/18c42533643425f38724539724139745732657836697036676f42345439556cf95) |
| `README.md` | 目录说明 | 来源、排序与维护约定 |
