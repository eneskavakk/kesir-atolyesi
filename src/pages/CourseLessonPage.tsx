import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Lightbulb, RotateCcw, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useProgress } from '../app/ProgressContext'
import { getCourseBySlug, type GradeCourseInfo } from '../content/curriculum'
import type { CourseLesson } from '../content/grade3'
import type { ExitQuestion } from '../content/lessons'
import { CourseVisual } from '../features/course/CourseVisual'
import { selectedPieces } from '../features/course/math'
import { ScenePlayer } from '../features/course/ScenePlayer'
import styles from '../features/course/Course.module.css'

const steps = ['Tahmin et', 'Keşfet', 'Örneği çöz', 'Sen dene', 'Mini kontrol']

export function CourseLessonPage() {
  const { gradeSlug, topicId } = useParams()
  const course = getCourseBySlug(gradeSlug)
  const lesson = course?.lessons.find((item) => item.id === topicId)
  if (!course || !lesson) {
    return (
      <div className={styles.page}>
        <h1>Bu ders bulunamadı.</h1>
        <Link to="/ogren" className="button primary">
          Derslere dön
        </Link>
      </div>
    )
  }
  return <CourseLessonContent key={lesson.id} course={course} lesson={lesson} />
}

function ChoiceQuestion({
  question,
  onCorrect,
  onWrong,
  prediction = false,
}: {
  question: ExitQuestion
  onCorrect: () => void
  onWrong?: () => void
  prediction?: boolean
}) {
  const [selection, setSelection] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<'correct' | 'retry' | null>(null)
  const [answered, setAnswered] = useState(false)

  const check = () => {
    if (selection === null || feedback === 'correct') return
    const correct = selection === question.answer
    setAnswered(true)
    setFeedback(correct ? 'correct' : 'retry')
    if (!correct) onWrong?.()
  }

  return (
    <div className={styles.question}>
      <h2>{question.prompt}</h2>
      <p>
        {prediction
          ? 'Önce bir tahminde bulun. Sonra model üzerinde birlikte inceleyelim.'
          : 'Cevabını seç ve kontrol et. İpucuyla yeniden deneyebilirsin.'}
      </p>
      <div className={styles.options}>
        {question.options.map((option, i) => (
          <button
            key={option}
            aria-pressed={selection === i}
            disabled={feedback === 'correct'}
            onClick={() => {
              setSelection(i)
              setFeedback(null)
            }}
          >
            <span>{String.fromCharCode(65 + i)}</span>
            {option}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {feedback && (
          <p className={`${styles.feedback} ${feedback === 'correct' ? styles.correct : ''}`}>
            {feedback === 'correct'
              ? `Doğru! ${question.explanation}`
              : `${question.hint} ${prediction ? 'Bu fikri birazdan birlikte göreceğiz.' : 'Seçimini değiştirip yeniden dene.'}`}
          </p>
        )}
      </div>
      <div className={styles.actions}>
        {feedback !== 'correct' && (
          <button className="button primary" disabled={selection === null} onClick={check}>
            Cevabımı kontrol et
          </button>
        )}
        {(feedback === 'correct' || (prediction && answered)) && (
          <button className="button primary" onClick={onCorrect}>
            {prediction ? 'Şimdi keşfedelim' : 'Devam et'}
            <ArrowRight size={18} />
          </button>
        )}
      </div>
    </div>
  )
}

function CourseLessonContent({ course, lesson }: { course: GradeCourseInfo; lesson: CourseLesson }) {
  const { completeLesson } = useProgress()
  const [step, setStep] = useState(0)
  const [maxStep, setMaxStep] = useState(0)
  const [selected, setSelected] = useState<number[]>([])
  const [activityChecked, setActivityChecked] = useState(false)
  const [quiz, setQuiz] = useState(0)
  const [mistake, setMistake] = useState(false)
  const [finished, setFinished] = useState(false)
  const focusRef = useRef<HTMLDivElement>(null)
  const number = course.lessons.indexOf(lesson) + 1
  const next = course.lessons[number]
  const coreTotal = course.coreLessons.length
  const hasBonusSection = course.grade === 3 || course.grade === 5
  const isBonus = hasBonusSection && lesson.section === 3
  const reached = selected.length === lesson.activity.numerator

  useEffect(() => {
    focusRef.current?.focus()
  }, [step, quiz, finished])

  const go = (value: number) => {
    setStep(value)
    setMaxStep((previous) => Math.max(previous, value))
  }

  const toggle = (i: number) => {
    setActivityChecked(false)
    setSelected((current) =>
      lesson.activity.visual === 'line'
        ? selectedPieces(i)
        : current.includes(i)
          ? current.filter((v) => v !== i)
          : [...current, i],
    )
  }

  const batchSelect = (nextSelection: number[]) => {
    setActivityChecked(false)
    setSelected(nextSelection)
  }

  const finishQuestion = () => {
    if (quiz === 0) setQuiz(1)
    else {
      completeLesson(lesson.id, !mistake)
      setFinished(true)
    }
  }

  return (
    <div className={styles.page}>
      <Link className={styles.back} to={`/ogren?sinif=${course.grade}`}>
        <ArrowLeft size={18} /> {course.grade}. sınıf dersleri
      </Link>
      <header className={styles.lessonHeader}>
        <p className={styles.eyebrow}>
          {isBonus ? 'Ek keşif' : `${course.grade}. sınıf · Ders ${number} / ${coreTotal}`} · {lesson.minutes} dakika
        </p>
        <h1>{lesson.title}</h1>
        <p>{course.sections[lesson.section].title}</p>
        <span className={styles.bookLabel}>
          <BookOpen size={16} />
          {lesson.pages
            ? course.grade === 3
              ? `Kitap s. ${lesson.pages}`
              : `Kazanım: ${lesson.pages}`
            : 'MEB 2019–2020 kaynağından ek çalışma'}
        </span>
      </header>

      <nav className={styles.stepper} aria-label="Ders adımları">
        {steps.map((label, i) => (
          <button
            key={label}
            disabled={i > maxStep || finished}
            onClick={() => go(i)}
            aria-current={i === step ? 'step' : undefined}
          >
            <span>{i + 1}</span>
            {label}
          </button>
        ))}
      </nav>

      <div ref={focusRef} tabIndex={-1} className={styles.lessonBody}>
        {finished ? (
          <section className={styles.completion}>
            <CheckCircle2 size={52} />
            <p className={styles.eyebrow}>İki soruyu da çözdün</p>
            <h2>Bu keşfi tamamladın!</h2>
            <p>{lesson.memory}</p>
            <aside className={styles.proofSummary}>
              <strong>
                <Sparkles size={17} /> Kendi cümlenle anlat — Kanıt özeti
              </strong>
              <p>{lesson.memory}</p>
              <small>Dikkat notu: {lesson.misconception}</small>
            </aside>
            <div className={styles.actions}>
              {next && (
                <Link to={course.pathFor(next.id)} className="button primary">
                  {hasBonusSection && next.section === 3 ? 'Ek keşfe geç' : 'Sonraki ders'}
                  <ArrowRight size={18} />
                </Link>
              )}
              <Link to={`/ogren?sinif=${course.grade}`} className="button ghost">
                Ders haritasına dön
              </Link>
            </div>
          </section>
        ) : step === 0 ? (
          <ChoiceQuestion question={lesson.prediction} prediction onCorrect={() => go(1)} />
        ) : step === 1 ? (
          <>
            <ScenePlayer frames={lesson.frames} />
            {lesson.contrast && (
              <section className={styles.contrast}>
                <h3>{lesson.contrast.title}</h3>
                <div>
                  {[true, false].map((equal) => (
                    <figure key={String(equal)}>
                      <svg viewBox="0 0 300 90" role="img" aria-label={equal ? lesson.contrast!.equal : lesson.contrast!.unequal}>
                        {(equal ? [0, 75, 150, 225, 300] : [0, 35, 150, 205, 300]).slice(0, 4).map((x, i, positions) => (
                          <rect
                            key={i}
                            x={x}
                            y="5"
                            width={(positions[i + 1] ?? 300) - x}
                            height="80"
                            fill={i === 0 ? '#1d5bd6' : '#f3efe4'}
                            stroke="#0f2439"
                            strokeWidth="2"
                          />
                        ))}
                      </svg>
                      <figcaption>{equal ? lesson.contrast!.equal : lesson.contrast!.unequal}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}
            <div className={styles.memory}>
              <Lightbulb size={24} />
              <div>
                <strong>Akılda kalsın</strong>
                <p>{lesson.memory}</p>
              </div>
            </div>
            <div className={styles.actions}>
              <button className="button primary" onClick={() => go(2)}>
                Çözümlü örneğe geç <ArrowRight size={18} />
              </button>
            </div>
          </>
        ) : step === 2 ? (
          <>
            <div className={styles.example}>
              <div>
                <p className={styles.eyebrow}>Adım adım çözelim</p>
                <h2>{lesson.example.title}</h2>
                <ol>
                  {lesson.example.steps.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ol>
              </div>
              <CourseVisual {...lesson.example.frame} selected={selectedPieces(lesson.example.frame.numerator)} />
            </div>
            <aside className={styles.memory}>
              <Lightbulb size={24} />
              <div>
                <strong>Küçük bir ayrıntı, büyük bir fark</strong>
                <p>{lesson.misconception}</p>
              </div>
            </aside>
            <div className={styles.actions}>
              <button className="button primary" onClick={() => go(3)}>
                Şimdi ben deneyeyim <ArrowRight size={18} />
              </button>
            </div>
          </>
        ) : step === 3 ? (
          <section className={styles.activity}>
            <p className={styles.eyebrow}>Sıra sende</p>
            <h2>{lesson.activity.prompt}</h2>
            <p>
              {lesson.activity.visual === 'line'
                ? 'Modelin altındaki nokta düğmelerinden birini seç.'
                : 'Modelin üzerindeki parçaları veya altındaki düğmeleri kullanarak seç. Seçili parçaya tekrar basarak geri alabilirsin.'}
            </p>
            <CourseVisual {...lesson.activity} selected={selected} onToggle={toggle} onBatchSelect={batchSelect} />
            <div role="status">
              {activityChecked && (
                <p className={`${styles.feedback} ${reached ? styles.correct : ''}`}>
                  {reached ? `Modelin doğru! ${lesson.memory}` : `Birlikte tekrar düşünelim. ${lesson.activity.hint}`}
                </p>
              )}
            </div>
            <div className={styles.actions}>
              <button
                className="button ghost"
                onClick={() => {
                  setSelected([])
                  setActivityChecked(false)
                }}
              >
                <RotateCcw size={17} /> Temizle
              </button>
              <button className="button secondary" onClick={() => setActivityChecked(true)}>
                Modelimi kontrol et
              </button>
              <button className="button primary" disabled={!reached || !activityChecked} onClick={() => go(4)}>
                Mini kontrole geç <ArrowRight size={18} />
              </button>
            </div>
          </section>
        ) : (
          <>
            <p className={styles.eyebrow}>Mini kontrol · Soru {quiz + 1} / 2</p>
            <ChoiceQuestion key={quiz} question={lesson.questions[quiz]} onCorrect={finishQuestion} onWrong={() => setMistake(true)} />
          </>
        )}
      </div>

      <p className={styles.sourceNote}>
        {course.grade === 3
          ? lesson.pages
            ? `Kaynak: MEB Matematik 3. Sınıf, 1. Kitap (2026), s. ${lesson.pages}. Kitaptaki kavramlar ve örnek durumlar etkileşimli anlatıma uyarlandı.`
            : 'Ek çalışma: MEB 2019–2020 3. sınıf öğretim programı M.3.1.6.5. Bu konu, paylaşılan 2026 kitabının üç ana kesir başlığına ek olarak sunulur.'
          : `${course.sourceNotes[0]} Konular ve SVG modelleri özgün etkileşimli anlatıma uyarlanmıştır.`}
      </p>
    </div>
  )
}
