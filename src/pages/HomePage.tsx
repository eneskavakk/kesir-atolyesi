import { ArrowRight, BookOpen, CheckCircle2, CircleEqual, Medal, PanelsTopLeft, Scale, Sparkles, Star } from 'lucide-react'
import { Link } from 'react-router'
import { useProgress } from '../app/ProgressContext'
import { FoodFractionModel, type FoodKind } from '../components/FoodFractionModel'
import { getCourseByGrade } from '../content/curriculum'
import { coreGrade3Lessons, grade3Path } from '../content/grade3'
import styles from './Pages.module.css'

const objectGallery: Array<{ food: FoodKind; title: string; fraction: string; selected: number[]; note: string }> = [
  { food: 'pizza', title: 'Pizza paylaş', fraction: '3/4', selected: [0, 1, 2], note: 'Dilimleri tabağa taşı' },
  { food: 'cake', title: 'Pastayı böl', fraction: '2/4', selected: [0, 1], note: 'Eş parçaları fark et' },
  { food: 'orange', title: 'Portakalı say', fraction: '1/4', selected: [0], note: 'Paydayı keşfet' },
  { food: 'chocolate', title: 'Çikolatayı karşılaştır', fraction: '3/4', selected: [0, 1, 2], note: 'Hangisi daha fazla?' },
]

export function HomePage() {
  const { state } = useProgress()
  const completedCount = coreGrade3Lessons.filter((lesson) => state.completedLessons.includes(lesson.id)).length
  const nextLesson = coreGrade3Lessons.find((lesson) => !state.completedLessons.includes(lesson.id)) ?? coreGrade3Lessons[0]
  const assessmentStars = state.lastResult?.records.filter((record) => record.firstAttemptCorrect).length ?? 0
  const stars = state.completedLessons.length * 3 + assessmentStars + state.comparisonBest
  const level = Math.min(5, Math.floor(completedCount / 2) + 1)
  const levelProgress = completedCount === 9 ? 100 : ((completedCount % 2) / 2) * 100
  return <div className={styles.page}>
    <section className={styles.hero}>
      <div>
        <p className={styles.eyebrow}>3. sınıf • Animasyonlu kesir dersleri</p>
        <h1 className={styles.title}>Kesirleri<br /><em>keşfet!</em></h1>
        <p className={styles.lead}>Pizzayı paylaş, pastayı böl, portakal dilimlerini say. Kesirleri gerçek nesnelerle gör, sürükle ve kendi cümlelerinle anlat.</p>
        <div className={styles.heroActions}>
          <Link className="button primary" to={completedCount ? grade3Path(nextLesson.id) : "/ogren"}>{completedCount ? 'Sıradaki derse devam et' : 'Öğrenmeye başla'} <ArrowRight size={20} /></Link>
          <Link className="button secondary" to="/laboratuvar">Serbestçe dene</Link>
        </div>
      </div>
      <div className={styles.heroArt}>
        <div className={`${styles.annotation} ${styles.annotationTop}`}>3 pizza dilimi</div>
        <img className={styles.heroMascot} src="/assets/mascot-girl-fraction.png" alt="Dört eş parçanın üçünü gösteren kesir modelini tutan öğrenci" />
        <div className={`${styles.annotation} ${styles.annotationBottom}`}>Bu kesir 3/4</div>
      </div>
    </section>
    <section className={styles.objectSection} aria-labelledby="object-title">
      <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Dokun, sürükle, paylaş</p><h2 id="object-title">Günlük nesnelerle kesirler</h2></div><Link to="/laboratuvar" className={styles.textLink}>Kesir mutfağını aç <ArrowRight size={18} /></Link></div>
      <div className={styles.objectRail}>{objectGallery.map((item, index) => <article className={styles.objectCard} key={item.food}><div className={styles.objectCardTop}><span>{item.fraction}</span><small>{item.note}</small></div><FoodFractionModel food={item.food} denominator={4} selected={item.selected} compact /><h3>{item.title}</h3>{index === 0 && <span className={styles.dragFlag}>Sürükle-bırak etkinliği</span>}</article>)}</div>
    </section>
    <section className={styles.section}>
      <div className={styles.sectionHeading}><h2>Kesirleri üç yoldan keşfet</h2><p>Nesneyi gör, parçaları seç ve iki kesri yan yana karşılaştır.</p></div>
      <div className={styles.steps}>
        <article className={styles.step}><span className={styles.stepNumber}><CircleEqual size={20} /></span><h3>Bütün ve parça</h3><p>Bir bütünün neden eş parçalara ayrılması gerektiğini gör.</p></article>
        <article className={styles.step}><span className={styles.stepNumber}><PanelsTopLeft size={20} /></span><h3>Farklı modeller</h3><p>Daire ve dikdörtgen üzerinde aynı kesri oluştur.</p></article>
        <Link to="/karsilastir" className={`${styles.step} ${styles.stepLink}`}><span className={styles.moduleFlag}>Oyna</span><span className={styles.stepNumber}><Scale size={20} /></span><h3>Karşılaştırma</h3><p>Pizza, pasta ve meyvelerle hangi kesrin daha büyük olduğunu seç.</p><span className={styles.lessonLink}>Modülü aç <ArrowRight size={18} /></span></Link>
      </div>
    </section>
    <section className={styles.rewardPanel} aria-labelledby="reward-title">
      <div className={styles.levelBadge}><Sparkles size={24} aria-hidden="true" /><span>Seviye</span><strong>{level}</strong></div>
      <div className={styles.rewardMain}><p className={styles.eyebrow}>Kendi hızında ilerle</p><h2 id="reward-title">Kesir kaşifi yolculuğun</h2><div className={styles.levelTrack} aria-label={`Seviye ilerlemesi yüzde ${levelProgress}`}><span style={{ width: `${levelProgress}%` }} /></div><p>{completedCount < 9 ? `${Math.max(1, 2 - (completedCount % 2))} ders sonra yeni rozet.` : 'Tüm ders rozetlerini topladın.'}</p></div>
      <div className={styles.rewardStats}><div><Star size={22} fill="currentColor" aria-hidden="true" /><strong>{stars}</strong><span>yıldız</span></div><div><Medal size={22} aria-hidden="true" /><strong>{state.completedLessons.length >= 3 ? 2 : state.completedLessons.length >= 1 ? 1 : 0}</strong><span>rozet</span></div></div>
    </section>
    <section className={styles.section}>
      <div className={styles.sectionHeading}><h2>Sınıflara göre öğrenme yolu</h2><p>3., 4. ve 5. sınıf MEB kazanımlarıyla uyumlu etkileşimli kesir dersleri hazır.</p></div>
      <div className={styles.gradePathGrid}>
        {([3, 4, 5] as const).map((grade) => {
          const course = getCourseByGrade(grade)
          const done = course.coreLessons.filter((item) => state.completedLessons.includes(item.id)).length
          return (
            <Link key={grade} to={`/ogren?sinif=${grade}`} className={styles.gradePathCard}>
              <div className={styles.gradePathTop}>
                <span><BookOpen size={16} /> {grade}. Sınıf</span>
                <strong>{done}/{course.coreLessons.length}</strong>
              </div>
              <h3>{course.title}</h3>
              <p>{course.heroSummary}</p>
              <span className={styles.lessonLink}>Ders haritasını aç <ArrowRight size={18} /></span>
            </Link>
          )
        })}
      </div>
    </section>
    <section className={styles.section}>
      <div className={styles.sectionHeading}><h2>Bugünkü rota</h2><p>{completedCount}/9 ana ders tamamlandı. İstediğin dersi tekrar açabilirsin.</p></div>
      <div className={styles.lessonGrid}>{coreGrade3Lessons.slice(0, 2).map((lesson) => <Link to={grade3Path(lesson.id)} className={styles.lessonCard} key={lesson.id}><div className={styles.lessonCardTop}><span className={styles.lessonNumber}>Ders {coreGrade3Lessons.indexOf(lesson) + 1}</span>{state.completedLessons.includes(lesson.id) && <span className={styles.status}><CheckCircle2 size={17} /> Tamamlandı</span>}</div><h2>{lesson.title}</h2><p>{lesson.description}</p><span className={styles.lessonLink}>Dersi aç <ArrowRight size={20} /></span></Link>)}</div>
    </section>
  </div>
}
