import { useRef } from "react"
import { Sketchbook } from "../ui/sketchbook"
import type { SketchbookHandle, SketchbookPage } from "../ui/sketchbook"
import styles from "./sketchbook-preview.css"

const pages: SketchbookPage[] = [
  {
    id: "unfinished-page", image: "assets/sketchbook/plate-laper.jpg",
    imageAlt: "台灯照着木桌上的老式打字机、胶片和钢笔",
    kicker: "日常手记 · 01", title: "还没写完的一页",
    description: "台灯亮着，纸上只有半句话。把今天想到的先记下来，剩下的，留给明天的自己。",
  },
  {
    id: "warm-soup", image: "assets/sketchbook/plate-bellybook.jpg",
    imageAlt: "木桌上一碗冒着热气的牛肉面，碗边搭着筷子",
    kicker: "日常手记 · 02", title: "一碗热汤的时间",
    description: "小店的窗蒙着一层雾，筷子搭在碗沿。先喝口汤，再想下午的事。",
  },
  {
    id: "after-work", image: "assets/sketchbook/plate-vibe.jpg",
    imageAlt: "夜晚窗边的桌上放着合上的电脑、键盘、咖啡和一盆植物",
    kicker: "日常手记 · 03", title: "合上电脑以后",
    description: "最后一行代码存好了，杯里的咖啡也凉了。合上电脑，才听见窗外下起了雨。",
  },
  {
    id: "stone-steps", image: "assets/sketchbook/plate-dopamine.jpg",
    imageAlt: "烛光和钢笔旁，层层石阶向远处的一点星光延伸",
    kicker: "日常手记 · 04", title: "沿着石阶慢慢走",
    description: "转过弯，还有一级石阶。鞋底沾了泥，风从山上吹下来，刚好在这里歇一会儿。",
  },
  {
    id: "tomorrows-letter", image: "assets/sketchbook/plate-love.jpg",
    imageAlt: "铺着白布的桌上摆着两只茶杯、一封信和一只小座钟",
    kicker: "日常手记 · 05", title: "给明天留封信",
    description: "信写到一半，茶已经凉了。想说的话也不多：最近好吗，有空一起坐坐。",
  },
  {
    id: "rainy-alley", image: "assets/sketchbook/plate-red-gate.jpg",
    imageAlt: "雨中的旧巷，红色木门前的石板路映着窗里的灯光",
    kicker: "日常手记 · 06", title: "雨停前的巷子",
    description: "屋檐还在滴水，红门前积着浅浅的光。借这里躲一场雨，顺便记住一条没走过的路。",
  },
  {
    id: "by-the-river", image: "assets/sketchbook/plate-shasha.jpg",
    imageAlt: "一个穿深色外套的人站在河边，远处是铁桥和山城",
    kicker: "日常手记 · 07", title: "在河边停一会儿",
    description: "桥上有人经过，河水一直往前。面馆还没开门，就靠着栏杆，再看一会儿对岸。",
  },
  {
    id: "small-keepsakes", image: "assets/sketchbook/plate-honors.jpg",
    imageAlt: "旧纸上收着一枚奖章、玻璃瓶、卡片、奖杯和一枝干叶",
    kicker: "日常手记 · 08", title: "抽屉里的收藏",
    items: [
      { title: "书页间压平的一枝叶子", meta: "散步时捡的" },
      { title: "一张舍不得丢的旧卡片", meta: "搬家时留下的" },
      { title: "一枚褪了色的小奖章", meta: "很久以前的" },
    ],
  },
]

export default function SketchbookPreview({ compact = false }: { compact?: boolean }) {
  const book = useRef<SketchbookHandle>(null)
  return <div className={`sketchbook-demo${compact ? " compact" : ""}`}>
    <style>{styles}</style>
    <Sketchbook ref={book} pages={pages} defaultIndex={5} intro={!compact} tilt={!compact} watermark="6OWEN JOURNAL" aria-label="日常手记翻页素描本"
      labels={{ previous: "上一页", next: "下一页", page: (index, total) => `第 ${index + 1} 页，共 ${total} 页` }} />
    {!compact && <div className="sketchbook-demo-footer"><span>拖动书页 · 点击左右翻页 · ← →</span><button type="button" onClick={() => book.current?.replayIntro()}>重播开场</button></div>}
  </div>
}
