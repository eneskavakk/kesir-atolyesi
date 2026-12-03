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

function BrassBalanceMechanism({
  leftLabel,
  rightLabel,
  outcome,
  previewChoice,
  reducedMotion,
}: {
  leftLabel: string
  rightLabel: string
  outcome: Choice | null
  previewChoice: Choice | null
  reducedMotion: boolean
}) {
  const angle = outcome === 'left' ? -8.5 : outcome === 'right' ? 8.5 : outcome === 'equal' ? 0 : previewChoice === 'left' ? -2 : previewChoice === 'right' ? 2 : 0
  const balanced = outcome === 'equal'

  return (
    <div className={styles.scaleWrap} aria-label="Canlı kesir terazisi">
      <svg
        viewBox="0 0 460 132"
        className={styles.scaleSvg}
        role="img"
        aria-label={
          outcome
            ? `Terazi sonucu: ${outcome === 'equal' ? 'İki kesir dengede' : outcome === 'left' ? 'Sol kesir daha ağır ve büyük' : 'Sağ kesir daha ağır ve büyük'}`
            : 'Kesir terazisi seçimini bekliyor'
        }
      >
        <defs>
          <linearGradient id="brassRod" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d99414" />
            <stop offset="50%" stopColor="#fbe07c" />
            <stop offset="100%" stopColor="#c27e08" />
          </linearGradient>
          <linearGradient id="pedestalWood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b3754" />
            <stop offset="100%" stopColor="#0f2439" />
          </linearGradient>
        </defs>

        {/* Base & Fulcrum Tower */}
        <rect x="168" y="114" width="124" height="12" rx="6" fill="url(#brassRod)" stroke="#0f2439" strokeWidth="2" />
        <path d="M 206 114 L 230 46 L 254 114 Z" fill="url(#pedestalWood)" stroke="#0f2439" strokeWidth="2" />
        <circle cx="230" cy="86" r="13" fill="#fffaf0" stroke="#0f2439" strokeWidth="2" />
        <line x1="230" y1="76" x2="230" y2="86" stroke={balanced ? '#138a63' : '#e85d2a'} strokeWidth="2.5" strokeLinecap="round" />

        <motion.g
          style={{ originX: '230px', originY: '48px' }}
          animate={{ rotate: angle }}
          transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 170, damping: 13 }}
        >
          {/* Main Brass Beam */}
          <rect x="64" y="44" width="332" height="8" rx="4" fill={balanced ? '#138a63' : 'url(#brassRod)'} stroke="#0f2439" strokeWidth="2" />
          <circle cx="230" cy="48" r="10" fill={balanced ? '#138a63' : '#f2a918'} stroke="#0f2439" strokeWidth="2.5" />

          {/* Left Hanger */}
          <line x1="86" y1="52" x2="66" y2="80" stroke="#475b70" strokeWidth="2.2" />
          <line x1="86" y1="52" x2="106" y2="80" stroke="#475b70" strokeWidth="2.2" />
          <rect
            x="44"
            y="80"
            width="84"
            height="30"
            rx="11"
            fill={outcome === 'left' ? '#1d5bd6' : balanced ? '#e2f7ef' : '#fffdf8'}
            stroke={balanced ? '#138a63' : '#0f2439'}
            strokeWidth="2.2"
          />
          <text x="86" y="100" textAnchor="middle" fontSize="15" fontWeight="900" fill={outcome === 'left' ? '#ffffff' : '#0f2439'}>
            {leftLabel}
          </text>

          {/* Right Hanger */}
          <line x1="374" y1="52" x2="354" y2="80" stroke="#475b70" strokeWidth="2.2" />
          <line x1="374" y1="52" x2="394" y2="80" stroke="#475b70" strokeWidth="2.2" />
          <rect
            x="332"
            y="80"
            width="84"
            height="30"
            rx="11"
            fill={outcome === 'right' ? '#1d5bd6' : balanced ? '#e2f7ef' : '#fffdf8'}
            stroke={balanced ? '#138a63' : '#0f2439'}
            strokeWidth="2.2"
          />
          <text x="374" y="100" textAnchor="middle" fontSize="15" fontWeight="900" fill={outcome === 'right' ? '#ffffff' : '#0f2439'}>
            {rightLabel}
          </text>
        </motion.g>
      </svg>

      <span className={styles.scaleCaption}>
        {outcome === null
          ? 'Pirinç kesir terazisi: Seçimini kontrol ettiğinde büyük kesrin kefesi ağırlığıyla aşağı çöker.'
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
  const resolvedOutcome = feedback?.correct ? correctAnswer : null
  const leftPanY = resolvedOutcome === 'left' ? 14 : resolvedOutcome === 'right' ? -12 : 0
  const rightPanY = resolvedOutcome === 'right' ? 14 : resolvedOutcome === 'left' ? -12 : 0

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>Hangisi daha büyük?</h1>
          <p>Aynı büyüklükteki bütünleri pirinç terazide tart. Daha ağır basan kefeyi ya da tam dengeyi seç.</p>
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

      <div className={styles.challengeBezel}>
        <motion.section
          key={challenge.id}
          className={styles.challenge}
          initial={reducedMotion ? false : { y: 14, opacity: 0.92 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.25 }}
          aria-labelledby="comparison-question"
        >
          <div className={styles.questionLine}>
            <span className={styles.questionNumber}>{index + 1}</span>
            <h2 id="comparison-question">Hangi kesir daha fazla?</h2>
          </div>

          <BrassBalanceMechanism
            leftLabel={`${challenge.left.fraction.numerator}/${challenge.left.fraction.denominator}`}
            rightLabel={`${challenge.right.fraction.numerator}/${challenge.right.fraction.denominator}`}
            outcome={resolvedOutcome}
            previewChoice={choice}
            reducedMotion={reducedMotion}
          />

          <div className={styles.arena}>
            <motion.div
              animate={{ y: leftPanY }}
              transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 170, damping: 14 }}
            >
              <button
                className={`${styles.objectChoice} ${leftSelected ? styles.selected : ''} ${resolvedOutcome === 'equal' ? styles.balancedPan : ''}`}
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
            </motion.div>

            <button
              className={`${styles.equalChoice} ${equalSelected ? styles.selectedEqual : ''}`}
              aria-pressed={equalSelected}
              onClick={() => choose('equal')}
              disabled={feedback?.correct}
            >
              <Equal size={30} aria-hidden="true" />
              <span>Eşit</span>
            </button>

            <motion.div
              animate={{ y: rightPanY }}
              transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 170, damping: 14 }}
            >
              <button
                className={`${styles.objectChoice} ${styles.objectChoiceRight} ${rightSelected ? styles.selected : ''} ${resolvedOutcome === 'equal' ? styles.balancedPan : ''}`}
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
            </motion.div>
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
      </div>

      <aside className={styles.tip}>
        <Sparkles size={20} aria-hidden="true" />
        <div>
          <strong>Terazi ipucu</strong>
          <span>
            {challenge.level === 'same-denominator'
              ? 'Paydalar aynıysa daha çok seçili parçası olan kefe daha ağırdır.'
              : 'Paydalar farklıysa kaplanan alanı veya genişletilmiş denk kesirlerini düşün.'}
          </span>
        </div>
      </aside>
    </div>
  )
}
