import { MouseTailGSAP } from "../ui/mouse-tail-gsap"
import { MouseTailStage } from "./mouse-tail-stage"

export default function MouseTailGSAPPreview({ compact = false }: { compact?: boolean }) {
  return <MouseTailStage compact={compact} title="MOUSE TAIL · GSAP" caption="A soft trail. A precise circle.">
    {paused => <MouseTailGSAP scope="container" paused={paused} />}
  </MouseTailStage>
}
