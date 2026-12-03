import { Beaker, Layers, Percent, RotateCcw, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useProgress } from '../app/ProgressContext'
import { DragFractionActivity } from '../components/DragFractionActivity'
import { FoodFractionModel, FoodPieceIcon, type FoodKind } from '../components/FoodFractionModel'
import { FractionLabel } from '../components/FractionLabel'
import { toMixedNumber } from '../features/course/math'
import { DecimalPercentLab, EquivalenceWallLab } from '../features/lab/LabModes'
import labStyles from '../features/lab/LabModes.module.css'
import styles from './Pages.module.css'

type LabMode = 'kitchen' | 'wall' | 'percent'

const foodOptions: Array<{ value: FoodKind; label: string; description: string }> = [
  { value: 'pizza', label: 'Pizza', description: 'Dilimleri tabağa taşı' },
  { value: 'cake', label: 'Pasta', description: 'Eş parçaları paylaş' },
  { value: 'orange', label: 'Portakal', description: 'Dilimleri say' },
  { value: 'chocolate', label: 'Çikolata', description: 'Kareleri ayır' },
]

export function LabPage() {
  const { state } = useProgress()
  const [mode, setMode] = useState<LabMode>('kitchen')
  const [food, setFood] = useState<FoodKind>('pizza')
  const [denominator, setDenominator] = useState(4)
  const [targetNumerator, setTargetNumerator] = useState(3)
  const [selected, setSelected] = useState<number[]>([0, 1, 2])
  const [secondTrayOpen, setSecondTrayOpen] = useState(false)
  const [secondSelected, setSecondSelected] = useState<number[]>([])
  const [message, setMessage] = useState('Parçaları sürükle veya dokun; kesrin nasıl değiştiğini izle.')
  const [labProof, setLabProof] = useState(
    '1 bütün 4 eş parçaya bölündü (payda = 4), 3 parça seçildi (pay = 3). Birim kesir 1/4’ten 3 tane birleşerek 3/4’ü oluşturdu.',
  )

  const changeDenominator = (value: number) => {
    setDenominator(value)
    setTargetNumerator(Math.ceil(value / 2))
    setSelected([])
    setSecondSelected([])
    setMessage('Paydayı değiştirdin. Yeni bütün için seçimleri temizledik.')
  }

  const changeFood = (value: FoodKind) => {
    setFood(value)
    setSelected([])
    setSecondSelected([])
    setMessage('Yeni bir nesne seçtin. Parçaları yeniden tabağa taşıyabilirsin.')
  }

  const totalNumerator = selected.length + (secondTrayOpen ? secondSelected.length : 0)
  const mixed = toMixedNumber(totalNumerator, denominator)
  const edgeText =
    totalNumerator === 0
      ? 'Hiç parça seçilmedi.'
      : totalNumerator === denominator
        ? 'Tüm parçalar seçildi: bir bütün.'
        : totalNumerator > denominator
          ? `Bileşik kesir: ${mixed.wholes} tam${mixed.remainder ? ` ${mixed.remainder}/${denominator}` : ''}.`
          : `${denominator} eş parçanın ${totalNumerator} tanesi seçili.`

  const toggleSecondPiece = (index: number) => {
    setSecondSelected((prev) => (prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]))
  }

  const kitchenProof = secondTrayOpen
    ? `Her tepsi ${denominator} eş parçalı (payda = ${denominator}). İlk tepside ${selected.length}, ikinci tepside ${secondSelected.length} parça var: toplam ${totalNumerator}/${denominator}${totalNumerator > denominator ? ` (= ${mixed.wholes} tam${mixed.remainder ? ` ${mixed.remainder}/${denominator}` : ''})` : ''}.`
    : `1 bütün ${denominator} eş parçaya bölündü (payda = ${denominator}), ${selected.length} parça seçildi (pay = ${selected.length}). Birim kesir 1/${denominator}’ten ${selected.length} tane var.`

  return (
    <div className={styles.page}>
      <p className={styles.eyebrow}>Serbest keşif alanı • Kesir atölyesi</p>
      <h1 className={styles.pageTitle}>Kesir laboratuvarı</h1>
      <p className={styles.lead}>
        Bir yiyecek ve parça sayısı seç. Parçaları tabağa taşı; denk kesir duvarında ve yüzlük kartta deneyler yap.
      </p>

      <div className={labStyles.tabs} role="tablist" aria-label="Laboratuvar deney modu">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'kitchen'}
          className={labStyles.tab}
          onClick={() => setMode('kitchen')}
        >
          <Beaker size={18} /> Kesir mutfağı
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'wall'}
          className={labStyles.tab}
          onClick={() => {
            setMode('wall')
            setLabProof('1/2 kesrini 2 ile genişlettiğimizde pay ve payda aynı oranda büyür (2/4), fakat boyalı alan hiç değişmez.')
          }}
        >
          <Layers size={18} /> Denk kesir &amp; duvar
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'percent'}
          className={labStyles.tab}
          onClick={() => {
            setMode('percent')
            setLabProof('100 eş karenin 25 tanesi seçildi: Kesir 25/100 (en sade 1/4), Ondalık 0,25, Yüzde %25.')
          }}
        >
          <Percent size={18} /> Yüzlük, ondalık &amp; yüzde
        </button>
      </div>

      {mode === 'kitchen' && (
        <>
          <div className={styles.workspace}>
            <aside className={styles.controlPanel}>
              <h2>Deney ayarları</h2>
              <div className={styles.field}>
                <span className={styles.fieldLabel}>Gerçek yaşam nesnesi</span>
                <div className={styles.foodPicker}>
                  {foodOptions.map((option) => (
                    <button
                      className={styles.foodOption}
                      aria-pressed={food === option.value}
                      onClick={() => changeFood(option.value)}
                      key={option.value}
                    >
                      <FoodPieceIcon food={option.value} />
                      <span>
                        <strong>{option.label}</strong>
                        <small>{option.description}</small>
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.field}>
                <span className={styles.fieldLabel}>Toplam eş parça (payda)</span>
                <div className={`${styles.segmented} ${styles.denominators}`}>
                  {[2, 3, 4, 6, 8].map((value) => (
                    <button
                      className={styles.segment}
                      aria-pressed={denominator === value}
                      onClick={() => changeDenominator(value)}
                      key={value}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>

              {!secondTrayOpen && (
                <div className={styles.field}>
                  <span className={styles.fieldLabel}>Tabağa taşınacak parça (pay)</span>
                  <div className={`${styles.segmented} ${styles.denominators}`}>
                    {Array.from({ length: denominator }, (_, index) => index + 1).map((value) => (
                      <button
                        className={styles.segment}
                        aria-pressed={targetNumerator === value}
                        onClick={() => {
                          setTargetNumerator(value)
                          setSelected([])
                          setMessage(`Yeni hedefin ${value}/${denominator}.`)
                        }}
                        key={value}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className={labStyles.doubleTrayToggle}>
                <span>2. Tepsiyi Aç (Bileşik kesir)</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={secondTrayOpen}
                  aria-label="İkinci tepsiyi aç"
                  className={styles.switch}
                  onClick={() => {
                    setSecondTrayOpen((prev) => !prev)
                    setSecondSelected([])
                  }}
                >
                  <span />
                </button>
              </div>

              <div className={styles.readout}>
                <div>
                  <strong>Oluşan kesir</strong>
                  <div>{edgeText}</div>
                </div>
                <FractionLabel value={{ numerator: totalNumerator, denominator }} size="large" />
              </div>

              <p className="live-region" aria-live="polite">
                {message}
              </p>

              <button
                className="button secondary full"
                onClick={() => {
                  setSelected([])
                  setSecondSelected([])
                  setMessage('Tüm seçimler temizlendi.')
                }}
              >
                <RotateCcw size={18} /> Tümünü temizle
              </button>
            </aside>

            <section className={`${styles.canvas} ${styles.kitchenCanvas}`} aria-label="Sürükle bırak kesir çalışma alanı">
              <div className={styles.kitchenWorkspace}>
                <div className={styles.kitchenHeader}>
                  <span>
                    <Sparkles size={18} /> {secondTrayOpen ? 'İki tepsili bileşik kesir mutfağı' : 'Etkileşimli mutfak'}
                  </span>
                  <strong>{secondTrayOpen ? 'Bütünleri geçerek 7/4, 5/4 dene' : 'Hedefini kendin belirle'}</strong>
                </div>

                {!secondTrayOpen ? (
                  <DragFractionActivity
                    food={food}
                    denominator={denominator}
                    targetNumerator={targetNumerator}
                    selected={selected}
                    onChange={(next) => {
                      setSelected(next)
                      setMessage(`${denominator} eş parçanın ${next.length} tanesi tabakta.`)
                    }}
                    reducedMotion={state.settings.reducedMotion}
                  />
                ) : (
                  <div className={labStyles.doubleTrayGrid}>
                    <div className={labStyles.trayBox}>
                      <strong>1. Bütün ({selected.length}/{denominator})</strong>
                      <FoodFractionModel
                        food={food}
                        denominator={denominator}
                        selected={selected}
                        onToggle={(i) => setSelected((prev) => (prev.includes(i) ? prev.filter((v) => v !== i) : [...prev, i]))}
                        reducedMotion={state.settings.reducedMotion}
                        compact
                      />
                      <div className={labStyles.trayControls}>
                        {Array.from({ length: denominator }, (_, i) => (
                          <button
                            key={i}
                            type="button"
                            aria-pressed={selected.includes(i)}
                            onClick={() => setSelected((prev) => (prev.includes(i) ? prev.filter((v) => v !== i) : [...prev, i]))}
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className={labStyles.trayBox}>
                      <strong>2. Bütün ({secondSelected.length}/{denominator})</strong>
                      <FoodFractionModel
                        food={food}
                        denominator={denominator}
                        selected={secondSelected}
                        onToggle={toggleSecondPiece}
                        reducedMotion={state.settings.reducedMotion}
                        compact
                      />
                      <div className={labStyles.trayControls}>
                        {Array.from({ length: denominator }, (_, i) => (
                          <button
                            key={i}
                            type="button"
                            aria-pressed={secondSelected.includes(i)}
                            onClick={() => toggleSecondPiece(i)}
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>
          </div>

          <aside className={labStyles.proofCard} aria-label="Matematiksel kanıt özeti">
            <span className={labStyles.proofIcon}>
              <Sparkles size={19} />
            </span>
            <div>
              <strong>Neden böyle? Matematiksel kanıt özeti</strong>
              <p>{kitchenProof}</p>
            </div>
          </aside>
        </>
      )}

      {mode === 'wall' && (
        <>
          <EquivalenceWallLab reducedMotion={state.settings.reducedMotion} onProofChange={setLabProof} />
          <aside className={labStyles.proofCard} aria-label="Matematiksel kanıt özeti">
            <span className={labStyles.proofIcon}>
              <Sparkles size={19} />
            </span>
            <div>
              <strong>Neden böyle? Matematiksel kanıt özeti</strong>
              <p>{labProof}</p>
            </div>
          </aside>
        </>
      )}

      {mode === 'percent' && (
        <>
          <DecimalPercentLab onProofChange={setLabProof} />
          <aside className={labStyles.proofCard} aria-label="Matematiksel kanıt özeti">
            <span className={labStyles.proofIcon}>
              <Sparkles size={19} />
            </span>
            <div>
              <strong>Neden böyle? Matematiksel kanıt özeti</strong>
              <p>{labProof}</p>
            </div>
          </aside>
        </>
      )}
    </div>
  )
}
