import { VinylShelf } from "../ui/vinyl-shelf"
import { records } from "./shelf-data"

export default function VinylShelfPreview({ compact = false }: { compact?: boolean }) {
  return <div className={compact ? "demo compact" : "demo"}>
    <VinylShelf items={records} />
    {!compact && <p className="mt-7 text-center text-xs opacity-60">点击、拖动或横向滚动切换 · 支持左右方向键 · 点击歌名打开 Apple Music</p>}
  </div>
}
