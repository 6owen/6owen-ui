import { MouseTail } from "../ui/mouse-tail"
import { MouseTailStage } from "./mouse-tail-stage"

export default function MouseTailPreview({ compact = false }: { compact?: boolean }) {
  return <MouseTailStage compact={compact} className="mouse-tail-demo--fine" title="MOUSE TAIL · FREEHAND" caption="18px · 10% opacity · Space to show / hide">
    {paused => <MouseTail scope="container" paused={paused} />}
  </MouseTailStage>
}
