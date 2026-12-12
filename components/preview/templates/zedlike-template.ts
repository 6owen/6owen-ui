import { createTemplatePreview } from './frame'

export default createTemplatePreview({
  id: 'zedlike-template',
  title: 'ZedLike Landing Template',
  background: '#f7f7f9',
  height: 'clamp(420px, 82vh, 900px)',
  thumbnail: { width: 1200, height: 1200, crop: 260 },
  clipboard: true,
})
