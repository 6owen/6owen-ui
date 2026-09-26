import { useEffect, useRef, useState } from 'react'
import Silk from '../ui/silk'
import { SilkControls, workAgent, type Settings } from './silk-controls'
import previewStyles from './silk-preview.css'

export default function SilkPreview({ compact = false }: { compact?: boolean }) {
  const [settings, setSettings] = useState<Settings>(workAgent)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(!document.hidden)
  const stageRef = useRef<HTMLDivElement>(null)

  // The detail page stores inactive previews in a hidden section. Only create
  // the WebGL canvas while this preview is visible; dispose it when hidden.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    if (stageRef.current) observer.observe(stageRef.current)
    const onVisibility = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <div className={compact ? 'demo compact silk-demo' : 'demo silk-demo'}>
    <style>{previewStyles}</style>
    <div ref={stageRef} className="silk-preview-stage" aria-label="Silk background preview">
      {visible && pageVisible && <Silk {...settings} paused={paused} />}
    </div>
    {!compact && <>
      <SilkControls className="silk-customize" settings={settings} onSettingsChange={setSettings} paused={paused} onPausedChange={setPaused} />
      <pre className="silk-usage"><code>{`<Silk color="${settings.color}" highlightColor="${settings.highlightColor}"\n  speed={${settings.speed}} scale={${settings.scale}}\n  noiseIntensity={${settings.noiseIntensity}} rotation={${settings.rotation}}${paused ? ' paused' : ''} />`}</code></pre>
    </>}
  </div>
}
