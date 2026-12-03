import { ArrowLeft, ArrowRight, CheckCircle2, Equal, RotateCcw, Scale, Sparkles, Star } from 'lucide-react'
import { motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { useProgress } from '../app/ProgressContext'
import { FoodFractionModel } from '../components/FoodFractionModel'
import { FractionLabel } from '../components/FractionLabel'
import { getComparisonChallenges } from '../content/comparisons'
import type { GradeLevel } from '../content/curriculum'
import { compareFractions } from '../features/fractions/math'
import styles from './ComparisonPage.module.css'

type Choice = 'left' | 'equal' | 'right'

function FractionScale({
  leftLabel,
  rightLabel,
  outcome,
  reducedMotion,
}: {
  leftLabel: string
  rightLabel: string
  outcome: Choice | null
  reducedMotion: boolean
}) {
  const angle = outcome === 'left' ? -8 : outcome === 'right' ? 8 : 0
  const balanced = outcome === 'equal'

  return (
    <div className={styles.scaleWrap} aria-label="Canlı kesir terazisi">
      <svg viewBox="0 0 360 116" className={styles.scaleSvg} role="img" aria-label={outcome ? `Terazi sonucu: ${outcome === 'equal' ? 'İki kesir dengede' : outcome === 'left' ? 'Sol kesir daha ağır ve büyük' : 'Sağ kesir daha ağır ve büyük'}` : 'Kesir terazisi seçimini bekliyor'}>
        <path d="M 155 104 L 180 48 L 205 104 Z" fill="#0d2a5e" />
        <rect x="132" y="102" width="96" height="8" rx="4" fill="#0d2a5e" />
        <motion.g
          style={{ originX: '180px', originY: '48px' }}
          animate={{ rotate: angle }}
          transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 180, damping: 14 }}
        >
          <line x1="65" y1="48" x2="295" y2="48" stroke={balanced ? '#20b985' : '#7138ef'} strokeWidth="6" strokeLinecap="round" />
          <circle cx="180" cy="48" r="8" fill={balanced ? '#20b985' : '#ffc43d'} stroke="#0d2a5e" strokeWidth="2.5" />
          <line x1="65" y1="48" x2="65" y2="70" stroke="#58708c" strokeWidth="2.5" />
          <line x1="295" y1="48" x2="295" y2="70" stroke="#58708c" strokeWidth="2.5" />
          <rect x="28" y="70" width="74" height="28" rx="10" fill={outcome === 'left' ? '#7138ef' : balanced ? '#e3fbf4' : '#f1eaff'} stroke={balanced ? '#20b985' : '#7138ef'} strokeWidth="2" />
          <text x="65" y="89" textAnchor="middle" fontSize="14" fontWeight="900" fill={outcome === 'left' ? 'white' : '#0d2a5e'}>
            {leftLabel}
          </text>
          <rect x="258" y="70" width="74" height="28" rx="10" fill={outcome === 'right' ? '#7138ef' : balanced ? '#e3fbf4' : '#f1eaff'} stroke={balanced ? '#20b985' : '#7138ef'} strokeWidth="2" />
          <text x="295" y="89" textAnchor="middle" fontSize="14" fontWeight="900" fill={outcome === 'right' ? 'white' : '#0d2a5e'}>
            {rightLabel}
          </text>
        </motion.g>
      </svg>
      <span className={styles.scaleCaption}>
        {outcome === null
          ? 'Kesir terazisi: Seçimini kontrol ettiğinde büyük kesrin kefesi aşağı iner.'
          : outcome === 'equal'
            ? 'Terazi tam dengede: İki kesir birbirine denk!'
            : outcome === 'left'
              ? `${leftLabel} daha büyük olduğu için sol kefe ağır bastı.`
              : `${rightLabel} daha büyük olduğu için sağ kefe ağır bastı.`}
      </span>
    </div>
  )
}

export function ComparisonPage() {
  const { state, saveComparisonBest } = useProgress()
  const [grade, setGrade] = useState<GradeLevel>(3)
  const [index, setIndex] = useState(0)
  const [choice, setChoice] = useState<Choice | null>(null)
  const [attempts, setAttempts] = useState(0)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState<{ correct: boolean; text: string } | null>(null)
  const [finished, setFinished] = useState(false)

  const challenges = useMemo(() => getComparisonChallenges(grade), [grade])
  const challenge = challenges[index]
  const correctAnswer = useMemo<Choice>(() => {
    const result = compareFractions(challenge.left.fraction, challenge.right.fraction)
    return result > 0 ? 'left' : result < 0 ? 'right' : 'equal'
  }, [challenge])

  const reducedMotion = state.settings.reducedMotion

  const changeGrade = (nextGrade: GradeLevel) => {
    setGrade(nextGrade)
    setIndex(0)
    setChoice(null)
    setAttempts(0)
    setScore(0)
    setFeedback(null)
    setFinished(false)
  }

  const choose = (next: Choice) => {
    if (feedback?.correct) return
    setChoice(next)
    setFeedback(null)
  }

  const check = () => {
    if (!choice || feedback?.correct) return
    const correct = choice === correctAnswer
    if (correct) {
      if (attempts === 0) setScore((value) => value + 1)
      setFeedback({ correct: true, text: challenge.explanation })
    } else {
      setAttempts((value) => value + 1)
      setFeedback({ correct: false, text: `${challenge.hint} Seçimini değiştirip yeniden dene.` })
    }
  }

  const next = () => {
    if (index === challenges.length - 1) {
      saveComparisonBest(score)
      setFinished(true)
      return
    }
    setIndex((value) => value + 1)
    setChoice(null)
    setAttempts(0)
    setFeedback(null)
  }

  const restart = () => {
    setIndex(0)
    setChoice(null)
    setAttempts(0)
    setScore(0)
    setFeedback(null)
    setFinished(false)
  }

  if (finished) {
    const percent = Math.round((score / challenges.length) * 100)
    return (
      <div className={styles.page}>
        <section className={styles.result}>
          <div className={styles.resultMedal}>
            <Scale size={36} aria-hidden="true" />
            <span>
              {score}/{challenges.length}
            </span>
          </div>
          <p className={styles.eyebrow}>{grade}. sınıf · Karşılaştırma turu tamamlandı</p>
          <h1>{score >= 6 ? 'Karşılaştırma ustasısın' : 'Gözlerin kesirleri yakalıyor'}</h1>
          <p>
            İlk denemede {score} doğru seçim yaptın. Başarı oranın %{percent}. Yanlışlarda yıldız kaybetmedin; her soruyu doğru cevaba
            ulaşana kadar tamamladın.
          </p>
          <div className={styles.resultStats}>
            <span>
              <Star fill="currentColor" size={22} /> Bu tur: <strong>{score}</strong>
            </span>
            <span>
              <Sparkles size={22} /> En iyi: <strong>{Math.max(score, state.comparisonBest)}</strong>
            </span>
          </div>
          <div className={styles.resultActions}>
            <button className="button primary" onClick={restart}>
              <RotateCcw size={18} /> Yeniden oyna
            </button>
            <Link className="button secondary" to="/">
              Ana sayfaya dön
            </Link>
          </div>
        </section>
      </div>
    )
  }

  const levelLabel = challenge.level === 'same-denominator' ? '1. aşama • Eş paydalar' : '2. aşama • Farklı paydalar'
  const leftSelected = choice === 'left'
  const rightSelected = choice === 'right'
  const equalSelected = choice === 'equal'

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Gerçek nesnelerle kesir terazisi</p>
          <h1>Hangisi daha büyük?</h1>
          <p>Aynı büyüklükteki bütünlere bak. Daha fazla olan nesneyi ya da eşitlik işaretini seç.</p>
        </div>
        <Link className="button ghost" to="/">
          <ArrowLeft size={18} /> Ana sayfa
        </Link>
      </header>

      <div className={styles.gradeBar} role="group" aria-label="Karşılaştırma sınıf seviyesi">
        {([3, 4, 5] as const).map((g) => (
          <button key={g} type="button" aria-pressed={grade === g} onClick={() => changeGrade(g)}>
            {g}. Sınıf
          </button>
        ))}
      </div>

      <div className={styles.topbar}>
        <div>
          <span>{levelLabel}</span>
          <strong>
            Soru {index + 1} / {challenges.length}
          </strong>
        </div>
        <div className={styles.progress} aria-label={`İlerleme ${index + 1}/${challenges.length}`}>
          <span style={{ width: `${((index + 1) / challenges.length) * 100}%` }} />
        </div>
        <div className={styles.score}>
          <Star size={18} fill="currentColor" aria-hidden="true" />
          <strong>{score}</strong> yıldız
        </div>
      </div>

      <motion.section
        key={challenge.id}
        className={styles.challenge}
        initial={reducedMotion ? false : { y: 18 }}
        animate={{ y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.28 }}
        aria-labelledby="comparison-question"
      >
        <div className={styles.questionLine}>
          <span className={styles.questionNumber}>{index + 1}</span>
          <h2 id="comparison-question">Hangi kesir daha fazla?</h2>
        </div>

        <FractionScale
          leftLabel={`${challenge.left.fraction.numerator}/${challenge.left.fraction.denominator}`}
          rightLabel={`${challenge.right.fraction.numerator}/${challenge.right.fraction.denominator}`}
          outcome={feedback?.correct ? correctAnswer : null}
          reducedMotion={reducedMotion}
        />

        <div className={styles.arena}>
          <button
            className={`${styles.objectChoice} ${leftSelected ? styles.selected : ''}`}
            aria-pressed={leftSelected}
            onClick={() => choose('left')}
            disabled={feedback?.correct}
          >
            <span className={styles.sideLabel}>Sol nesne</span>
            <FoodFractionModel
              food={challenge.left.food}
              denominator={challenge.left.fraction.denominator}
              selected={Array.from({ length: challenge.left.fraction.numerator }, (_, item) => item)}
              compact
            />
            <span className={styles.objectName}>{challenge.left.name}</span>
            <FractionLabel value={challenge.left.fraction} size="large" />
            <span className={styles.selectText}>
              {leftSelected ? (
                <>
                  <CheckCircle2 size={17} /> Seçtin
                </>
              ) : (
                'Bunu seç'
              )}
            </span>
          </button>

          <button
            className={`${styles.equalChoice} ${equalSelected ? styles.selectedEqual : ''}`}
            aria-pressed={equalSelected}
            onClick={() => choose('equal')}
            disabled={feedback?.correct}
          >
            <Equal size={30} aria-hidden="true" />
            <span>Eşit</span>
          </button>

          <button
            className={`${styles.objectChoice} ${rightSelected ? styles.selected : ''}`}
            aria-pressed={rightSelected}
            onClick={() => choose('right')}
            disabled={feedback?.correct}
          >
            <span className={styles.sideLabel}>Sağ nesne</span>
            <FoodFractionModel
              food={challenge.right.food}
              denominator={challenge.right.fraction.denominator}
              selected={Array.from({ length: challenge.right.fraction.numerator }, (_, item) => item)}
              compact
            />
            <span className={styles.objectName}>{challenge.right.name}</span>
            <FractionLabel value={challenge.right.fraction} size="large" />
            <span className={styles.selectText}>
              {rightSelected ? (
                <>
                  <CheckCircle2 size={17} /> Seçtin
                </>
              ) : (
                'Bunu seç'
              )}
            </span>
          </button>
        </div>

        {feedback && (
          <div className={`${styles.feedback} ${feedback.correct ? styles.correct : styles.tryAgain}`} role="status" aria-live="polite">
            <strong>{feedback.correct ? 'Doğru karşılaştırdın.' : 'Bir kez daha bakalım.'}</strong>
            <span>{feedback.text}</span>
          </div>
        )}

        <div className={styles.actions}>
          {!feedback?.correct ? (
            <button className="button primary" disabled={!choice} onClick={check}>
              Seçimimi kontrol et
            </button>
          ) : (
            <button className="button primary" onClick={next}>
              {index === challenges.length - 1 ? 'Sonucumu gör' : 'Sıradaki karşılaştırma'} <ArrowRight size={18} />
            </button>
          )}
        </div>
      </motion.section>

      <aside className={styles.tip}>
        <Sparkles size={20} aria-hidden="true" />
        <div>
          <strong>Karşılaştırma ipucu</strong>
          <span>
            {challenge.level === 'same-denominator'
              ? 'Paydalar aynıysa daha çok seçili parçası olan kesir daha büyüktür.'
              : 'Paydalar farklıysa nesnelerin kapladığı miktarı veya denk kesirlerini karşılaştır.'}
          </span>
        </div>
      </aside>
    </div>
  )
}
