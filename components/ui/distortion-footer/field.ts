/** Original 15 × 15 displacement grid, with velocity decay after a pointer sample. */
export function updateDistortionField(
  data: Float32Array, size: number,
  mouse: { x: number; y: number; vX: number; vY: number },
  delta = 1 / 60,
) {
  const frames = Math.min(3, Math.max(0, delta * 60))
  const relaxation = Math.pow(0.9, frames)
  const radius = size * 0.25
  let amplitude = 0
  for (let row = 0; row < size; row++) for (let column = 0; column < size; column++) {
    const index = 4 * (column + size * row)
    const distance = (size * mouse.x - column) ** 2 + (size * mouse.y - row) ** 2
    data[index] *= relaxation
    data[index + 1] *= relaxation
    if (distance < radius * radius) {
      const falloff = Math.min(radius / Math.sqrt(distance || 1), 10)
      data[index] += 100 * 0.15 * mouse.vX * falloff * frames
      data[index + 1] -= 100 * 0.15 * mouse.vY * falloff * frames
    }
    amplitude = Math.max(amplitude, Math.abs(data[index]), Math.abs(data[index + 1]))
  }
  mouse.vX *= Math.pow(0.75, frames)
  mouse.vY *= Math.pow(0.75, frames)
  return amplitude
}
