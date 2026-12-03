import type { CourseFrame } from '../../content/grade3'
import { FractionLabel } from '../../components/FractionLabel'
import styles from './Course.module.css'
import { formatDecimalTr, formatPercentTr, fractionWords, toMixedNumber } from './math'

type Props = Pick<
  CourseFrame,
  'denominator' | 'visual' | 'wholes' | 'secondaryNumerator' | 'secondaryDenominator' | 'operator' | 'totalItems' | 'compareList'
> & {
  selected: number[]
  onToggle?: (index: number) => void
  onBatchSelect?: (next: number[]) => void
  reveal?: number
}

function sector(cx: number, cy: number, r: number, i: number, n: number) {
  const a = (i * Math.PI * 2) / n - Math.PI / 2
  const b = ((i + 1) * Math.PI * 2) / n - Math.PI / 2
  return `M ${cx} ${cy} L ${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)} A ${r} ${r} 0 ${n === 1 ? 1 : 0} 1 ${cx + r * Math.cos(b)} ${cy + r * Math.sin(b)} Z`
}

function hopArcPath(x1: number, x2: number, y: number, height: number) {
  const mid = (x1 + x2) / 2
  return `M ${x1} ${y} Q ${mid} ${y - height} ${x2} ${y}`
}

export function CourseVisual({
  denominator: d,
  visual,
  selected,
  onToggle,
  onBatchSelect,
  reveal = 1,
  wholes,
  secondaryNumerator,
  secondaryDenominator,
  operator,
  totalItems,
  compareList,
}: Props) {
  const n = selected.length
  const totalWholes = visual === 'multi-whole'
    ? (wholes ?? Math.max(2, Math.ceil(Math.max(n, 1) / d)))
    : visual === 'line'
      ? (wholes ?? Math.max(1, Math.ceil(Math.max(n, 1) / d)))
      : 1
  const totalPieces = visual === 'multi-whole' || visual === 'line' ? totalWholes * d : d
  const itemCount = totalItems ?? 12
  const perGroup = Math.max(1, Math.round(itemCount / d))
  const mixed = toMixedNumber(n, d)

  const summary = visual === 'groups'
    ? `${itemCount} nesne, ${d} eş grup; ${n} grup seçili, ${n * perGroup} nesne. Kesir ${n}/${d}.`
    : visual === 'line'
      ? `0 ile ${totalWholes} arası ${totalWholes * d} eş aralık. 0’dan ${n} aralık ilerideki nokta: ${n}/${d}.`
      : visual === 'multi-whole'
        ? `${totalWholes} eş bütün, her biri ${d} parçalı; seçilen ${n} parça; kesir ${n}/${d}${n >= d ? ` (${mixed.wholes} tam${mixed.remainder ? ` ${mixed.remainder}/${d}` : ''})` : ''}.`
        : visual === 'equivalence'
          ? `Referans kesir ${secondaryNumerator ?? n}/${secondaryDenominator ?? d} ile denk model ${n}/${d}.`
          : visual === 'operation'
            ? `İşlem modeli: ${secondaryNumerator ?? 0}/${d} ${operator === '-' ? 'çıkarma' : 'toplama'} sonucu ${n}/${d}.`
            : visual === 'decimal-percent'
              ? `${d} eş parçada ${n} parça seçili; kesir ${n}/${d}, ondalık ${formatDecimalTr(n, d)}, yüzde ${formatPercentTr(n, d)}.`
              : visual === 'compare-bars' && compareList
                ? `Karşılaştırma şeritleri: ${compareList.map((item) => `${item.numerator}/${item.denominator}`).join(', ')}.`
                : `Toplam ${d} eş parça; seçilen ${n} parça; kesir ${n}/${d}.`

  const fill = (i: number) => (selected.includes(i) ? '#7138ef' : '#eee8fa')
  const interactive = Boolean(onToggle)

  const renderSelectableGroup = (i: number, children: React.ReactNode) => {
    if (!interactive) return children
    return (
      <g
        key={i}
        className={styles.svgInteractive}
        onClick={() => onToggle?.(i)}
      >
        {children}
      </g>
    )
  }

  const viewBox =
    (visual === 'grid' || visual === 'decimal-percent') && d === 100
      ? '0 0 320 320'
      : visual === 'compare-bars' && (compareList?.length ?? 0) >= 3
        ? '0 0 320 245'
        : '0 0 320 220'

  const renderOperation = () => {
    const start = secondaryNumerator ?? 0
    const isMinus = operator === '-'
    const secondCount = isMinus ? Math.max(0, start - n) : Math.max(0, n - start)
    const pieceWidth = 300 / d
    return (
      <g>
        <text x="160" y="34" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0d2a5e">
          {isMinus
            ? `${start}/${d} − ${secondCount}/${d} = ${n}/${d}`
            : `${start}/${d} + ${secondCount}/${d} = ${n}/${d}`}
        </text>
        {Array.from({ length: d }, (_, i) => {
          const isFirst = isMinus ? i < n : i < Math.min(start, n)
          const isSecondAdd = !isMinus && i >= start && i < n
          const isRemoved = isMinus && i >= n && i < start
          const activeFill = isFirst ? '#7138ef' : isSecondAdd ? '#169c73' : isRemoved ? '#ffe2e7' : '#eee8fa'
          const stroke = isRemoved ? '#d93c55' : '#352554'
          return (
            <g key={i} className={interactive ? styles.svgInteractive : undefined} onClick={interactive ? () => onToggle?.(i) : undefined}>
              <rect
                x={10 + i * pieceWidth}
                y="62"
                width={pieceWidth}
                height="104"
                fill={activeFill}
                opacity={isSecondAdd || isRemoved || isFirst ? 0.35 + 0.65 * reveal : 1}
                stroke={stroke}
                strokeWidth={isRemoved ? '2' : '1.5'}
                strokeDasharray={isRemoved ? '5 3' : undefined}
              />
              {(isFirst || isSecondAdd) && (
                <text x={10 + (i + 0.5) * pieceWidth} y="120" textAnchor="middle" fill="white" fontSize={d > 8 ? 14 : 20} fontWeight="800">
                  {isSecondAdd ? '+' : '✓'}
                </text>
              )}
              {isRemoved && (
                <text x={10 + (i + 0.5) * pieceWidth} y="120" textAnchor="middle" fill="#b8253d" fontSize={d > 8 ? 15 : 21} fontWeight="900">
                  −
                </text>
              )}
            </g>
          )
        })}
        <g transform="translate(10, 186)" fontSize="12" fontWeight="800" fill="#4f6079">
          <rect x="0" y="-10" width="12" height="12" rx="3" fill="#7138ef" />
          <text x="17" y="0">{isMinus ? 'Kalan parça' : 'İlk kesir'}</text>
          <rect x="115" y="-10" width="12" height="12" rx="3" fill={isMinus ? '#ffe2e7' : '#169c73'} stroke={isMinus ? '#d93c55' : 'none'} />
          <text x="132" y="0">{isMinus ? 'Çıkarılan parça' : 'Eklenen parça'}</text>
        </g>
      </g>
    )
  }

  const renderEquivalence = () => {
    const refN = secondaryNumerator ?? 1
    const refD = secondaryDenominator ?? 2
    const refWidth = 280 / refD
    const targetWidth = 280 / d
    const refRatio = refN / refD
    const targetRatio = n / d
    const isEqual = Math.abs(refRatio - targetRatio) < 1e-9
    return (
      <g>
        <text x="20" y="26" fontSize="13" fontWeight="800" fill="#54406e">
          Referans: {refN}/{refD}
        </text>
        {Array.from({ length: refD }, (_, i) => (
          <rect
            key={`ref-${i}`}
            x={20 + i * refWidth}
            y="34"
            width={refWidth}
            height="48"
            fill={i < refN ? '#20b985' : '#e8f7f2'}
            stroke="#144b3c"
            strokeWidth="1.5"
          />
        ))}

        <line
          x1={20 + 280 * Math.min(1, refRatio)}
          y1="82"
          x2={20 + 280 * Math.min(1, refRatio)}
          y2="118"
          stroke={isEqual ? '#20b985' : '#ff7887'}
          strokeWidth="2.5"
          strokeDasharray="4 3"
          opacity={reveal}
        />

        {Array.from({ length: d }, (_, i) => (
          <g key={`target-${i}`} className={interactive ? styles.svgInteractive : undefined} onClick={interactive ? () => onToggle?.(i) : undefined}>
            <rect
              x={20 + i * targetWidth}
              y="118"
              width={targetWidth}
              height="52"
              fill={fill(i)}
              opacity={selected.includes(i) ? 0.35 + 0.65 * reveal : 1}
              stroke="#352554"
              strokeWidth="1.5"
            />
            {selected.includes(i) && (
              <text x={20 + (i + 0.5) * targetWidth} y="150" textAnchor="middle" fill="white" fontSize={d > 8 ? 13 : 18}>
                ✓
              </text>
            )}
          </g>
        ))}

        <text x="20" y="194" fontSize="13" fontWeight="800" fill="#0d2a5e">
          Modelin: {n}/{d} {isEqual ? '(= Aynı büyüklük!)' : ''}
        </text>
      </g>
    )
  }

  const renderMultiWhole = () => {
    const gap = 14
    const boxWidth = (300 - gap * (totalWholes - 1)) / totalWholes
    const radius = Math.min(48, boxWidth * 0.43)
    const cy = 96
    return (
      <g>
        {Array.from({ length: totalWholes }, (_, wholeIdx) => {
          const cx = 10 + wholeIdx * (boxWidth + gap) + boxWidth / 2
          const selectedInWhole = Array.from({ length: d }, (_, pieceIdx) => wholeIdx * d + pieceIdx).filter((id) =>
            selected.includes(id),
          ).length
          const isFull = selectedInWhole === d
          return (
            <g key={wholeIdx}>
              <rect
                x={cx - boxWidth / 2}
                y="24"
                width={boxWidth}
                height="156"
                rx="14"
                fill={isFull ? '#effcf7' : '#faf8ff'}
                stroke={isFull ? '#20b985' : '#dfd6ee'}
                strokeWidth="2"
              />
              {Array.from({ length: d }, (_, pieceIdx) => {
                const globalIndex = wholeIdx * d + pieceIdx
                const active = selected.includes(globalIndex)
                const midAngle = ((pieceIdx + 0.5) * Math.PI * 2) / d - Math.PI / 2
                return renderSelectableGroup(
                  globalIndex,
                  <g key={globalIndex}>
                    {d === 1 ? (
                      <circle cx={cx} cy={cy} r={radius} fill={fill(globalIndex)} stroke="#352554" strokeWidth="2" />
                    ) : (
                      <path
                        d={sector(cx, cy, radius, pieceIdx, d)}
                        fill={fill(globalIndex)}
                        opacity={active ? 0.35 + 0.65 * reveal : 1}
                        stroke="#352554"
                        strokeWidth="1.8"
                      />
                    )}
                    {active && d <= 8 && (
                      <text
                        x={cx + radius * 0.56 * Math.cos(midAngle)}
                        y={cy + 5 + radius * 0.56 * Math.sin(midAngle)}
                        textAnchor="middle"
                        fill="white"
                        fontSize={radius < 36 ? 12 : 16}
                        fontWeight="800"
                      >
                        ✓
                      </text>
                    )}
                  </g>,
                )
              })}
              <text x={cx} y="169" textAnchor="middle" fontSize="13" fontWeight="800" fill={isFull ? '#126e4e' : '#0d2a5e'}>
                {isFull ? '1 Tam' : `${selectedInWhole}/${d}`}
              </text>
            </g>
          )
        })}
      </g>
    )
  }

  const renderCompareBars = () => {
    const list = compareList ?? [{ numerator: n, denominator: d }]
    const barHeight = list.length >= 3 ? 42 : 54
    const rowGap = list.length >= 3 ? 66 : 82
    const palette = ['#7138ef', '#20b985', '#f59e0b']
    return (
      <g>
        {list.map((item, rowIdx) => {
          const y = 26 + rowIdx * rowGap
          const cellW = 240 / item.denominator
          const activeColor = palette[rowIdx % palette.length]
          return (
            <g key={`${item.numerator}/${item.denominator}-${rowIdx}`}>
              <text x="12" y={y + barHeight * 0.62} fontSize="16" fontWeight="900" fill="#0d2a5e">
                {item.numerator}/{item.denominator}
              </text>
              {Array.from({ length: item.denominator }, (_, colIdx) => {
                const isSelected = colIdx < item.numerator
                return (
                  <rect
                    key={colIdx}
                    x={68 + colIdx * cellW}
                    y={y}
                    width={cellW}
                    height={barHeight}
                    fill={isSelected ? activeColor : '#f2eef9'}
                    opacity={isSelected ? 0.35 + 0.65 * reveal : 1}
                    stroke="#352554"
                    strokeWidth="1.4"
                  />
                )
              })}
            </g>
          )
        })}
      </g>
    )
  }

  const renderLine = () => {
    const totalTicks = totalWholes * d
    const lineStart = 20
    const lineWidth = 280
    const clampedN = Math.min(n, totalTicks)
    const stepW = lineWidth / totalTicks
    const targetX = lineStart + stepW * clampedN * reveal
    const hopCount = Math.floor(clampedN * reveal)
    return (
      <g>
        <line x1={lineStart} y1="124" x2={lineStart + lineWidth} y2="124" stroke="#352554" strokeWidth="3" />
        <line x1={lineStart} y1="124" x2={targetX} y2="124" stroke="#7138ef" strokeWidth="9" strokeLinecap="round" />
        {Array.from({ length: hopCount }, (_, stepIdx) => {
          const x1 = lineStart + stepIdx * stepW
          const x2 = x1 + stepW
          return (
            <path
              key={`hop-${stepIdx}`}
              d={hopArcPath(x1, x2, 114, Math.min(28, Math.max(12, stepW * 0.45)))}
              fill="none"
              stroke="#20b985"
              strokeWidth="2.5"
              strokeDasharray="4 2"
            />
          )
        })}
        {Array.from({ length: totalTicks + 1 }, (_, i) => {
          const x = lineStart + i * stepW
          const isWhole = i % d === 0
          const wholeVal = i / d
          const showLabel = totalTicks <= 12 || isWhole || i === clampedN
          return (
            <g key={i} className={interactive ? styles.svgInteractive : undefined} onClick={interactive ? () => onToggle?.(i) : undefined}>
              <line x1={x} y1={isWhole ? '108' : '114'} x2={x} y2={isWhole ? '140' : '134'} stroke="#352554" strokeWidth={isWhole ? '3' : '1.8'} />
              {showLabel && (
                <text
                  x={x}
                  y={isWhole ? '164' : '158'}
                  textAnchor="middle"
                  fontSize={isWhole ? '16' : '13'}
                  fontWeight={isWhole ? '900' : '700'}
                  fill={isWhole ? '#0d2a5e' : '#53647c'}
                >
                  {isWhole ? String(wholeVal) : `${i}/${d}`}
                </text>
              )}
            </g>
          )
        })}
        <circle cx={targetX} cy="124" r="8" fill="#7138ef" stroke="white" strokeWidth="2.5" />
        <text x="160" y="54" textAnchor="middle" fontSize="18" fontWeight="800" fill="#102b5c">
          {totalWholes === 1 ? `${d} eş aralık · ${n} adım` : `0–${totalWholes} arası · ${n}/${d} noktası`}
        </text>
      </g>
    )
  }

  const renderGridOrDecimal = () => {
    if (visual === 'decimal-percent' && d === 10) {
      return (
        <g>
          {Array.from({ length: 10 }, (_, i) =>
            renderSelectableGroup(
              i,
              <g key={i}>
                <rect
                  x={10 + i * 30}
                  y="45"
                  width="30"
                  height="110"
                  fill={fill(i)}
                  opacity={selected.includes(i) ? 0.35 + 0.65 * reveal : 1}
                  stroke="#352554"
                  strokeWidth="1.5"
                />
                {selected.includes(i) && (
                  <text x={10 + (i + 0.5) * 30} y="106" textAnchor="middle" fill="white" fontSize="16" fontWeight="800">
                    ✓
                  </text>
                )}
              </g>,
            ),
          )}
          <text x="160" y="185" textAnchor="middle" fontSize="16" fontWeight="900" fill="#0d2a5e">
            {n}/10 = {formatDecimalTr(n, 10)} = {formatPercentTr(n, 10)}
          </text>
        </g>
      )
    }
    return Array.from({ length: d }, (_, i) => {
      const columns = d === 100 ? 10 : 5
      const cell = d === 100 ? 29 : 56
      return renderSelectableGroup(
        i,
        <g key={i}>
          <rect
            x={15 + (i % columns) * cell}
            y={(d === 100 ? 15 : 50) + Math.floor(i / columns) * cell}
            width={cell}
            height={cell}
            fill={fill(i)}
            opacity={selected.includes(i) ? 0.35 + 0.65 * reveal : 1}
            stroke="#352554"
            strokeWidth="1"
          />
          {selected.includes(i) && (
            <text
              x={15 + ((i % columns) + 0.5) * cell}
              y={(d === 100 ? 15 : 50) + (Math.floor(i / columns) + 0.66) * cell}
              fill="white"
              textAnchor="middle"
              fontSize={d === 100 ? 17 : 24}
            >
              ✓
            </text>
          )}
        </g>,
      )
    })
  }

  const handleSelectRow10 = () => {
    const unselected = Array.from({ length: d }, (_, i) => i).filter((i) => !selected.includes(i))
    const chunk = unselected.slice(0, 10)
    if (chunk.length === 0) return
    if (onBatchSelect) {
      onBatchSelect([...selected, ...chunk])
    } else if (onToggle) {
      chunk.forEach((idx) => onToggle(idx))
    }
  }

  return (
    <div className={styles.visual}>
      <svg viewBox={viewBox} role="img" aria-label={summary} className={styles.model}>
        {visual === 'bar' && (
          <g>
            {Array.from({ length: d }, (_, i) =>
              renderSelectableGroup(
                i,
                <g key={i}>
                  <rect
                    x={10 + (i * 300) / d}
                    y="50"
                    width={300 / d}
                    height="120"
                    fill={fill(i)}
                    opacity={selected.includes(i) ? 0.35 + 0.65 * reveal : 1}
                    stroke="#352554"
                    strokeWidth="1.5"
                  />
                  {selected.includes(i) && (
                    <text x={10 + ((i + 0.5) * 300) / d} y="116" textAnchor="middle" fill="white" fontSize={d > 8 ? 15 : 21}>
                      ✓
                    </text>
                  )}
                </g>,
              ),
            )}
          </g>
        )}
        {visual === 'circle' && (
          <g>
            {d === 1 ? (
              renderSelectableGroup(0, <circle cx="160" cy="110" r="90" fill={fill(0)} stroke="#352554" strokeWidth="2" />)
            ) : (
              Array.from({ length: d }, (_, i) =>
                renderSelectableGroup(
                  i,
                  <g key={i}>
                    <path
                      d={sector(160, 110, 90, i, d)}
                      fill={fill(i)}
                      opacity={selected.includes(i) ? 0.35 + 0.65 * reveal : 1}
                      stroke="#352554"
                      strokeWidth="2"
                    />
                    {selected.includes(i) && (
                      <text
                        x={160 + 55 * Math.cos(((i + 0.5) * Math.PI * 2) / d - Math.PI / 2)}
                        y={116 + 55 * Math.sin(((i + 0.5) * Math.PI * 2) / d - Math.PI / 2)}
                        textAnchor="middle"
                        fill="white"
                        fontSize="22"
                      >
                        ✓
                      </text>
                    )}
                  </g>,
                ),
              )
            )}
          </g>
        )}
        {(visual === 'grid' || visual === 'decimal-percent') && renderGridOrDecimal()}
        {visual === 'line' && renderLine()}
        {visual === 'multi-whole' && renderMultiWhole()}
        {visual === 'equivalence' && renderEquivalence()}
        {visual === 'operation' && renderOperation()}
        {visual === 'compare-bars' && renderCompareBars()}
        {visual === 'groups' &&
          Array.from({ length: d }, (_, group) => {
            const columns = d === 1 ? 1 : d === 5 ? 5 : d <= 4 ? 2 : 3
            const rows = Math.ceil(d / columns)
            const gap = 8
            const width = (300 - gap * (columns - 1)) / columns
            const height = rows === 1 ? 186 : (200 - gap * (rows - 1)) / rows
            const x = 10 + (group % columns) * (width + gap)
            const y = 10 + Math.floor(group / columns) * (height + gap)
            const count = perGroup
            const itemCols = count <= 4 ? count : Math.min(6, Math.ceil(count / 2))
            const itemRows = Math.ceil(count / itemCols)
            const dotR = count > 8 ? 7.5 : count > 4 ? 9.5 : 11
            return renderSelectableGroup(
              group,
              <g key={group}>
                <rect
                  x={x}
                  y={y}
                  width={width}
                  height={height}
                  rx="12"
                  fill={selected.includes(group) ? '#e7ddff' : '#f4f1ea'}
                  stroke={selected.includes(group) ? '#7138ef' : '#8c839b'}
                  strokeWidth="2"
                />
                {Array.from({ length: count }, (_, i) => {
                  const col = i % itemCols
                  const row = Math.floor(i / itemCols)
                  const px = x + ((col + 0.5) * width) / itemCols
                  const py = y + 18 + ((row + 0.5) * (height - 44)) / itemRows
                  return (
                    <g key={i} transform={`translate(${px}, ${py})`}>
                      <circle r={dotR} fill="#e94b5c" />
                      <path d={`M0 ${-dotR + 1} Q-3 ${-dotR - 10} 7 ${-dotR - 7}`} stroke="#23734b" strokeWidth="3.2" fill="none" />
                    </g>
                  )
                })}
                <text x={x + width / 2} y={y + height - 10} textAnchor="middle" fontSize="13" fontWeight="800" fill="#102b5c">
                  {selected.includes(group) ? '✓ ' : ''}
                  {perGroup} nesne
                </text>
              </g>,
            )
          })}
      </svg>

      {visual !== 'compare-bars' && (
        <div className={styles.readout}>
          <FractionLabel value={{ numerator: n, denominator: d }} />
          <div>
            <strong>{fractionWords(n, d)}</strong>
            <span>
              {n === d
                ? 'Bir bütün'
                : n === 0
                  ? 'Henüz seçim yok'
                  : visual === 'multi-whole' && n > d
                    ? `${mixed.wholes} tam${mixed.remainder > 0 ? ` ${mixed.remainder}/${d}` : ' bütün'}`
                    : visual === 'decimal-percent'
                      ? `Ondalık: ${formatDecimalTr(n, d)} · Yüzde: ${formatPercentTr(n, d)}`
                      : visual === 'groups'
                        ? `${n * perGroup} nesne seçili`
                        : `Birim kesir: 1/${d}`}
            </span>
          </div>
        </div>
      )}

      {visual === 'decimal-percent' && (
        <div className={styles.bridgeBadges} aria-label="Eşdeğer gösterimler">
          <span>
            <small>Kesir</small>
            <strong>
              {n}/{d}
            </strong>
          </span>
          <span>
            <small>Ondalık</small>
            <strong>{formatDecimalTr(n, d)}</strong>
          </span>
          <span>
            <small>Yüzde</small>
            <strong>{formatPercentTr(n, d)}</strong>
          </span>
        </div>
      )}

      <p className={styles.visualCaption}>{summary}</p>

      {onToggle && (
        <div className={styles.pieceControls} role="group" aria-label={visual === 'line' ? 'Sayı doğrusunda nokta seç' : 'Parçaları seç'}>
          {d === 100 ? (
            <div className={styles.gridControls}>
              <button
                type="button"
                className="button secondary"
                onClick={() => {
                  const i = Array.from({ length: d }, (_, idx) => idx).find((idx) => !selected.includes(idx))
                  if (i !== undefined) onToggle(i)
                }}
                disabled={n === d}
              >
                Bir kare seç
              </button>
              <button
                type="button"
                className="button secondary"
                onClick={handleSelectRow10}
                disabled={n + 10 > d}
              >
                On kare seç (1 satır)
              </button>
              <button
                type="button"
                className="button ghost"
                onClick={() => {
                  if (n > 0) onToggle(selected[n - 1])
                }}
                disabled={n === 0}
              >
                Bir kareyi geri al
              </button>
              <span>Her seçim modelde bir küçük kareyi işaretler.</span>
            </div>
          ) : (
            Array.from({ length: visual === 'line' ? totalPieces + 1 : totalPieces }, (_, i) => (
              <button
                type="button"
                key={i}
                aria-pressed={visual === 'line' ? n === i : selected.includes(i)}
                onClick={() => onToggle(i)}
                aria-label={visual === 'line' ? `${i}/${d} noktası` : `${i + 1}. ${visual === 'groups' ? 'grup' : 'parça'}`}
              >
                {visual === 'line' ? `${i}/${d}` : <>{i + 1}{selected.includes(i) ? ' ✓' : ''}</>}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  )
}
