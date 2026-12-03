import { ArrowRight, ClipboardCheck } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { useProgress } from '../app/ProgressContext'
import { QuestionRunner } from '../components/QuestionRunner'
import type { GradeLevel } from '../content/curriculum'
import { allQuestionBank, createAssessmentQuestions } from '../content/questions'
import type { AnswerRecord } from '../features/fractions/types'
import styles from './Pages.module.css'

export function AssessmentPage() {
  const { state, setAssessment, finishAssessment } = useProgress()
  const [grade, setGrade] = useState<GradeLevel>(3)
  const navigate = useNavigate()
  const session = state.assessment
  const questionMap = useMemo(() => new Map(allQuestionBank.map((question) => [question.id, question])), [])

  const start = () =>
    setAssessment({
      questionIds: createAssessmentQuestions(grade).map((question) => question.id),
      currentIndex: 0,
      records: [],
      completed: false,
    })

  if (!session) {
    return (
      <div className={`${styles.page} ${styles.narrow}`}>
        <div className={styles.panel}>
          <ClipboardCheck size={44} />
          <p className={styles.eyebrow}>Mini değerlendirme</p>
          <h1 className={styles.pageTitle}>Hazır mısın?</h1>
          <p className={styles.lead}>
            10 kısa soru var: 4 kesir oluşturma, 3 model okuma ve 3 karşılaştırma. Süre sınırı yok. Yanlış cevaptan sonra yeniden
            deneyebilirsin; sonuçta ilk cevabın gösterilir.
          </p>
          <div className={styles.toolbar} style={{ justifyContent: 'center' }}>
            <div className={styles.typeTabs} role="group" aria-label="Değerlendirme sınıf seviyesi">
              {([3, 4, 5] as const).map((g) => (
                <button key={g} type="button" aria-pressed={grade === g} className={styles.segment} onClick={() => setGrade(g)}>
                  {g}. Sınıf
                </button>
              ))}
            </div>
          </div>
          <button className="button primary" onClick={start}>
            10 soruya başla <ArrowRight size={18} />
          </button>
        </div>
      </div>
    )
  }

  const question = questionMap.get(session.questionIds[session.currentIndex])
  if (!question) {
    return (
      <div className={`${styles.page} ${styles.narrow}`}>
        <div className={styles.feedback}>Soru oturumu okunamadı. Yeni bir değerlendirme başlatabilirsin.</div>
        <button className="button primary" onClick={start}>
          Yeniden başlat
        </button>
      </div>
    )
  }

  const completeQuestion = (record: AnswerRecord) => {
    const nextRecords = session.records.some((item) => item.questionId === record.questionId)
      ? session.records
      : [...session.records, record]
    const last = session.currentIndex === session.questionIds.length - 1
    if (last) {
      finishAssessment({ ...session, records: nextRecords, completed: true })
      navigate('/sonuc')
    } else {
      setAssessment({ ...session, records: nextRecords, currentIndex: session.currentIndex + 1 })
    }
  }

  const progress = ((session.currentIndex + 1) / session.questionIds.length) * 100
  return (
    <div className={`${styles.page} ${styles.narrow}`}>
      <div className={styles.assessmentTop}>
        <strong>Soru {session.currentIndex + 1} / 10</strong>
        <div className={styles.assessmentDots} aria-label={`Değerlendirme ilerlemesi yüzde ${progress}`}>
          {Array.from({ length: 10 }, (_, index) => (
            <span key={index} className={index <= session.currentIndex ? styles.assessmentDotActive : ''} />
          ))}
        </div>
      </div>
      <QuestionRunner
        key={question.id}
        question={question}
        onComplete={completeQuestion}
        actionLabel={session.currentIndex === 9 ? 'Sonucu gör' : 'Sonraki soru'}
      />
    </div>
  )
}
