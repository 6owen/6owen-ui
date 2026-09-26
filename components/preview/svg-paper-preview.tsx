import { SvgPaper } from "../ui/svg-paper"
import { PaperPreview } from "./paper-preview"
export default function SvgPaperPreview({ compact = false }: { compact?: boolean }) {
  return <PaperPreview compact={compact} Surface={SvgPaper} />
}
