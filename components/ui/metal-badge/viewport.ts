/** Keep the drawing buffer and CSS viewport independent at every device pixel ratio. */
export function resizeMetalBadgeViewport(
  camera: { aspect: number; updateProjectionMatrix(): void },
  renderer: { setSize(width: number, height: number, updateStyle?: boolean): void },
  width: number,
  height: number,
) {
  camera.aspect = width / height
  camera.updateProjectionMatrix()
  renderer.setSize(width, height, false)
}
