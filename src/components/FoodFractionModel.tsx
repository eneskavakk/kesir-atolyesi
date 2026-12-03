import { motion } from 'motion/react'
import type { KeyboardEvent } from 'react'
import styles from './FoodFraction.module.css'

export type FoodKind = 'pizza' | 'cake' | 'orange' | 'chocolate'

type Props = {
  food: FoodKind
  denominator: number
  selected: number[]
  onToggle?: (index: number) => void
  reducedMotion?: boolean
  compact?: boolean
  label?: string
}

const foodNames: Record<FoodKind, string> = {
  pizza: 'pizza',
  cake: 'pasta',
  orange: 'portakal',
  chocolate: 'çikolata',
}

function polar(cx: number, cy: number, radius: number, angle: number) {
  const radians = ((angle - 90) * Math.PI) / 180
  return { x: cx + radius * Math.cos(radians), y: cy + radius * Math.sin(radians) }
}

function wedgePath(index: number, total: number, radius = 78) {
  const start = polar(100, 100, radius, (index * 360) / total)
  const end = polar(100, 100, radius, ((index + 1) * 360) / total)
  const largeArc = 360 / total > 180 ? 1 : 0
  return `M 100 100 L ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y} Z`
}

function CircleFoodPiece({ food, index, denominator, active }: { food: 'pizza' | 'orange'; index: number; denominator: number; active: boolean }) {
  const centerAngle = ((index + 0.5) * 360) / denominator
  const topping = polar(100, 100, 43, centerAngle)
  const highlight = polar(100, 100, 55, centerAngle - 8)
  if (food === 'pizza') {
    if (denominator === 1) return <>
      <circle cx="100" cy="100" r="82" className={active ? styles.pizzaCrust : styles.foodEmpty} />
      <circle cx="100" cy="100" r="72" className={active ? styles.pizzaCheese : styles.foodEmptyInner} />
      {active && <><circle cx="78" cy="78" r="7" className={styles.pepperoni} /><circle cx="125" cy="70" r="7" className={styles.pepperoni} /><circle cx="118" cy="125" r="7" className={styles.pepperoni} /><circle cx="72" cy="125" r="3.2" className={styles.herb} /></>}
    </>
    return <>
      <path d={wedgePath(index, denominator, 82)} className={active ? styles.pizzaCrust : styles.foodEmpty} />
      <path d={wedgePath(index, denominator, 72)} className={active ? styles.pizzaCheese : styles.foodEmptyInner} />
      {active && <>
        <circle cx={topping.x} cy={topping.y} r="7" className={styles.pepperoni} />
        <circle cx={highlight.x} cy={highlight.y} r="3.2" className={styles.herb} />
      </>}
    </>
  }
  if (denominator === 1) return <>
    <circle cx="100" cy="100" r="82" className={active ? styles.orangeRind : styles.foodEmpty} />
    <circle cx="100" cy="100" r="72" className={active ? styles.orangeFlesh : styles.foodEmptyInner} />
    {active && <><path d="M 100 30 V 170 M 30 100 H 170 M 50 50 L 150 150 M 150 50 L 50 150" className={styles.orangeVein} /><circle cx="100" cy="100" r="8" className={styles.orangeCore} /></>}
  </>
  return <>
    <path d={wedgePath(index, denominator, 82)} className={active ? styles.orangeRind : styles.foodEmpty} />
    <path d={wedgePath(index, denominator, 72)} className={active ? styles.orangeFlesh : styles.foodEmptyInner} />
    {active && <path d={`M 100 100 L ${highlight.x} ${highlight.y}`} className={styles.orangeVein} />}
  </>
}

function BarFoodPiece({ food, index, denominator, active }: { food: 'cake' | 'chocolate'; index: number; denominator: number; active: boolean }) {
  const gap = 3
  const width = (170 - gap * (denominator - 1)) / denominator
  const x = 15 + index * (width + gap)
  if (food === 'chocolate') {
    return <>
      <rect x={x} y="49" width={width} height="102" rx="7" className={active ? styles.chocolatePiece : styles.foodEmpty} />
      {active && <rect x={x + 5} y="55" width={Math.max(4, width - 10)} height="90" rx="5" className={styles.chocolateInset} />}
      {active && width > 26 && <path d={`M ${x + width / 2} 58 V 142`} className={styles.chocolateShine} />}
    </>
  }
  return <>
    <path d={`M ${x} 68 Q ${x + width / 2} 57 ${x + width} 68 V 147 H ${x} Z`} className={active ? styles.cakeLayer : styles.foodEmpty} />
    {active && <>
      <path d={`M ${x} 70 Q ${x + width / 2} 57 ${x + width} 70 V 87 Q ${x + width * .75} 94 ${x + width * .55} 84 Q ${x + width * .25} 96 ${x} 86 Z`} className={styles.frosting} />
      <path d={`M ${x + 3} 112 H ${x + width - 3}`} className={styles.cakeCream} />
      {width > 28 && <circle cx={x + width / 2} cy="58" r="5" className={styles.berry} />}
    </>}
  </>
}

export function FoodFractionModel({ food, denominator, selected, onToggle, reducedMotion = false, compact = false, label }: Props) {
  const isCircle = food === 'pizza' || food === 'orange'
  const interactive = Boolean(onToggle)
  const summary = label ?? `${foodNames[food]}: toplam ${denominator} eş parça; tabakta ${selected.length} parça; kesir ${selected.length}/${denominator}.`
  const handleKey = (event: KeyboardEvent<SVGGElement>, index: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onToggle?.(index)
    }
  }

  return <figure className={`${styles.foodFigure} ${compact ? styles.compact : ''}`} aria-label={summary}>
    <svg className={styles.foodSvg} viewBox="0 0 200 200" role="img" aria-label={summary}>
      <ellipse cx="100" cy="169" rx="77" ry="12" className={styles.shadow} aria-hidden="true" />
      {Array.from({ length: denominator }, (_, index) => {
        const active = selected.includes(index)
        return <motion.g
          key={index}
          role={interactive ? 'button' : undefined}
          tabIndex={interactive ? 0 : undefined}
          aria-label={interactive ? `${index + 1}. ${foodNames[food]} parçası, ${active ? 'seçili' : 'seçili değil'}` : undefined}
          className={interactive ? styles.foodInteractive : undefined}
          onClick={() => onToggle?.(index)}
          onKeyDown={(event) => handleKey(event, index)}
          animate={{ y: active && interactive ? -5 : 0, scale: active ? 1 : 0.985 }}
          transition={{ duration: reducedMotion ? 0 : 0.2, type: reducedMotion ? 'tween' : 'spring', bounce: 0.28 }}
        >
          {isCircle
            ? <CircleFoodPiece food={food as 'pizza' | 'orange'} index={index} denominator={denominator} active={active} />
            : <BarFoodPiece food={food as 'cake' | 'chocolate'} index={index} denominator={denominator} active={active} />}
        </motion.g>
      })}
      {food === 'orange' && <circle cx="100" cy="100" r="8" className={selected.length ? styles.orangeCore : styles.foodEmptyInner} aria-hidden="true" />}
    </svg>
    <figcaption className={styles.foodCaption}>{summary}</figcaption>
  </figure>
}

export function FoodPieceIcon({ food }: { food: FoodKind }) {
  return <svg viewBox="0 0 64 64" className={styles.pieceIcon} aria-hidden="true">
    {food === 'pizza' && <><path d="M9 49 30 8l25 41Z" fill="#f4b63f" stroke="#8f4a28" strokeWidth="4" strokeLinejoin="round" /><path d="M8 49h48" stroke="#bd6e35" strokeWidth="8" strokeLinecap="round" /><circle cx="30" cy="29" r="6" fill="#d9504f" /><circle cx="42" cy="40" r="5" fill="#d9504f" /></>}
    {food === 'cake' && <><path d="M10 20q22-12 44 0v32H10Z" fill="#ef9d9c" stroke="#743b54" strokeWidth="4" /><path d="M10 22q22-13 44 0v9q-8 8-15 0-8 9-15 0-8 8-14 1Z" fill="#fff1df" /><path d="M13 40h38" stroke="#fff1df" strokeWidth="5" /><circle cx="32" cy="13" r="6" fill="#d54862" /></>}
    {food === 'orange' && <><path d="M32 6A26 26 0 1 1 6 32 26 26 0 0 1 32 6Z" fill="#f6a623" stroke="#d66a19" strokeWidth="5" /><path d="M32 8v48M8 32h48M14 14l36 36M50 14 14 50" stroke="#fff3c8" strokeWidth="2.5" /><circle cx="32" cy="32" r="4" fill="#fff3c8" /></>}
    {food === 'chocolate' && <><rect x="8" y="11" width="48" height="42" rx="7" fill="#7d452d" stroke="#4d2c24" strokeWidth="4" /><path d="M24 14v36M40 14v36M11 32h42" stroke="#ad7457" strokeWidth="3" /></>}
  </svg>
}
