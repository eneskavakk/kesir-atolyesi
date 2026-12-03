import { useState, type DragEvent } from 'react'
import { CheckCircle2, Hand } from 'lucide-react'
import { FoodFractionModel, FoodPieceIcon, type FoodKind } from './FoodFractionModel'
import styles from './FoodFraction.module.css'

type Props = {
  food: FoodKind
  denominator: number
  targetNumerator: number
  selected: number[]
  onChange: (selected: number[]) => void
  reducedMotion?: boolean
}

const foodLabels: Record<FoodKind, string> = { pizza: 'pizza dilimi', cake: 'pasta parçası', orange: 'portakal dilimi', chocolate: 'çikolata parçası' }

export function DragFractionActivity({ food, denominator, targetNumerator, selected, onChange, reducedMotion = false }: Props) {
  const [over, setOver] = useState(false)
  const complete = selected.length === targetNumerator
  const movePiece = (index: number) => {
    if (!selected.includes(index)) onChange([...selected, index])
  }
  const removePiece = (index: number) => onChange(selected.filter((item) => item !== index))
  const drop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setOver(false)
    const index = Number(event.dataTransfer.getData('text/plain'))
    if (Number.isInteger(index) && index >= 0 && index < denominator) movePiece(index)
  }

  return <div className={styles.dragActivity}>
    <div className={styles.dragInstructions}><Hand size={20} aria-hidden="true" /><span>Parçaları tabağa sürükle. Dokunarak da taşıyabilirsin.</span></div>
    <div className={styles.dragLayout}>
      <div className={styles.pantry} aria-label="Hazır parçalar">
        <span className={styles.miniLabel}>Hazır parçalar</span>
        <div className={styles.pieceGrid}>
          {Array.from({ length: denominator }, (_, index) => {
            const used = selected.includes(index)
            return <button
              key={index}
              type="button"
              className={styles.dragPiece}
              draggable={!used}
              disabled={used}
              aria-label={`${index + 1}. ${foodLabels[food]}${used ? ', tabağa kondu' : ', tabağa taşı'}`}
              onDragStart={(event) => event.dataTransfer.setData('text/plain', String(index))}
              onClick={() => movePiece(index)}
            >
              <FoodPieceIcon food={food} />
              <span>{used ? 'Tabakta' : 'Taşı'}</span>
            </button>
          })}
        </div>
      </div>
      <div
        className={`${styles.dropZone} ${over ? styles.dropZoneOver : ''}`}
        onDragEnter={() => setOver(true)}
        onDragLeave={() => setOver(false)}
        onDragOver={(event) => event.preventDefault()}
        onDrop={drop}
        aria-label={`Hedef tabak. ${selected.length}/${denominator} tamamlandı.`}
      >
        <span className={styles.miniLabel}>Hedef: {targetNumerator}/{denominator}</span>
        <FoodFractionModel food={food} denominator={denominator} selected={selected} onToggle={removePiece} reducedMotion={reducedMotion} compact />
        <div className={`${styles.targetStatus} ${complete ? styles.targetComplete : ''}`} aria-live="polite">
          {complete ? <><CheckCircle2 size={19} /> Hedef tamam: {targetNumerator}/{denominator}</> : `${targetNumerator - selected.length > 0 ? targetNumerator - selected.length : 0} parça daha taşı`}
        </div>
      </div>
    </div>
  </div>
}
