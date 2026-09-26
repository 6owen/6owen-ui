import { LaperPaper } from "../ui/laper-paper"
import { PaperPreview } from "./paper-preview"
export default function LaperPaperPreview({ compact = false }: { compact?: boolean }) {
  return <PaperPreview compact={compact} Surface={LaperPaper} laper />
}
