// Serve the restored player on its own origin so its service worker and CSS stay isolated.
export function LizhiCdTemplate({ src }: { src: string }) {
  return (
    <iframe
      title="李志的 CD 机"
      src={src}
      style={{ display: 'block', width: '100%', height: '100dvh', border: 0 }}
    />
  )
}
