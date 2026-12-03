import { ArrowRight, BookOpen, CheckCircle2, Clock3, Compass, Sparkles } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import { useProgress } from '../app/ProgressContext'
import { getCourseByGrade, type GradeLevel } from '../content/curriculum'
import { courseSources, type CourseFrame } from '../content/grade3'
import { CourseVisual } from '../features/course/CourseVisual'
import { selectedPieces } from '../features/course/math'
import styles from '../features/course/Course.module.css'

const gradeIslands: Record<GradeLevel, { img: string; realm: string }> = {
  3: { img: '/assets/island-grade3.jpg', realm: 'Paylaşım Fırını Adası' },
  4: { img: '/assets/island-grade4.svg', realm: 'Mimarın Ölçü Köprüsü' },
  5: { img: '/assets/island-grade5.jpg', realm: 'Yüzde Gözlemevi' },
}

function StationMiniGlyph({ frame }: { frame: CourseFrame }) {
  const d = Math.max(1, Math.min(12, frame.denominator === 100 ? 10 : frame.denominator))
  const n = Math.min(d, frame.denominator === 100 ? Math.max(1, Math.round(frame.numerator / 10)) : frame.numerator)
  if (frame.visual === 'line') {
    return (
      <svg viewBox="0 0 56 36" className={styles.stationGlyph} aria-hidden="true">
        <line x1="6" y1="22" x2="50" y2="22" stroke="#0f2439" strokeWidth="2.5" />
        <line x1="6" y1="22" x2={6 + (44 * Math.min(n, d)) / d} y2="22" stroke="#e85d2a" strokeWidth="5" strokeLinecap="round" />
        <circle cx={6 + (44 * Math.min(n, d)) / d} cy="22" r="4.5" fill="#1d5bd6" stroke="white" strokeWidth="1.5" />
      </svg>
    )
  }
  if (frame.visual === 'multi-whole') {
    return (
      <svg viewBox="0 0 56 36" className={styles.stationGlyph} aria-hidden="true">
        <circle cx="17" cy="18" r="11" fill="#138a63" stroke="#0f2439" strokeWidth="1.8" />
        <circle cx="39" cy="18" r="11" fill="#f3ede0" stroke="#0f2439" strokeWidth="1.8" />
        <path d="M 39 18 L 39 7 A 11 11 0 0 1 50 18 Z" fill="#1d5bd6" stroke="#0f2439" strokeWidth="1.5" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 56 36" className={styles.stationGlyph} aria-hidden="true">
      {Array.from({ length: Math.min(6, d) }, (_, idx) => {
        const count = Math.min(6, d)
        const w = 44 / count
        const active = idx < Math.min(count, Math.max(1, n))
        return (
          <rect
            key={idx}
            x={6 + idx * w + 0.6}
            y="9"
            width={Math.max(3, w - 1.2)}
            height="18"
            rx="3"
            fill={active ? '#1d5bd6' : '#efe9dc'}
            stroke="#0f2439"
            strokeWidth="1.4"
          />
        )
      })}
    </svg>
  )
}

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
        <h1>
          Parça parça öğren,
          <br />
          <em>bütünü keşfet.</em>
        </h1>
        <p>Keşif adanı seç; tahmin et, ahşap ve seramik modellerle dene, kendi hızında ustalaş.</p>
      </header>

      <nav className={styles.gradeTabs} aria-label="Sınıf seçimi">
        {([3, 4, 5] as const).map((value) => {
          const info = getCourseByGrade(value)
          const doneCount = info.coreLessons.filter((item) => state.completedLessons.includes(item.id)).length
          return (
            <button key={value} aria-pressed={grade === value} onClick={() => setParams({ sinif: String(value) })}>
              <img src={gradeIslands[value].img} alt="" aria-hidden="true" className={styles.tabIslandThumb} />
              <div>
                <strong>{value}. sınıf</strong>
                <span>
                  Keşfe hazır · {doneCount}/{info.coreLessons.length}
                </span>
              </div>
            </button>
          )
        })}
      </nav>

      <section className={styles.courseHeroShell} aria-labelledby="course-title">
        <div className={styles.courseHero}>
          <div>
            <span className={styles.badge}>
              <Compass size={16} /> {gradeIslands[grade].realm} · {course.badge}
            </span>
            <h2 id="course-title">{course.title}</h2>
            <p>{course.heroSummary}</p>
            <div className={styles.meta}>
              <span>{course.sections.length} ana bölge</span>
              <span>
                {hasBonusSection ? `${coreTotal} ders + ${course.lessons.length - coreTotal} ek keşif` : `${course.lessons.length} ders`}
              </span>
              <span>Süre baskısı yok</span>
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
        </div>
      </section>

      <div className={styles.progressRow}>
        <div>
          <strong>Keşif rotası ilerlemesi</strong>
          <span>
            {completed === coreTotal
              ? `${grade}. sınıf ana derslerinin hepsini tamamladın!`
              : 'Her istasyonda iki kontrol sorusunu çözerek yolu aydınlat.'}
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
              <span className={styles.sectionNumber}>{isBonus ? <Sparkles size={22} /> : `0${sectionIndex + 1}`}</span>
              <div>
                <h2 id={`section-${grade}-${sectionIndex}`}>{section.title}</h2>
                <p>
                  {section.description}
                  {section.pages && <span> · {grade === 3 ? `Kitap s. ${section.pages}` : section.pages}</span>}
                </p>
              </div>
            </div>

            <div className={styles.trailContainer}>
              {sectionLessons.map((lesson, idx) => {
                const done = state.completedLessons.includes(lesson.id)
                const number = course.lessons.indexOf(lesson) + 1
                const offsetClass = idx % 2 === 1 ? styles.stationOffset : ''
                return (
                  <Link
                    key={lesson.id}
                    to={course.pathFor(lesson.id)}
                    className={`${styles.lessonCard} ${done ? styles.lessonDone : ''} ${offsetClass}`}
                  >
                    <div className={styles.cardTop}>
                      <span className={styles.stationIndex}>
                        {isBonus ? 'Ek çalışma' : `Keşif ${String(number).padStart(2, '0')}`}
                      </span>
                      <span className={done ? styles.donePill : styles.timePill}>
                        {done ? (
                          <>
                            <CheckCircle2 size={15} /> Tamamlandı
                          </>
                        ) : (
                          <>
                            <Clock3 size={14} /> {lesson.minutes} dk
                          </>
                        )}
                      </span>
                    </div>

                    <div className={styles.stationBody}>
                      <StationMiniGlyph frame={lesson.example.frame} />
                      <div>
                        <h3>{lesson.title}</h3>
                        <p>{lesson.description}</p>
                      </div>
                    </div>

                    <span className={styles.cardLink}>
                      {done ? 'Tekrar keşfet' : 'İstasyonu aç'}
                      <ArrowRight size={19} />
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
        <p>
          Bu uygulama MEB tarafından hazırlanmış veya onaylanmış resmî bir ürün değildir; öğretim programlarıyla uyumlu özgün bir eğitim
          aracıdır.
        </p>
      </details>
    </div>
  )
}
