import { createTemplatePreview } from './frame'

export default createTemplatePreview({
  id: 'lizhi-cd-template',
  title: '李志的 CD 机',
  background: '#c49b75',
  height: 'clamp(400px, 100dvh - 290px, 900px)',
  thumbnail: { width: 888, crop: 260 },
})
