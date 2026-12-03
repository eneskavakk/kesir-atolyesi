import { ArrowRight } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { QuestionRunner } from '../components/QuestionRunner'
import type { GradeLevel } from '../content/curriculum'
import { getQuestionBankByGrade } from '../content/questions'
import type { QuestionType } from '../features/fractions/types'
import styles from './Pages.module.css'

const typeLabels: Record<QuestionType, string> = { build: 'Kesri oluştur', identify: 'Modeli oku', compare: 'Karşılaştır' }

export function PracticePage() {
  const [grade, setGrade] = useState<GradeLevel>(3)
  const [type, setType] = useState<QuestionType>('build')
  const [index, setIndex] = useState(0)
  const [completed, setCompleted] = useState(0)

  const bank = useMemo(() => getQuestionBankByGrade(grade), [grade])
  const questions = useMemo(() => bank.filter((question) => question.type === type), [bank, type])
  const question = questions[index % questions.length]

  const changeGrade = (nextGrade: GradeLevel) => {
    setGrade(nextGrade)
    setIndex(0)
  }

  const changeType = (next: QuestionType) => {
    setType(next)
    setIndex(0)
  }

  return (
    <div className={`${styles.page} ${styles.narrow}`}>
      <p className={styles.eyebrow}>Hata yapmak serbest</p>
      <h1 className={styles.pageTitle}>Alıştırma masası</h1>
      <p className={styles.lead}>Sınıfını ve görev türünü seç. Her cevapta nedenini gör, istersen çözümü incele.</p>

      <div className={styles.toolbar}>
        <div className={styles.typeTabs} role="group" aria-label="Alıştırma sınıf seviyesi">
          {([3, 4, 5] as const).map((g) => (
            <button key={g} type="button" aria-pressed={grade === g} className={styles.segment} onClick={() => changeGrade(g)}>
              {g}. Sınıf
            </button>
          ))}
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.typeTabs} role="tablist" aria-label="Alıştırma türü">
          {(Object.keys(typeLabels) as QuestionType[]).map((value) => (
            <button
              role="tab"
              aria-selected={type === value}
              className={styles.segment}
              onClick={() => changeType(value)}
              key={value}
            >
              {typeLabels[value]}
            </button>
          ))}
        </div>
        <strong>{completed} soru tamamlandı</strong>
      </div>

      <QuestionRunner
        key={question.id}
        question={question}
        onComplete={() => {
          setCompleted((value) => value + 1)
          setIndex((value) => value + 1)
        }}
      />

      <div className={styles.panel} style={{ marginTop: '1rem' }}>
        <p className={styles.eyebrow}>Kendini dene</p>
        <h2>10 soruluk mini değerlendirmeye geç</h2>
        <p>Üç görev türünü de ilk cevabına göre puanlar; süre sınırı yoktur.</p>
        <Link className="button secondary" to="/degerlendirme">
          Değerlendirmeyi aç <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  )
}
