import { createTemplatePreview } from './frame'

export default createTemplatePreview({
  id: 'template-landing-page',
  title: 'Template Landing Page',
  background: '#fafaf8',
  height: 'clamp(560px, 85vh, 900px)',
  thumbnail: { width: 1440, height: 1050, crop: 280, minScale: 0.1 },
})
