import { Bookshelf } from "../ui/bookshelf"
import { books } from "./shelf-data"

export default function BookshelfPreview({ compact = false }: { compact?: boolean }) {
  return <div className={compact ? "demo compact" : "demo"}>
    <Bookshelf items={books} />
    {!compact && <p className="mt-7 text-center text-xs opacity-60">点击书脊展开 · 左右方向键切换 · 点击书名查看详情</p>}
  </div>
}
