import { ArrowRight, BookOpen, CheckCircle2, Clock3, Sparkles } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import { useProgress } from '../app/ProgressContext'
import { getCourseByGrade, type GradeLevel } from '../content/curriculum'
import { courseSources } from '../content/grade3'
import { CourseVisual } from '../features/course/CourseVisual'
import { selectedPieces } from '../features/course/math'
import styles from '../features/course/Course.module.css'

export function LearnPage() {
  const { state } = useProgress()
  const [params, setParams] = useSearchParams()
  const grade: GradeLevel = params.get('sinif') === '4' ? 4 : params.get('sinif') === '5' ? 5 : 3
  const course = getCourseByGrade(grade)
  const coreTotal = course.coreLessons.length
  const completed = course.coreLessons.filter((lesson) => state.completedLessons.includes(lesson.id)).length
  const next = course.coreLessons.find((lesson) => !state.completedLessons.includes(lesson.id)) ?? course.coreLessons[0]
  const hasBonusSection = grade === 3 || grade === 5

  return (
    <div className={styles.page}>
      <header className={styles.mapHeader}>
        <p className={styles.eyebrow}>Kesir Atölyesi · Ders anlatımı</p>
        <h1>
          Parça parça öğren,
          <br />
          <em>bütünü keşfet.</em>
        </h1>
        <p>Sınıfını seç. Gör, tahmin et, dene ve kendi hızında öğren.</p>
      </header>

      <nav className={styles.gradeTabs} aria-label="Sınıf seçimi">
        {([3, 4, 5] as const).map((value) => {
          const info = getCourseByGrade(value)
          const doneCount = info.coreLessons.filter((item) => state.completedLessons.includes(item.id)).length
          return (
            <button
              key={value}
              aria-pressed={grade === value}
              onClick={() => setParams({ sinif: String(value) })}
            >
              <strong>{value}. sınıf</strong>
              <span>
                Keşfe hazır · {doneCount}/{info.coreLessons.length}
              </span>
            </button>
          )
        })}
      </nav>

      <section className={styles.courseHero} aria-labelledby="course-title">
        <div>
          <span className={styles.badge}>
            <BookOpen size={16} /> {course.badge}
          </span>
          <h2 id="course-title">{course.title}</h2>
          <p>{course.heroSummary}</p>
          <div className={styles.meta}>
            <span>{course.sections.length} ana başlık</span>
            <span>
              {hasBonusSection ? `${coreTotal} ders + ${course.lessons.length - coreTotal} ek keşif` : `${course.lessons.length} ders`}
            </span>
            <span>Süre sınırı yok</span>
          </div>
          <Link className="button primary" to={course.pathFor(next.id)}>
            {completed === coreTotal ? 'Yeniden keşfet' : completed ? 'Sıradaki derse geç' : 'İlk keşfe başla'}
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className={styles.heroModel}>
          {grade === 3 && (
            <>
              <CourseVisual denominator={4} selected={selectedPieces(3)} visual="circle" />
              <span className={styles.heroNote}>4 eş parçanın 3’ü = dörtte üç</span>
            </>
          )}
          {grade === 4 && (
            <>
              <CourseVisual denominator={4} selected={selectedPieces(7)} visual="multi-whole" wholes={2} />
              <span className={styles.heroNote}>7/4 = 1 tam 3/4 (Bileşik ve tam sayılı)</span>
            </>
          )}
          {grade === 5 && (
            <>
              <CourseVisual
                denominator={6}
                selected={selectedPieces(4)}
                visual="equivalence"
                secondaryNumerator={2}
                secondaryDenominator={3}
              />
              <span className={styles.heroNote}>2/3 = 4/6 · Denk kesir ve yüzde köprüsü</span>
            </>
          )}
        </div>
      </section>

      <div className={styles.progressRow}>
        <div>
          <strong>Öğrenme haritan</strong>
          <span>
            {completed === coreTotal
              ? `${grade}. sınıf ana derslerinin hepsini tamamladın!`
              : 'Her derste iki soruyu çöz, ilerlemeni gör.'}
          </span>
        </div>
        <span>
          {completed} / {coreTotal} ders
        </span>
        <progress aria-label={`${grade}. sınıf ana ders ilerlemesi`} value={completed} max={coreTotal} />
      </div>

      {course.sections.map((section, sectionIndex) => {
        const isBonus = hasBonusSection && sectionIndex === 3
        const sectionLessons = course.lessons.filter((lesson) => lesson.section === sectionIndex)
        return (
          <section className={styles.topicSection} key={section.title} aria-labelledby={`section-${grade}-${sectionIndex}`}>
            <div className={styles.topicHeader}>
              <span className={styles.sectionNumber}>{isBonus ? <Sparkles size={23} /> : `0${sectionIndex + 1}`}</span>
              <div>
                <h2 id={`section-${grade}-${sectionIndex}`}>{section.title}</h2>
                <p>
                  {section.description}
                  {section.pages && (
                    <span> · {grade === 3 ? `Kitap s. ${section.pages}` : section.pages}</span>
                  )}
                </p>
              </div>
            </div>
            <div className={styles.lessonGrid}>
              {sectionLessons.map((lesson) => {
                const done = state.completedLessons.includes(lesson.id)
                const number = course.lessons.indexOf(lesson) + 1
                return (
                  <Link key={lesson.id} to={course.pathFor(lesson.id)} className={styles.lessonCard}>
                    <div className={styles.cardTop}>
                      <span>{isBonus ? 'Ek çalışma' : `Keşif ${String(number).padStart(2, '0')}`}</span>
                      <span>
                        {done ? (
                          <>
                            <CheckCircle2 size={16} /> Tamamlandı
                          </>
                        ) : (
                          <>
                            <Clock3 size={15} /> {lesson.minutes} dk
                          </>
                        )}
                      </span>
                    </div>
                    <h3>{lesson.title}</h3>
                    <p>{lesson.description}</p>
                    <span className={styles.cardLink}>
                      {done ? 'Tekrar keşfet' : 'Dersi aç'}
                      <ArrowRight size={20} />
                    </span>
                  </Link>
                )
              })}
            </div>
          </section>
        )
      })}

      <details className={styles.sources}>
        <summary>
          <BookOpen size={18} /> Öğretmen ve veliler için: içerik kaynakları
        </summary>
        {course.sourceNotes.map((note) => (
          <p key={note}>{note}</p>
        ))}
        <p>
          <a href={course.sourceLink.url} target="_blank" rel="noreferrer">
            {course.sourceLink.label}
          </a>
        </p>
        {grade === 3 && (
          <p>
            <a href={courseSources.supplement} target="_blank" rel="noreferrer">
              MEB: 2019–2020 ikinci dönem öğretim programı
            </a>{' '}
            — bir çokluğun birim kesri için tarihli ek kaynak. Ek keşif, ana kitap kapsamından ayrı gösterilir.
          </p>
        )}
        <p>Bu uygulama MEB tarafından hazırlanmış veya onaylanmış resmî bir ürün değildir; öğretim programlarıyla uyumlu özgün bir eğitim aracıdır.</p>
      </details>
    </div>
  )
}
