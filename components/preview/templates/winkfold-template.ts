import { createTemplatePreview } from './frame'

export default createTemplatePreview({
  id: 'winkfold-template',
  title: 'Winkfold Landing Template',
  background: '#fff',
  height: 'clamp(560px, 85vh, 900px)',
  thumbnail: { width: 1440, height: 1000, crop: 280, minScale: 0.1 },
  clipboard: true,
})
