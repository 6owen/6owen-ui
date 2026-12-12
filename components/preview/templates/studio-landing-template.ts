import { createTemplatePreview } from './frame'

export default createTemplatePreview({
  id: 'studio-landing-template',
  title: 'Studio Landing Template',
  background: '#141414',
  height: 'clamp(420px, 80vh, 850px)',
  thumbnail: { width: 1100, height: 1200, crop: 260 },
})
