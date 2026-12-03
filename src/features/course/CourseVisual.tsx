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

function CheckBadge({ x, y, small = false }: { x: number; y: number; small?: boolean }) {
  const r = small ? 7.5 : 10.5
  const s = small ? 0.72 : 1
  return (
    <g transform={`translate(${x}, ${y})`} pointerEvents="none">
      <circle r={r} fill="rgba(255,255,255,0.94)" stroke="#0f2439" strokeWidth="1.3" />
      <path d={`M ${-4 * s} ${0.5 * s} L ${-1.2 * s} ${3.4 * s} L ${4.5 * s} ${-3.2 * s}`} fill="none" stroke="#0f2439" strokeWidth={2.2 * s} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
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

  const fillUrl = (i: number) => (selected.includes(i) ? 'url(#tileCobalt)' : 'url(#tileWoodEmpty)')
  const interactive = Boolean(onToggle)

  const renderSelectableGroup = (i: number, children: React.ReactNode) => {
    if (!interactive) return children
    return (
      <g key={i} className={styles.svgInteractive} onClick={() => onToggle?.(i)}>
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
    const pieceWidth = 292 / d
    return (
      <g>
        <rect x="8" y="54" width="304" height="118" rx="16" fill="url(#trayRecess)" stroke="#c7bca6" strokeWidth="2" />
        <text x="160" y="34" textAnchor="middle" fontSize="18" fontWeight="900" fill="#0f2439">
          {isMinus
            ? `${start}/${d} − ${secondCount}/${d} = ${n}/${d}`
            : `${start}/${d} + ${secondCount}/${d} = ${n}/${d}`}
        </text>
        {Array.from({ length: d }, (_, i) => {
          const isFirst = isMinus ? i < n : i < Math.min(start, n)
          const isSecondAdd = !isMinus && i >= start && i < n
          const isRemoved = isMinus && i >= n && i < start
          const activeFill = isFirst
            ? 'url(#tileCobalt)'
            : isSecondAdd
              ? 'url(#tileEmerald)'
              : isRemoved
                ? '#ffe5e9'
                : 'url(#tileWoodEmpty)'
          const stroke = isRemoved ? '#d0384d' : '#0f2439'
          const x = 14 + i * pieceWidth
          return (
            <g key={i} className={interactive ? styles.svgInteractive : undefined} onClick={interactive ? () => onToggle?.(i) : undefined}>
              <rect
                x={x + 1}
                y="60"
                width={Math.max(4, pieceWidth - 2)}
                height="104"
                rx="8"
                fill={activeFill}
                opacity={isSecondAdd || isRemoved || isFirst ? 0.38 + 0.62 * reveal : 1}
                stroke={stroke}
                strokeWidth={isRemoved ? '2' : '1.6'}
                strokeDasharray={isRemoved ? '5 3' : undefined}
              />
              {(isFirst || isSecondAdd) && pieceWidth > 16 && (
                <rect x={x + 4} y="64" width={Math.max(2, pieceWidth - 8)} height="8" rx="4" fill="rgba(255,255,255,0.28)" />
              )}
              {isFirst && <CheckBadge x={x + pieceWidth / 2} y={114} small={d > 7} />}
              {isSecondAdd && (
                <text x={x + pieceWidth / 2} y="120" textAnchor="middle" fill="white" fontSize={d > 8 ? 15 : 21} fontWeight="900">
                  +
                </text>
              )}
              {isRemoved && (
                <text x={x + pieceWidth / 2} y="120" textAnchor="middle" fill="#b8253d" fontSize={d > 8 ? 16 : 22} fontWeight="900">
                  −
                </text>
              )}
            </g>
          )
        })}
        <g transform="translate(14, 194)" fontSize="12" fontWeight="800" fill="#475b70">
          <rect x="0" y="-10" width="12" height="12" rx="3" fill="#1d5bd6" />
          <text x="17" y="0">{isMinus ? 'Kalan parça' : 'İlk kesir'}</text>
          <rect x="118" y="-10" width="12" height="12" rx="3" fill={isMinus ? '#ffe5e9' : '#138a63'} stroke={isMinus ? '#d0384d' : 'none'} />
          <text x="135" y="0">{isMinus ? 'Çıkarılan parça' : 'Eklenen parça'}</text>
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
    const guideX = 20 + 280 * Math.min(1, refRatio)
    return (
      <g>
        <text x="20" y="24" fontSize="13" fontWeight="900" fill="#0f2439">
          Referans: {refN}/{refD}
        </text>
        <rect x="16" y="30" width="288" height="54" rx="11" fill="url(#trayRecess)" stroke="#c7bca6" strokeWidth="1.5" />
        {Array.from({ length: refD }, (_, i) => (
          <rect
            key={`ref-${i}`}
            x={20 + i * refWidth + 1}
            y="34"
            width={Math.max(4, refWidth - 2)}
            height="46"
            rx="7"
            fill={i < refN ? 'url(#tileEmerald)' : 'url(#tileWoodEmpty)'}
            stroke="#0f2439"
            strokeWidth="1.5"
          />
        ))}

        <line
          x1={guideX}
          y1="84"
          x2={guideX}
          y2="116"
          stroke={isEqual ? '#138a63' : '#e85d2a'}
          strokeWidth="3"
          strokeDasharray="4 3"
          opacity={reveal}
        />
        <circle cx={guideX} cy="100" r="5" fill={isEqual ? '#138a63' : '#e85d2a'} opacity={reveal} />

        <rect x="16" y="114" width="288" height="58" rx="11" fill="url(#trayRecess)" stroke="#c7bca6" strokeWidth="1.5" />
        {Array.from({ length: d }, (_, i) => {
          const x = 20 + i * targetWidth
          return (
            <g key={`target-${i}`} className={interactive ? styles.svgInteractive : undefined} onClick={interactive ? () => onToggle?.(i) : undefined}>
              <rect
                x={x + 1}
                y="118"
                width={Math.max(4, targetWidth - 2)}
                height="50"
                rx="7"
                fill={fillUrl(i)}
                opacity={selected.includes(i) ? 0.38 + 0.62 * reveal : 1}
                stroke="#0f2439"
                strokeWidth="1.5"
              />
              {selected.includes(i) && <CheckBadge x={x + targetWidth / 2} y={143} small={d > 6} />}
            </g>
          )
        })}

        <text x="20" y="194" fontSize="13" fontWeight="900" fill={isEqual ? '#0e6f4f' : '#0f2439'}>
          Modelin: {n}/{d} {isEqual ? '(= Aynı büyüklük!)' : ''}
        </text>
      </g>
    )
  }

  const renderMultiWhole = () => {
    const gap = 12
    const boxWidth = (300 - gap * (totalWholes - 1)) / totalWholes
    const radius = Math.min(46, boxWidth * 0.42)
    const cy = 94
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
                y="20"
                width={boxWidth}
                height="162"
                rx="18"
                fill={isFull ? '#e6faf2' : 'url(#trayRecess)'}
                stroke={isFull ? '#138a63' : '#cfc4ae'}
                strokeWidth="2.2"
              />
              <circle cx={cx} cy={cy} r={radius + 5} fill="#e5dcc8" stroke="#c8bda5" strokeWidth="1.5" />
              {Array.from({ length: d }, (_, pieceIdx) => {
                const globalIndex = wholeIdx * d + pieceIdx
                const active = selected.includes(globalIndex)
                const midAngle = ((pieceIdx + 0.5) * Math.PI * 2) / d - Math.PI / 2
                const popOffset = active && d > 1 ? 2.8 * reveal : 0
                const dx = Math.cos(midAngle) * popOffset
                const dy = Math.sin(midAngle) * popOffset
                return renderSelectableGroup(
                  globalIndex,
                  <g key={globalIndex} transform={`translate(${dx}, ${dy})`}>
                    {d === 1 ? (
                      <circle cx={cx} cy={cy} r={radius} fill={fillUrl(globalIndex)} stroke="#0f2439" strokeWidth="2" />
                    ) : (
                      <path
                        d={sector(cx, cy, radius, pieceIdx, d)}
                        fill={isFull && active ? 'url(#tileEmerald)' : fillUrl(globalIndex)}
                        opacity={active ? 0.38 + 0.62 * reveal : 1}
                        stroke="#0f2439"
                        strokeWidth="1.8"
                      />
                    )}
                    {active && d <= 8 && (
                      <CheckBadge
                        x={cx + radius * 0.54 * Math.cos(midAngle)}
                        y={cy + radius * 0.54 * Math.sin(midAngle)}
                        small
                      />
                    )}
                  </g>,
                )
              })}
              <rect x={cx - 32} y="154" width="64" height="22" rx="11" fill={isFull ? '#138a63' : '#ffffff'} stroke={isFull ? '#0b5c41' : '#cfc4ae'} strokeWidth="1.4" />
              <text x={cx} y="169" textAnchor="middle" fontSize="12" fontWeight="900" fill={isFull ? '#ffffff' : '#0f2439'}>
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
    const palette = ['url(#tileCobalt)', 'url(#tileEmerald)', 'url(#tileAmber)']
    return (
      <g>
        {list.map((item, rowIdx) => {
          const y = 26 + rowIdx * rowGap
          const cellW = 236 / item.denominator
          const activeColor = palette[rowIdx % palette.length]
          return (
            <g key={`${item.numerator}/${item.denominator}-${rowIdx}`}>
              <text x="12" y={y + barHeight * 0.62} fontSize="16" fontWeight="900" fill="#0f2439">
                {item.numerator}/{item.denominator}
              </text>
              <rect x="66" y={y - 3} width="242" height={barHeight + 6} rx="10" fill="url(#trayRecess)" stroke="#cfc4ae" strokeWidth="1.4" />
              {Array.from({ length: item.denominator }, (_, colIdx) => {
                const isSelected = colIdx < item.numerator
                return (
                  <rect
                    key={colIdx}
                    x={69 + colIdx * cellW + 0.8}
                    y={y}
                    width={Math.max(3, cellW - 1.6)}
                    height={barHeight}
                    rx="5"
                    fill={isSelected ? activeColor : 'url(#tileWoodEmpty)'}
                    opacity={isSelected ? 0.38 + 0.62 * reveal : 1}
                    stroke="#0f2439"
                    strokeWidth="1.3"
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
    const lineStart = 22
    const lineWidth = 276
    const clampedN = Math.min(n, totalTicks)
    const stepW = lineWidth / totalTicks
    const targetX = lineStart + stepW * clampedN * reveal
    const hopCount = Math.floor(clampedN * reveal)
    return (
      <g>
        <rect x="10" y="114" width="300" height="22" rx="11" fill="#e9e0ce" stroke="#c8bda5" strokeWidth="1.8" />
        <line x1={lineStart} y1="125" x2={lineStart + lineWidth} y2="125" stroke="#0f2439" strokeWidth="3" />
        <line x1={lineStart} y1="125" x2={targetX} y2="125" stroke="#e85d2a" strokeWidth="8" strokeLinecap="round" />
        {Array.from({ length: hopCount }, (_, stepIdx) => {
          const x1 = lineStart + stepIdx * stepW
          const x2 = x1 + stepW
          return (
            <path
              key={`hop-${stepIdx}`}
              d={hopArcPath(x1, x2, 113, Math.min(30, Math.max(13, stepW * 0.48)))}
              fill="none"
              stroke="#1d5bd6"
              strokeWidth="2.8"
              strokeDasharray="5 3"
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
              <line x1={x} y1={isWhole ? '106' : '114'} x2={x} y2={isWhole ? '142' : '136'} stroke="#0f2439" strokeWidth={isWhole ? '3' : '1.8'} />
              {showLabel && (
                <text
                  x={x}
                  y={isWhole ? '168' : '160'}
                  textAnchor="middle"
                  fontSize={isWhole ? '16' : '12.5'}
                  fontWeight={isWhole ? '900' : '800'}
                  fill={isWhole ? '#0f2439' : '#475b70'}
                >
                  {isWhole ? String(wholeVal) : `${i}/${d}`}
                </text>
              )}
            </g>
          )
        })}
        <circle cx={targetX} cy="125" r="9.5" fill="#e85d2a" stroke="white" strokeWidth="3" />
        <rect x="66" y="28" width="188" height="32" rx="16" fill="#fffcf5" stroke="#d5cbb7" strokeWidth="1.5" />
        <text x="160" y="49" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0f2439">
          {totalWholes === 1 ? `${d} eş aralık · ${n} adım` : `0–${totalWholes} arası · ${n}/${d} noktası`}
        </text>
      </g>
    )
  }

  const renderGridOrDecimal = () => {
    if (visual === 'decimal-percent' && d === 10) {
      return (
        <g>
          <rect x="8" y="39" width="304" height="122" rx="14" fill="url(#trayRecess)" stroke="#c7bca6" strokeWidth="2" />
          {Array.from({ length: 10 }, (_, i) =>
            renderSelectableGroup(
              i,
              <g key={i}>
                <rect
                  x={14 + i * 29.2 + 1}
                  y="45"
                  width="27.2"
                  height="110"
                  rx="6"
                  fill={fillUrl(i)}
                  opacity={selected.includes(i) ? 0.38 + 0.62 * reveal : 1}
                  stroke="#0f2439"
                  strokeWidth="1.5"
                />
                {selected.includes(i) && <CheckBadge x={14 + (i + 0.5) * 29.2} y={100} small />}
              </g>,
            ),
          )}
          <text x="160" y="190" textAnchor="middle" fontSize="16" fontWeight="900" fill="#0f2439">
            {n}/10 = {formatDecimalTr(n, 10)} = {formatPercentTr(n, 10)}
          </text>
        </g>
      )
    }
    const columns = d === 100 ? 10 : 5
    const cell = d === 100 ? 28.6 : 55
    const startX = d === 100 ? 17 : 22
    const startY = d === 100 ? 17 : 48
    return (
      <g>
        <rect
          x={startX - 6}
          y={startY - 6}
          width={columns * cell + 12}
          height={Math.ceil(d / columns) * cell + 12}
          rx="14"
          fill="url(#trayRecess)"
          stroke="#c7bca6"
          strokeWidth="2"
        />
        {Array.from({ length: d }, (_, i) => {
          const x = startX + (i % columns) * cell
          const y = startY + Math.floor(i / columns) * cell
          return renderSelectableGroup(
            i,
            <g key={i}>
              <rect
                x={x + 0.8}
                y={y + 0.8}
                width={cell - 1.6}
                height={cell - 1.6}
                rx={d === 100 ? 4 : 8}
                fill={fillUrl(i)}
                opacity={selected.includes(i) ? 0.38 + 0.62 * reveal : 1}
                stroke="#0f2439"
                strokeWidth={d === 100 ? '1' : '1.5'}
              />
              {selected.includes(i) &&
                (d === 100 ? (
                  <circle cx={x + cell / 2} cy={y + cell / 2} r="4.2" fill="rgba(255,255,255,0.9)" />
                ) : (
                  <CheckBadge x={x + cell / 2} y={y + cell / 2} />
                ))}
            </g>,
          )
        })}
      </g>
    )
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
        <defs>
          <linearGradient id="trayRecess" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8e0cf" />
            <stop offset="100%" stopColor="#f5f1e6" />
          </linearGradient>
          <linearGradient id="tileWoodEmpty" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="100%" stopColor="#ede6d6" />
          </linearGradient>
          <linearGradient id="tileCobalt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3575f6" />
            <stop offset="100%" stopColor="#1649b2" />
          </linearGradient>
          <linearGradient id="tileEmerald" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#20b483" />
            <stop offset="100%" stopColor="#0e7452" />
          </linearGradient>
          <linearGradient id="tileAmber" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f9be3b" />
            <stop offset="100%" stopColor="#d98c07" />
          </linearGradient>
        </defs>

        {visual === 'bar' && (
          <g>
            <rect x="6" y="42" width="308" height="136" rx="18" fill="url(#trayRecess)" stroke="#c7bca6" strokeWidth="2.2" />
            {Array.from({ length: d }, (_, i) => {
              const pieceW = 296 / d
              const x = 12 + i * pieceW
              const active = selected.includes(i)
              return renderSelectableGroup(
                i,
                <g key={i} transform={active ? `translate(0, ${-3 * reveal})` : undefined}>
                  <rect
                    x={x + 1.5}
                    y="50"
                    width={Math.max(4, pieceW - 3)}
                    height="120"
                    rx="10"
                    fill={fillUrl(i)}
                    opacity={active ? 0.38 + 0.62 * reveal : 1}
                    stroke="#0f2439"
                    strokeWidth="1.8"
                  />
                  {active && pieceW > 18 && (
                    <rect x={x + 5} y="55" width={Math.max(2, pieceW - 10)} height="9" rx="4.5" fill="rgba(255,255,255,0.3)" />
                  )}
                  {active && <CheckBadge x={x + pieceW / 2} y={112} small={d > 7} />}
                </g>,
              )
            })}
          </g>
        )}

        {visual === 'circle' && (
          <g>
            <circle cx="160" cy="110" r="98" fill="url(#trayRecess)" stroke="#c7bca6" strokeWidth="2.5" />
            {d === 1 ? (
              renderSelectableGroup(0, <circle cx="160" cy="110" r="88" fill={fillUrl(0)} stroke="#0f2439" strokeWidth="2.2" />)
            ) : (
              Array.from({ length: d }, (_, i) => {
                const active = selected.includes(i)
                const midAngle = ((i + 0.5) * Math.PI * 2) / d - Math.PI / 2
                const pop = active ? 4.5 * reveal : 0
                const dx = Math.cos(midAngle) * pop
                const dy = Math.sin(midAngle) * pop
                return renderSelectableGroup(
                  i,
                  <g key={i} transform={`translate(${dx}, ${dy})`}>
                    <path
                      d={sector(160, 110, 86, i, d)}
                      fill={fillUrl(i)}
                      opacity={active ? 0.38 + 0.62 * reveal : 1}
                      stroke="#0f2439"
                      strokeWidth="2"
                    />
                    {active && (
                      <CheckBadge
                        x={160 + 52 * Math.cos(midAngle)}
                        y={110 + 52 * Math.sin(midAngle)}
                        small={d > 6}
                      />
                    )}
                  </g>,
                )
              })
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
            const isChosen = selected.includes(group)
            return renderSelectableGroup(
              group,
              <g key={group}>
                <rect
                  x={x}
                  y={y}
                  width={width}
                  height={height}
                  rx="14"
                  fill={isChosen ? '#e8f0fe' : 'url(#trayRecess)'}
                  stroke={isChosen ? '#1d5bd6' : '#baaF98'}
                  strokeWidth={isChosen ? '2.5' : '1.8'}
                />
                {Array.from({ length: count }, (_, i) => {
                  const col = i % itemCols
                  const row = Math.floor(i / itemCols)
                  const px = x + ((col + 0.5) * width) / itemCols
                  const py = y + 18 + ((row + 0.5) * (height - 44)) / itemRows
                  return (
                    <g key={i} transform={`translate(${px}, ${py})`}>
                      <circle r={dotR} fill="#e85d2a" stroke="#99320c" strokeWidth="1.4" />
                      <circle cx={-dotR * 0.28} cy={-dotR * 0.28} r={dotR * 0.28} fill="rgba(255,255,255,0.45)" />
                      <path d={`M0 ${-dotR + 1} Q-3 ${-dotR - 9} 6 ${-dotR - 6}`} stroke="#138a63" strokeWidth="3" fill="none" strokeLinecap="round" />
                    </g>
                  )
                })}
                <text x={x + width / 2} y={y + height - 10} textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f2439">
                  {isChosen ? '✓ ' : ''}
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
              <button type="button" className="button secondary" onClick={handleSelectRow10} disabled={n + 10 > d}>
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
