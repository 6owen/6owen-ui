import { ProfileReceipt } from "../ui/profile-receipt"
import { profileDemo } from "./paper-craft-demo-data"
import { paperCraftPreviewStyles } from "./paper-craft-preview-styles"

export default function ProfileReceiptPreview({ compact = false }: { compact?: boolean }) {
  return <div className={`paper-craft-demo paper-craft-receipt-demo ${compact ? "compact" : ""}`}>
    <style>{paperCraftPreviewStyles}</style>
    <ProfileReceipt {...profileDemo} inert={compact} aria-label="Pip studio receipt" />
  </div>
}
