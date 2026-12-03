import { motion } from 'motion/react'
import type { KeyboardEvent } from 'react'
import type { ModelKind } from '../features/fractions/types'
import styles from './FractionModel.module.css'

type Props = {
  denominator: number
  selected: number[]
  model?: ModelKind
  onToggle?: (index: number) => void
  reducedMotion?: boolean
  label?: string
  compact?: boolean
  tone?: 'purple' | 'chocolate'
}

function polar(cx: number, cy: number, radius: number, angle: number) {
  const radians = ((angle - 90) * Math.PI) / 180
  return { x: cx + radius * Math.cos(radians), y: cy + radius * Math.sin(radians) }
}

function wedgePath(index: number, total: number) {
  const start = polar(100, 100, 84, (index * 360) / total)
  const end = polar(100, 100, 84, ((index + 1) * 360) / total)
  const largeArc = 360 / total > 180 ? 1 : 0
  return `M 100 100 L ${start.x} ${start.y} A 84 84 0 ${largeArc} 1 ${end.x} ${end.y} Z`
}

export function FractionModel({ denominator, selected, model = 'rectangle', onToggle, reducedMotion = false, label, compact = false, tone = 'purple' }: Props) {
  const isInteractive = Boolean(onToggle)
  const handleKey = (event: KeyboardEvent<SVGGElement>, index: number) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onToggle?.(index) }
  }
  const summary = label ?? `Toplam ${denominator} eş parça; seçilen ${selected.length} parça; kesir ${selected.length}/${denominator}.`

  return (
    <figure className={`${styles.figure} ${compact ? styles.compact : ''} ${tone === 'chocolate' ? styles.chocolate : ''}`} aria-label={summary}>
      <svg className={styles.svg} viewBox="0 0 200 200" role="img" aria-label={summary}>
        {model === 'rectangle' ? Array.from({ length: denominator }, (_, index) => {
          const gap = 3
          const width = (176 - gap * (denominator - 1)) / denominator
          const active = selected.includes(index)
          return (
            <g key={index} role={isInteractive ? 'button' : undefined} tabIndex={isInteractive ? 0 : undefined} aria-label={isInteractive ? `${index + 1}. parça, ${active ? 'seçili' : 'seçili değil'}` : undefined} onClick={() => onToggle?.(index)} onKeyDown={(event) => handleKey(event, index)} className={isInteractive ? styles.interactive : ''}>
              <motion.rect x={12 + index * (width + gap)} y={47} width={width} height={106} rx={6} className={active ? styles.selected : styles.empty} animate={{ opacity: active ? 1 : 0.82 }} transition={{ duration: reducedMotion ? 0 : 0.2 }} />
              {active && <path d={`M ${20 + index * (width + gap)} 100 l 8 8 14 -17`} className={styles.check} aria-hidden="true" />}
            </g>
          )
        }) : Array.from({ length: denominator }, (_, index) => {
          const active = selected.includes(index)
          return (
            <g key={index} role={isInteractive ? 'button' : undefined} tabIndex={isInteractive ? 0 : undefined} aria-label={isInteractive ? `${index + 1}. dilim, ${active ? 'seçili' : 'seçili değil'}` : undefined} onClick={() => onToggle?.(index)} onKeyDown={(event) => handleKey(event, index)} className={isInteractive ? styles.interactive : ''}>
              <motion.path d={wedgePath(index, denominator)} className={active ? styles.selected : styles.empty} animate={{ opacity: active ? 1 : 0.82 }} transition={{ duration: reducedMotion ? 0 : 0.2 }} />
            </g>
          )
        })}
      </svg>
      <figcaption className={styles.caption}>{summary}</figcaption>
    </figure>
  )
}
