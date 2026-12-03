import { motion } from 'motion/react'
import { useState } from 'react'
import { FractionLabel } from '../../components/FractionLabel'
import { formatDecimalTr, formatPercentTr, simplifyFraction } from '../course/math'
import styles from './LabModes.module.css'

const baseOptions = [
  { n: 1, d: 2 },
  { n: 1, d: 3 },
  { n: 2, d: 3 },
  { n: 1, d: 4 },
  { n: 3, d: 4 },
  { n: 2, d: 5 },
]

const wallDenominators = [1, 2, 3, 4, 6, 8, 10, 12]
const guideMarks = [
  { label: 'Kapalı', value: 0 },
  { label: '1/4', value: 0.25 },
  { label: '1/3', value: 1 / 3 },
  { label: '1/2', value: 0.5 },
  { label: '2/3', value: 2 / 3 },
  { label: '3/4', value: 0.75 },
  { label: '1 Tam', value: 1 },
]

export function EquivalenceWallLab({
  reducedMotion,
  onProofChange,
}: {
  reducedMotion: boolean
  onProofChange: (text: string) => void
}) {
  const [baseIndex, setBaseIndex] = useState(0)
  const [factor, setFactor] = useState(2)
  const [wallCounts, setWallCounts] = useState<Record<number, number>>({ 2: 1, 4: 2, 8: 4 })
  const [guideValue, setGuideValue] = useState<number>(0.5)

  const base = baseOptions[baseIndex]
  const expandedN = base.n * factor
  const expandedD = base.d * factor

  const selectBase = (idx: number) => {
    setBaseIndex(idx)
    const next = baseOptions[idx]
    onProofChange(
      `${next.n}/${next.d} kesrini ${factor} ile genişlettiğimizde pay ve payda aynı oranda büyür (${next.n * factor}/${next.d * factor}), fakat bütün içindeki boyalı alan hiç değişmez.`,
    )
  }

  const selectFactor = (k: number) => {
    setFactor(k)
    onProofChange(
      `Genişletme çarpanı ×${k}: Her parça ${k} eş alt parçaya bölündü. ${base.n}/${base.d} = ${base.n * k}/${base.d * k}.`,
    )
  }

  const toggleWallCell = (d: number, colIdx: number) => {
    const current = wallCounts[d] ?? 0
    const nextCount = current === colIdx + 1 ? colIdx : colIdx + 1
    setWallCounts((prev) => ({ ...prev, [d]: nextCount }))
    if (nextCount > 0) {
      setGuideValue(nextCount / d)
      const simp = simplifyFraction(nextCount, d)
      onProofChange(
        `Kesir duvarında ${nextCount}/${d} seçildi. En sade biçimi ${simp.numerator}/${simp.denominator} olan tüm hizalı şeritler aynı uzunluktadır.`,
      )
    }
  }

  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      <section className={styles.labSection} aria-labelledby="slicer-title">
        <div className={styles.labHeader}>
          <div>
            <h2 id="slicer-title">Canlı denk kesir kesici</h2>
            <p>Temel kesri ve genişletme çarpanını seç; boyalı miktarın değişmeden bölündüğünü gözle.</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.65rem' }}>
            <FractionLabel value={{ numerator: base.n, denominator: base.d }} />
            <strong>=</strong>
            <FractionLabel value={{ numerator: expandedN, denominator: expandedD }} size="large" />
          </div>
        </div>

        <div className={styles.pillRow} role="group" aria-label="Temel kesir seçimi">
          {baseOptions.map((opt, idx) => (
            <button
              key={`${opt.n}/${opt.d}`}
              type="button"
              className={styles.pillBtn}
              aria-pressed={baseIndex === idx}
              onClick={() => selectBase(idx)}
            >
              {opt.n}/{opt.d}
            </button>
          ))}
        </div>

        <div className={styles.pillRow} role="group" aria-label="Genişletme çarpanı">
          {[1, 2, 3, 4].map((k) => (
            <button
              key={k}
              type="button"
              className={styles.pillBtn}
              aria-pressed={factor === k}
              onClick={() => selectFactor(k)}
            >
              ×{k} genişlet
            </button>
          ))}
        </div>

        <div className={styles.slicerVisual}>
          <svg viewBox="0 0 600 170" role="img" aria-label={`${base.n}/${base.d} kesri ${factor} ile genişletilerek ${expandedN}/${expandedD} elde edildi.`}>
            <text x="10" y="22" fontSize="14" fontWeight="800" fill="#54406e">
              Başlangıç: {base.n}/{base.d}
            </text>
            {Array.from({ length: base.d }, (_, i) => (
              <rect
                key={`top-${i}`}
                x={10 + (i * 580) / base.d}
                y="30"
                width={580 / base.d}
                height="46"
                fill={i < base.n ? '#20b985' : '#e8f7f2'}
                stroke="#144b3c"
                strokeWidth="2"
              />
            ))}

            <text x="10" y="102" fontSize="14" fontWeight="800" fill="#0d2a5e">
              Genişletilmiş (×{factor}): {expandedN}/{expandedD}
            </text>
            {Array.from({ length: expandedD }, (_, i) => {
              const x = 10 + (i * 580) / expandedD
              const w = 580 / expandedD
              const active = i < expandedN
              return (
                <motion.rect
                  key={`bot-${expandedD}-${i}`}
                  x={x}
                  y="110"
                  width={w}
                  height="48"
                  fill={active ? '#7138ef' : '#efeafd'}
                  stroke="#352554"
                  strokeWidth="1.5"
                  initial={reducedMotion ? false : { opacity: 0.4, scaleY: 0.88 }}
                  animate={{ opacity: 1, scaleY: 1 }}
                  transition={{ duration: reducedMotion ? 0 : 0.22 }}
                />
              )
            })}
            <line
              x1={10 + (580 * base.n) / base.d}
              y1="28"
              x2={10 + (580 * base.n) / base.d}
              y2="162"
              stroke="#0d2a5e"
              strokeWidth="3"
              strokeDasharray="5 4"
            />
          </svg>
        </div>
      </section>

      <section className={styles.labSection} aria-labelledby="wall-title">
        <div className={styles.labHeader}>
          <div>
            <h2 id="wall-title">İnteraktif kesir duvarı</h2>
            <p>Şeritlerdeki parçalara dokun ve hizalama çizgisiyle denk kesirleri aynı dikey çizgide yakala.</p>
          </div>
          <div className={styles.pillRow} role="group" aria-label="Hizalama çizgisi">
            {guideMarks.map((mark) => (
              <button
                key={mark.label}
                type="button"
                className={styles.pillBtn}
                aria-pressed={Math.abs(guideValue - mark.value) < 0.001}
                onClick={() => {
                  setGuideValue(mark.value)
                  if (mark.value > 0) {
                    const matches = wallDenominators
                      .filter((d) => Math.abs((Math.round(mark.value * d) / d) - mark.value) < 1e-6)
                      .map((d) => `${Math.round(mark.value * d)}/${d}`)
                    onProofChange(`Hizalama çizgisi ${mark.label} konumunda denk kesirleri yakaladı: ${matches.join(' = ')}.`)
                  }
                }}
              >
                {mark.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.wallWrap}>
          {wallDenominators.map((d) => {
            const count = wallCounts[d] ?? 0
            const exactMatch = guideValue > 0 && Math.abs((count / d) - guideValue) < 1e-6
            return (
              <div className={styles.wallRow} key={d}>
                <span className={styles.wallLabel}>
                  {count}/{d}
                </span>
                <div className={styles.wallTrack} style={{ gridTemplateColumns: `repeat(${d}, minmax(0, 1fr))` }}>
                  {Array.from({ length: d }, (_, idx) => {
                    const active = idx < count
                    const cls = active
                      ? exactMatch
                        ? `${styles.wallCell} ${styles.wallCellMatch}`
                        : `${styles.wallCell} ${styles.wallCellActive}`
                      : styles.wallCell
                    return (
                      <button
                        key={idx}
                        type="button"
                        className={cls}
                        aria-label={`${d} parçalık şeritte ${idx + 1}. parça`}
                        aria-pressed={active}
                        onClick={() => toggleWallCell(d, idx)}
                      >
                        {d <= 8 ? `1/${d}` : ''}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

const presets = [
  { label: '1/4', count: 25 },
  { label: '1/2', count: 50 },
  { label: '3/4', count: 75 },
  { label: '1/5', count: 20 },
  { label: '2/5', count: 40 },
  { label: '3/10', count: 30 },
  { label: '1/10', count: 10 },
]

export function DecimalPercentLab({
  onProofChange,
}: {
  onProofChange: (text: string) => void
}) {
  const [count, setCount] = useState(25)

  const updateCount = (next: number) => {
    const clamped = Math.max(0, Math.min(100, next))
    setCount(clamped)
    const simp = simplifyFraction(clamped, 100)
    onProofChange(
      `100 eş karenin ${clamped} tanesi seçildi: Kesir ${clamped}/100 (en sade ${simp.numerator}/${simp.denominator}), Ondalık ${formatDecimalTr(clamped, 100)}, Yüzde ${formatPercentTr(clamped, 100)}.`,
    )
  }

  const simp = simplifyFraction(count, 100)

  return (
    <section className={styles.labSection} aria-labelledby="percent-lab-title">
      <div className={styles.labHeader}>
        <div>
          <h2 id="percent-lab-title">Yüzlük, ondalık ve yüzde atölyesi</h2>
          <p>100 karelik kartta seçimi değiştir; kesir, ondalık ve % gösterimlerinin birlikte nasıl güncellendiğini izle.</p>
        </div>
        <div className={styles.pillRow} role="group" aria-label="Hazır kesir şablonları">
          {presets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className={styles.pillBtn}
              aria-pressed={count === preset.count}
              onClick={() => updateCount(preset.count)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.percentGridLayout}>
        <div>
          <svg
            viewBox="0 0 310 310"
            className={styles.hundredSvg}
            role="img"
            aria-label={`100 eş karelik yüzlük kartta ${count} kare seçili; ${formatDecimalTr(count, 100)} ve ${formatPercentTr(count, 100)}.`}
          >
            {Array.from({ length: 100 }, (_, i) => {
              const col = i % 10
              const row = Math.floor(i / 10)
              const active = i < count
              return (
                <rect
                  key={i}
                  x={10 + col * 29}
                  y={10 + row * 29}
                  width="29"
                  height="29"
                  fill={active ? '#7138ef' : '#f1ecfa'}
                  stroke="#352554"
                  strokeWidth="1"
                  style={{ cursor: 'pointer' }}
                  onClick={() => updateCount(i + 1 === count ? i : i + 1)}
                />
              )
            })}
          </svg>
          <div className={styles.pillRow} style={{ justifyContent: 'center', marginTop: '.75rem' }}>
            <button type="button" className="button secondary" onClick={() => updateCount(count + 10)} disabled={count === 100}>
              +10 kare (1 satır)
            </button>
            <button type="button" className="button secondary" onClick={() => updateCount(count + 1)} disabled={count === 100}>
              +1 kare
            </button>
            <button type="button" className="button ghost" onClick={() => updateCount(count - 1)} disabled={count === 0}>
              −1 kare
            </button>
            <button type="button" className="button ghost" onClick={() => updateCount(0)} disabled={count === 0}>
              Temizle
            </button>
          </div>
        </div>

        <div className={styles.metricStack}>
          <div className={styles.metricBox}>
            <span>Yüzlük kesir</span>
            <strong>{count}/100</strong>
          </div>
          <div className={styles.metricBox}>
            <span>En sade kesir</span>
            <strong>
              {simp.numerator}/{simp.denominator}
            </strong>
          </div>
          <div className={styles.metricBox}>
            <span>Ondalık gösterim</span>
            <strong>{formatDecimalTr(count, 100)}</strong>
          </div>
          <div className={styles.metricBox}>
            <span>Yüzde (%)</span>
            <strong>{formatPercentTr(count, 100)}</strong>
          </div>
          <svg viewBox="0 0 320 68" role="img" aria-label={`0 ile 1 arasında ${formatDecimalTr(count, 100)} noktası`}>
            <line x1="20" y1="28" x2="300" y2="28" stroke="#352554" strokeWidth="3" />
            <line x1="20" y1="28" x2={20 + (280 * count) / 100} y2="28" stroke="#20b985" strokeWidth="8" strokeLinecap="round" />
            {[0, 0.25, 0.5, 0.75, 1].map((tick) => (
              <g key={tick}>
                <line x1={20 + 280 * tick} y1="19" x2={20 + 280 * tick} y2="37" stroke="#352554" strokeWidth="2" />
                <text x={20 + 280 * tick} y="55" textAnchor="middle" fontSize="12" fontWeight="800" fill="#53647c">
                  {String(tick).replace('.', ',')}
                </text>
              </g>
            ))}
            <circle cx={20 + (280 * count) / 100} cy="28" r="7" fill="#7138ef" stroke="white" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </section>
  )
}
