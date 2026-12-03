import { ArrowLeft, ArrowRight, Check, CheckCircle2, Eye, Hand, Lightbulb, Sparkles, Trophy } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useProgress } from '../app/ProgressContext'
import { DragFractionActivity } from '../components/DragFractionActivity'
import { FoodFractionModel, type FoodKind } from '../components/FoodFractionModel'
import { FractionLabel } from '../components/FractionLabel'
import { getLesson, type Lesson } from '../content/lessons'
import styles from './LessonPage.module.css'

type Guide = {
  food: FoodKind
  storyTitle: string
  story: string
  question: string
  conceptTitle: string
  concept: string
  rule: string
  actionTitle: string
  actionText: string
}

const guides: Record<number, Guide> = {
  1: {
    food: 'cake', storyTitle: 'Pastayı adilce paylaşalım',
    story: 'Dört arkadaş aynı pastayı paylaşacak. Herkesin payı aynı büyüklükte olmalı.',
    question: 'Bir parçaya dörtte bir diyebilmemiz için parçalar nasıl olmalı?',
    conceptTitle: 'Eş parça ne demek?',
    concept: 'Bütünün her parçası aynı büyüklükteyse paylaşım adildir. Parçaların yalnızca sayısı değil, büyüklüğü de aynı olmalıdır.',
    rule: 'Kesir modeli için bütün, eş büyüklükte parçalara ayrılır.',
    actionTitle: 'Adil bölünmüş pastayı seç', actionText: 'Parçaların genişliklerine dikkat et.',
  },
  2: {
    food: 'orange', storyTitle: 'Portakalı kaç dilime ayırdık?',
    story: 'Bir portakalı arkadaşlarınla paylaşmak için eş dilimlere ayırıyorsun. Dilimlerin toplamı bize paydayı gösterecek.',
    question: 'Bütün dört eş dilime ayrılırsa payda kaç olur?',
    conceptTitle: 'Payda bütünü sayar',
    concept: 'Kesir çizgisinin altındaki sayı paydayı gösterir. Payda, bütünün kaç eş parçaya ayrıldığını söyler.',
    rule: 'Payda = bütünün bölündüğü toplam eş parça sayısı.',
    actionTitle: 'Paydası 4 olan portakalı oluştur', actionText: 'Önce parça sayısını seç, sonra modeli incele.',
  },
  3: {
    food: 'pizza', storyTitle: 'Pizza tabağını hazırlayalım',
    story: 'Bir pizzamız var. Onu dört eş dilime ayırıp masaya bu dilimlerden üçünü koymak istiyoruz.',
    question: 'Dört dilimin üçünü seçersek hangi kesri oluştururuz?',
    conceptTitle: 'Pay seçilenleri sayar',
    concept: 'Kesir çizgisinin üstündeki sayı paydır. Pay, eş parçalardan kaç tanesini seçtiğimizi gösterir.',
    rule: 'Pay = seçilen ya da kullanılan eş parça sayısı.',
    actionTitle: '3/4 pizza oluştur', actionText: 'Üç pizza dilimini tabağa sürükle veya dokunarak taşı.',
  },
  4: {
    food: 'pizza', storyTitle: 'Yarım, şekil değişince değişir mi?',
    story: 'Bir pizzanın yarısı ile bir çikolatanın yarısı farklı görünür. İkisinde de bütün iki eş parçaya ayrılmıştır.',
    question: 'Şekil değişse de iki eş parçadan biri yarım olmaya devam eder mi?',
    conceptTitle: 'Kesri sayı belirler',
    concept: 'Nesnenin şekli değişebilir. Toplam eş parça ve seçilen parça sayısı aynıysa kesir de aynıdır.',
    rule: 'İki eş parçadan biri, nesne ne olursa olsun 1/2’dir.',
    actionTitle: 'İki farklı yarım oluştur', actionText: 'Pizza ve çikolatada birer parça seç.',
  },
  5: {
    food: 'chocolate', storyTitle: 'Hangi tabakta daha fazla var?',
    story: 'İki aynı çikolata dört eş parçaya ayrıldı. Birinde 1 parça, diğerinde 3 parça seçili.',
    question: 'Aynı büyüklükteki bütünlerde 1/4 mü, 3/4 mü daha büyüktür?',
    conceptTitle: 'Paydalar eşitse payları karşılaştır',
    concept: 'Bütünlerin büyüklüğü ve paydaları aynıysa daha çok seçili parçası olan kesir daha büyüktür.',
    rule: 'Eş paydalı kesirlerde payı büyük olan kesir daha büyüktür.',
    actionTitle: '1/4 ile 3/4’ü karşılaştır', actionText: 'Sağdaki çikolatada üç parça seç.',
  },
}

const steps = [
  { label: 'Hikâyeyi gör', icon: Eye },
  { label: 'Kavramı anla', icon: Lightbulb },
  { label: 'Sen dene', icon: Hand },
  { label: 'Mini kontrol', icon: Trophy },
]

export function LessonPage() {
  const { lessonId } = useParams()
  return <LessonContent key={lessonId} lessonId={lessonId} />
}

function LessonContent({ lessonId }: { lessonId?: string }) {
  const lesson = getLesson(lessonId)
  const navigate = useNavigate()
  const { state, completeLesson } = useProgress()
  const systemReducedMotion = useReducedMotion()
  const reduceMotion = state.settings.reducedMotion || Boolean(systemReducedMotion)
  const [step, setStep] = useState(0)
  const [maxStep, setMaxStep] = useState(0)
  const [selected, setSelected] = useState<number[]>([])
  const [secondSelected, setSecondSelected] = useState<number[]>([])
  const [partitionChoice, setPartitionChoice] = useState(2)
  const [equalChoice, setEqualChoice] = useState<'equal' | 'unequal' | null>(null)
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizSelection, setQuizSelection] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<{ correct: boolean; text: string } | null>(null)
  const [mistakeMade, setMistakeMade] = useState(false)
  const sceneRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (step > 0) sceneRef.current?.focus()
  }, [step])

  const targetReached = useMemo(() => lesson ? (
    lesson.number === 1 ? equalChoice === 'equal'
      : lesson.number === 2 ? partitionChoice === lesson.denominator
        : lesson.number === 4 ? selected.length === 1 && secondSelected.length === 1
          : selected.length === lesson.targetNumerator
  ) : false, [lesson, selected, secondSelected, equalChoice, partitionChoice])

  if (!lesson) return <div className={`${styles.page} ${styles.notFound}`}><p className={styles.eyebrow}>Ders bulunamadı</p><h1>Bu atölye masası boş.</h1><p>Bağlantı eski veya ders kimliği geçersiz olabilir.</p><Link to="/ogren" className="button primary"><ArrowLeft size={18} /> Derslere dön</Link></div>

  const guide = guides[lesson.number]
  const toggle = (index: number) => setSelected((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index])
  const toggleSecond = (index: number) => setSecondSelected((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index])
  const goTo = (next: number) => {
    setStep(next)
    setMaxStep((current) => Math.max(current, next))
  }
  const answerQuiz = () => {
    if (quizSelection === null) return
    const question = lesson.exitQuestions[quizIndex]
    const correct = quizSelection === question.answer
    if (!correct) setMistakeMade(true)
    setFeedback({ correct, text: correct ? question.explanation : `${question.hint} Seçimini değiştirip yeniden dene.` })
  }
  const advanceQuiz = () => {
    if (quizIndex === 0) {
      setQuizIndex(1)
      setQuizSelection(null)
      setFeedback(null)
      return
    }
    completeLesson(lesson.id, !mistakeMade)
    navigate('/ogren')
  }

  return <div className={styles.page}>
    <header className={styles.header}>
      <div><p className={styles.eyebrow}>Ders {lesson.number} / 5 • {lesson.eyebrow}</p><h1>{lesson.title}</h1><p>{lesson.description}</p></div>
      <Link to="/ogren" className="button ghost"><ArrowLeft size={18} /> Ders haritası</Link>
    </header>

    <nav className={styles.stepper} aria-label="Ders adımları">
      {steps.map(({ label, icon: Icon }, index) => {
        const active = step === index
        const visited = index <= maxStep
        return <button key={label} type="button" className={`${styles.stepButton} ${active ? styles.stepActive : ''} ${visited ? styles.stepVisited : ''}`} disabled={!visited} aria-current={active ? 'step' : undefined} onClick={() => goTo(index)}><span>{index < maxStep ? <Check size={17} /> : <Icon size={17} />}</span><small>Adım {index + 1}</small><strong>{label}</strong><em>{['Hikâye', 'Kavram', 'Dene', 'Kontrol'][index]}</em></button>
      })}
    </nav>

    <motion.section
      ref={sceneRef}
      tabIndex={-1}
      key={step}
      className={styles.scene}
      initial={reduceMotion ? false : { y: 12 }}
      animate={{ y: 0 }}
      transition={{ duration: reduceMotion ? 0 : .22 }}
      aria-label={`${steps[step].label} adımı`}
    >
      {step === 0 && <StoryStep lesson={lesson} guide={guide} reduceMotion={reduceMotion} onNext={() => goTo(1)} />}
      {step === 1 && <ConceptStep lesson={lesson} guide={guide} reduceMotion={reduceMotion} onBack={() => goTo(0)} onNext={() => goTo(2)} />}
      {step === 2 && <PracticeStep lesson={lesson} guide={guide} reduceMotion={reduceMotion} selected={selected} secondSelected={secondSelected} partitionChoice={partitionChoice} equalChoice={equalChoice} targetReached={targetReached} setSelected={setSelected} toggle={toggle} toggleSecond={toggleSecond} setPartitionChoice={setPartitionChoice} setEqualChoice={setEqualChoice} onBack={() => goTo(1)} onNext={() => goTo(3)} />}
      {step === 3 && <QuizStep lesson={lesson} quizIndex={quizIndex} quizSelection={quizSelection} feedback={feedback} setQuizSelection={setQuizSelection} setFeedback={setFeedback} answerQuiz={answerQuiz} advanceQuiz={advanceQuiz} onBack={quizIndex === 0 ? () => goTo(2) : undefined} />}
    </motion.section>
  </div>
}

function StoryStep({ lesson, guide, reduceMotion, onNext }: { lesson: Lesson; guide: Guide; reduceMotion: boolean; onNext: () => void }) {
  return <div className={styles.storyGrid}>
    <div className={styles.storyCopy}>
      <span className={styles.stepKicker}><Eye size={18} /> Önce günlük hayattan bakalım</span>
      <h2>{guide.storyTitle}</h2>
      <p>{guide.story}</p>
      <div className={styles.bigQuestion}><span>Bugünkü sorumuz</span><strong>{guide.question}</strong></div>
      <button className="button primary" onClick={onNext}>Nesneyi eş parçalara böl <ArrowRight size={18} /></button>
    </div>
    <div className={styles.storyVisual}>
      <span className={styles.wholeBadge}>1 bütün</span>
      <FoodFractionModel food={guide.food} denominator={1} selected={[0]} reducedMotion={reduceMotion} label={`Bir bütün ${guide.food}.`} />
      <p>Henüz parçalara ayırmadık.</p>
      <span className={styles.lessonGoal}><Sparkles size={17} /> Hedef: {lesson.goal}</span>
    </div>
  </div>
}

function ConceptStep({ lesson, guide, reduceMotion, onBack, onNext }: { lesson: Lesson; guide: Guide; reduceMotion: boolean; onBack: () => void; onNext: () => void }) {
  const selected = Array.from({ length: lesson.targetNumerator }, (_, index) => index)
  return <div className={styles.conceptGrid}>
    <div className={styles.conceptVisual}>
      <span className={styles.visualLabel}>{lesson.denominator} eş parçaya bölündü</span>
      <FoodFractionModel food={guide.food} denominator={lesson.denominator} selected={selected} reducedMotion={reduceMotion} />
      <div className={styles.fractionReadout}><FractionLabel value={{ numerator: lesson.targetNumerator, denominator: lesson.denominator }} size="large" /><span>{lesson.denominator} eş parçanın<br /><strong>{lesson.targetNumerator} tanesi seçili</strong></span></div>
    </div>
    <div className={styles.conceptCopy}>
      <span className={styles.stepKicker}><Lightbulb size={18} /> Şimdi fikri anlayalım</span>
      <h2>{guide.conceptTitle}</h2>
      <p>{guide.concept}</p>
      <div className={styles.anatomy}>
        <div><span className={styles.anatomyNumber}>{lesson.targetNumerator}</span><p><strong>Pay</strong>Seçilen parça sayısı</p></div>
        <div><span className={styles.anatomyNumber}>{lesson.denominator}</span><p><strong>Payda</strong>Toplam eş parça sayısı</p></div>
      </div>
      <div className={styles.rule}><CheckCircle2 size={22} /><div><span>Akılda kalsın</span><strong>{guide.rule}</strong></div></div>
      <div className={styles.actions}><button className="button ghost" onClick={onBack}><ArrowLeft size={18} /> Geri</button><button className="button primary" onClick={onNext}>Şimdi ben deneyeyim <ArrowRight size={18} /></button></div>
    </div>
  </div>
}

type PracticeProps = {
  lesson: Lesson
  guide: Guide
  reduceMotion: boolean
  selected: number[]
  secondSelected: number[]
  partitionChoice: number
  equalChoice: 'equal' | 'unequal' | null
  targetReached: boolean
  setSelected: (value: number[]) => void
  toggle: (index: number) => void
  toggleSecond: (index: number) => void
  setPartitionChoice: (value: number) => void
  setEqualChoice: (value: 'equal' | 'unequal') => void
  onBack: () => void
  onNext: () => void
}

function PracticeStep({ lesson, guide, reduceMotion, selected, secondSelected, partitionChoice, equalChoice, targetReached, setSelected, toggle, toggleSecond, setPartitionChoice, setEqualChoice, onBack, onNext }: PracticeProps) {
  return <div className={styles.practice}>
    <div className={styles.practiceHeading}><span className={styles.stepKicker}><Hand size={18} /> Sıra sende</span><h2>{guide.actionTitle}</h2><p>{guide.actionText}</p></div>
    <div className={styles.activityArea}>
      {lesson.number === 1 && <div className={styles.equalChoices}>
        <button className={styles.modelChoice} aria-pressed={equalChoice === 'equal'} onClick={() => setEqualChoice('equal')}><FoodFractionModel food="cake" denominator={4} selected={[0, 1, 2, 3]} compact /><strong>Eş parçalar</strong><span>Her parça aynı büyüklükte</span></button>
        <button className={styles.modelChoice} aria-pressed={equalChoice === 'unequal'} onClick={() => setEqualChoice('unequal')}><div className={styles.unequalModel} aria-label="Farklı büyüklükte dört pasta parçası"><i /><i /><i /><i /></div><strong>Eş olmayan parçalar</strong><span>Parçaların genişlikleri farklı</span></button>
      </div>}
      {lesson.number === 2 && <div className={styles.partitionActivity}><div className={styles.numberChoices}>{[2, 3, 4].map((value) => <button key={value} aria-pressed={partitionChoice === value} onClick={() => setPartitionChoice(value)}><strong>{value}</strong><span>eş parça</span></button>)}</div><FoodFractionModel food="orange" denominator={partitionChoice} selected={Array.from({ length: partitionChoice }, (_, index) => index)} reducedMotion={reduceMotion} /><p>Bu portakalın paydası <strong>{partitionChoice}</strong>.</p></div>}
      {lesson.number === 3 && <DragFractionActivity food="pizza" denominator={4} targetNumerator={3} selected={selected} onChange={setSelected} reducedMotion={reduceMotion} />}
      {lesson.number === 4 && <div className={styles.twoModels}><div><FoodFractionModel food="pizza" denominator={2} selected={selected} onToggle={toggle} reducedMotion={reduceMotion} compact /><strong>Pizza: {selected.length}/2</strong></div><span className={styles.sameSign}>=</span><div><FoodFractionModel food="chocolate" denominator={2} selected={secondSelected} onToggle={toggleSecond} reducedMotion={reduceMotion} compact /><strong>Çikolata: {secondSelected.length}/2</strong></div></div>}
      {lesson.number === 5 && <div className={styles.compareActivity}><div><FoodFractionModel food="chocolate" denominator={4} selected={[0]} compact /><strong>1/4 hazır</strong></div><span>&lt;</span><div><FoodFractionModel food="chocolate" denominator={4} selected={selected} onToggle={toggle} reducedMotion={reduceMotion} compact /><strong>Senin modelin: {selected.length}/4</strong></div></div>}
    </div>
    <div className={`${styles.activityStatus} ${targetReached ? styles.activitySuccess : ''}`} role="status" aria-live="polite">
      {targetReached ? <><CheckCircle2 size={22} /><div><strong>Görevi tamamladın.</strong><span>{guide.rule}</span></div></> : <><Lightbulb size={22} /><div><strong>Henüz tamamlanmadı.</strong><span>{lesson.number === 1 && equalChoice === 'unequal' ? 'Dörtte birlerin aynı büyüklükte olması gerekir.' : guide.actionText}</span></div></>}
    </div>
    <div className={styles.actions}><button className="button ghost" onClick={onBack}><ArrowLeft size={18} /> Kavrama dön</button><button className="button primary" disabled={!targetReached} onClick={onNext}>Mini kontrole geç <ArrowRight size={18} /></button></div>
  </div>
}

type QuizProps = {
  lesson: Lesson
  quizIndex: number
  quizSelection: number | null
  feedback: { correct: boolean; text: string } | null
  setQuizSelection: (value: number) => void
  setFeedback: (value: { correct: boolean; text: string } | null) => void
  answerQuiz: () => void
  advanceQuiz: () => void
  onBack?: () => void
}

function QuizStep({ lesson, quizIndex, quizSelection, feedback, setQuizSelection, setFeedback, answerQuiz, advanceQuiz, onBack }: QuizProps) {
  const question = lesson.exitQuestions[quizIndex]
  return <div className={styles.quiz}>
    <div className={styles.quizTop}><span className={styles.stepKicker}><Trophy size={18} /> Mini kontrol</span><span>Soru {quizIndex + 1} / 2</span></div>
    <h2>{question.prompt}</h2>
    <p>Doğru cevabı seç. Yanlış seçersen ipucuyla yeniden deneyebilirsin.</p>
    <div className={styles.quizOptions}>{question.options.map((option, index) => <button key={option} aria-pressed={quizSelection === index} onClick={() => { if (!feedback?.correct) { setQuizSelection(index); setFeedback(null) } }}><span>{String.fromCharCode(65 + index)}</span><strong>{option}</strong>{quizSelection === index && <Check size={19} />}</button>)}</div>
    {feedback && <div className={`${styles.quizFeedback} ${feedback.correct ? styles.quizSuccess : ''}`} role="status" aria-live="polite"><strong>{feedback.correct ? 'Doğru düşündün.' : 'Bir kez daha bakalım.'}</strong><span>{feedback.text}</span></div>}
    <div className={styles.actions}>{onBack && <button className="button ghost" onClick={onBack}><ArrowLeft size={18} /> Etkinliğe dön</button>}{!feedback?.correct ? <button className="button primary" disabled={quizSelection === null} onClick={answerQuiz}>Cevabımı kontrol et</button> : <button className="button primary" onClick={advanceQuiz}>{quizIndex === 0 ? 'İkinci soruya geç' : 'Dersi tamamla'} <ArrowRight size={18} /></button>}</div>
  </div>
}
