import { selectedPieces } from './math'
import { animate, useMotionValue } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react'
import { useProgress } from '../../app/ProgressContext'
import type { CourseFrame } from '../../content/grade3'
import { CourseVisual } from './CourseVisual'
import styles from './Course.module.css'
import { useMotionPreference } from './useMotionPreference'

export function ScenePlayer({ frames }: { frames: CourseFrame[] }) {
  const { state, updateSettings } = useProgress()
  const systemReduced = useMotionPreference()
  const reduced = state.settings.reducedMotion || Boolean(systemReduced)
  const cursor = useMotionValue(0)
  const [position, setPosition] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [showMotion, setShowMotion] = useState(false)
  const animation = useRef<ReturnType<typeof animate> | null>(null)
  const index = Math.min(frames.length - 1, Math.floor(position))
  const frame = frames[index]
  useEffect(() => cursor.on('change', setPosition), [cursor])
  useEffect(() => {
    if (!playing || reduced) return
    const remaining = frames.length - .001 - cursor.get()
    if (remaining <= 0) return
    const controls = animate(cursor, frames.length - .001, {
      duration: remaining * 3.5 / state.settings.speed, ease: 'linear',
      onComplete: () => setPlaying(false),
    })
    animation.current = controls
    return () => { controls.stop(); animation.current = null }
  }, [playing, reduced, cursor, frames.length, state.settings.speed])
  const stop = () => { animation.current?.stop(); setPlaying(false) }
  const jump = (next: number) => { stop(); setShowMotion(false); cursor.set(next) }
  const play = () => {
    if (playing) { stop(); return }
    if (cursor.get() >= frames.length - .01) cursor.set(0)
    setShowMotion(true)
    setPlaying(true)
  }
  return <section className={styles.player} aria-label="Kontrollü konu anlatımı">
    <div className={styles.sceneTop}><span>Birlikte keşfedelim</span><strong>Sahne {index + 1} / {frames.length}</strong></div>
    <div className={styles.sceneGrid}>
      <div className={styles.sceneCopy}><h2>{frame.title}</h2><p>{frame.text}</p><div className={styles.sceneDots}>{frames.map((item, i) => <button key={i} aria-label={`${i + 1}. sahne: ${item.title}`} aria-current={i === index ? 'step' : undefined} onClick={() => jump(i)}>{i + 1}</button>)}</div></div>
      <CourseVisual {...frame} selected={selectedPieces(frame.numerator)} reveal={reduced || !showMotion ? 1 : Math.min(1, (position % 1) * 3)} />
    </div>
    <div className={styles.playerControls}>
      <button className="button ghost" onClick={() => jump(0)}><RotateCcw size={17} /> Baştan</button>
      {!reduced && <button className="button primary" onClick={play}>{playing ? <Pause size={17} /> : <Play size={17} />}{playing ? 'Duraklat' : position > 0 && position < frames.length - .01 ? 'Devam et' : 'Oynat'}</button>}
      <button className="icon-button" aria-label="Önceki sahne" disabled={index === 0} onClick={() => jump(index - 1)}><SkipBack size={18} /></button>
      <button className="button ghost" disabled={index === frames.length - 1} onClick={() => jump(index + 1)}>Sonraki sahne <SkipForward size={18} /></button>
      <label className={styles.speed}>Hız <select value={state.settings.speed} onChange={(e) => updateSettings({ ...state.settings, speed: Number(e.target.value) as .5 | 1 | 1.5 })}><option value="0.5">0,5×</option><option value="1">1×</option><option value="1.5">1,5×</option></select></label>
    </div>
    {reduced && <p className={styles.small}>Azaltılmış hareket açık. Aynı anlatımı sahne düğmeleriyle adım adım inceleyebilirsin.</p>}
  </section>
}
