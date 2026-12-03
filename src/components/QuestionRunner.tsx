import { ArrowRight, Eye, Lightbulb } from 'lucide-react'
import { useState } from 'react'
import { useProgress } from '../app/ProgressContext'
import { fractionEquals } from '../features/fractions/math'
import type { AnswerRecord, Question } from '../features/fractions/types'
import { FoodFractionModel, type FoodKind } from './FoodFractionModel'
import { FractionLabel } from './FractionLabel'
import styles from '../pages/Pages.module.css'

export function QuestionRunner({ question, onComplete, actionLabel = 'Sonraki soru' }: { question: Question; onComplete: (record: AnswerRecord) => void; actionLabel?: string }) {
  const { state } = useProgress()
  const [selectedParts, setSelectedParts] = useState<number[]>([])
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [compareAnswer, setCompareAnswer] = useState<'left' | 'right' | 'equal' | null>(null)
  const [attemptCount, setAttemptCount] = useState(0)
  const [firstAttemptCorrect, setFirstAttemptCorrect] = useState(false)
  const [feedback, setFeedback] = useState<{ correct: boolean; text: string } | null>(null)
  const [done, setDone] = useState(false)
  const [solutionViewed, setSolutionViewed] = useState(false)
  const food: FoodKind = question.type === 'identify'
    ? question.model === 'circle' ? 'orange' : 'cake'
    : question.model === 'circle' ? 'pizza' : 'chocolate'

  const togglePart = (index: number) => setSelectedParts((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index])
  const hasAnswer = question.type === 'build' ? selectedParts.length > 0 : question.type === 'identify' ? selectedOption !== null : compareAnswer !== null

  const check = () => {
    if (!hasAnswer || done) return
    const correct = question.type === 'build'
      ? selectedParts.length === question.target.numerator
      : question.type === 'identify'
        ? selectedOption !== null && fractionEquals(question.options[selectedOption], question.target)
        : compareAnswer === question.answer
    const nextAttempts = attemptCount + 1
    setAttemptCount(nextAttempts)
    if (nextAttempts === 1) setFirstAttemptCorrect(correct)
    if (correct) { setDone(true); setFeedback({ correct: true, text: question.explanation }) }
    else setFeedback({ correct: false, text: `${question.hint} Sonra yeniden dene.` })
  }

  const showSolution = () => {
    setSolutionViewed(true); setDone(true)
    if (attemptCount === 0) setAttemptCount(1)
    if (question.type === 'build') setSelectedParts(Array.from({ length: question.target.numerator }, (_, index) => index))
    setFeedback({ correct: false, text: `Çözüm: ${question.explanation}` })
  }

  const complete = () => onComplete({ questionId: question.id, type: question.type, firstAttemptCorrect, attemptCount: Math.max(1, attemptCount), completed: true, solutionViewed })

  return <section className={styles.panel} aria-labelledby="question-title">
    <div className={styles.questionMeta}><span>{question.type === 'build' ? 'Kesri oluştur' : question.type === 'identify' ? 'Modeli oku' : 'Karşılaştır'}</span><span>Gerçek yaşam modeli</span></div>
    <h2 id="question-title">{question.prompt}</h2>
    {question.type === 'build' && <><FoodFractionModel food={food} denominator={question.target.denominator} selected={selectedParts} onToggle={done ? undefined : togglePart} reducedMotion={state.settings.reducedMotion} /><div className={styles.readout}><strong>Senin kesrin</strong><FractionLabel value={{ numerator: selectedParts.length, denominator: question.target.denominator }} size="large" /></div></>}
    {question.type === 'identify' && <><FoodFractionModel food={food} denominator={question.target.denominator} selected={Array.from({ length: question.selectedParts }, (_, index) => index)} reducedMotion={state.settings.reducedMotion} /><div className={styles.quizOptions}>{question.options.map((option, index) => <button className={styles.option} key={`${option.numerator}/${option.denominator}`} aria-pressed={selectedOption === index} onClick={() => { if (!done) { setSelectedOption(index); setFeedback(null) } }}><FractionLabel value={option} /></button>)}</div></>}
    {question.type === 'compare' && <><div className={styles.compareModels}><FoodFractionModel food={food} denominator={question.target.denominator} selected={Array.from({ length: question.target.numerator }, (_, index) => index)} compact /><span className={styles.compareSign}>?</span><FoodFractionModel food={food} denominator={question.comparison.denominator} selected={Array.from({ length: question.comparison.numerator }, (_, index) => index)} compact /></div><div className={styles.quizOptions}>{([['left', 'Soldaki daha büyük'], ['equal', 'İkisi eşit'], ['right', 'Sağdaki daha büyük']] as const).map(([value, label]) => <button className={styles.option} key={value} aria-pressed={compareAnswer === value} onClick={() => { if (!done) { setCompareAnswer(value); setFeedback(null) } }}>{label}</button>)}</div></>}
    {feedback && <div className={`${styles.feedback} ${feedback.correct ? styles.feedbackSuccess : ''}`} aria-live="polite"><strong>{feedback.correct ? 'Harika, doğru düşündün.' : solutionViewed ? 'Çözümü birlikte görelim.' : 'Henüz değil.'}</strong> {feedback.text}</div>}
    <div className={styles.toolbar}>{done ? <button className="button primary" onClick={complete}>{actionLabel} <ArrowRight size={18} /></button> : <><button className="button primary" disabled={!hasAnswer} onClick={check}>Kontrol et</button>{feedback && !feedback.correct && <button className="button secondary" onClick={showSolution}><Eye size={18} /> Çözümü gör</button>}</>}</div>
    {!feedback && <p className="hint"><Lightbulb size={17} /> Acele etme; toplam eş parçaları ve boyalı parçaları ayrı ayrı say.</p>}
  </section>
}
