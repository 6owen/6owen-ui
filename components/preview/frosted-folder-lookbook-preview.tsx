import { FrostedFolderLookbook } from "../ui/frosted-folder-lookbook"

export default function FrostedFolderLookbookPreview({ compact = false }: { compact?: boolean }) {
  return (
    <div inert={compact} onClick={compact ? undefined : event => event.stopPropagation()}>
      <FrostedFolderLookbook height={compact ? "260px" : "clamp(420px, 72svh, 640px)"} />
    </div>
  )
}
