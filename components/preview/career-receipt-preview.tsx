import { CareerReceipt } from "../ui/career-receipt"
import { careerDemo, careerSummary } from "./paper-craft-demo-data"
import { paperCraftPreviewStyles } from "./paper-craft-preview-styles"

export default function CareerReceiptPreview({ compact = false }: { compact?: boolean }) {
  return <div className={`paper-craft-demo paper-craft-receipt-demo ${compact ? "compact" : ""}`}>
    <style>{paperCraftPreviewStyles}</style>
    <CareerReceipt rows={careerDemo} summary={careerSummary} inert={compact} aria-label="Fictional career receipt" />
  </div>
}
