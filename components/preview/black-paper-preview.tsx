import { BlackPaper } from "../ui/black-paper"
import { PaperPreview } from "./paper-preview"
export default function BlackPaperPreview({ compact = false }: { compact?: boolean }) {
  return <PaperPreview compact={compact} Surface={BlackPaper} dark />
}
