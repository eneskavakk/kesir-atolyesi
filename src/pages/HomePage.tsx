import { ArrowRight, Beaker, BookOpen, CheckCircle2, ClipboardCheck, Layers, Medal, Scale, Sparkles, Star } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router'
import { useProgress } from '../app/ProgressContext'
import { FoodFractionModel } from '../components/FoodFractionModel'
import { FractionLabel } from '../components/FractionLabel'
import { getCourseByGrade, type GradeLevel } from '../content/curriculum'
import { coreGrade3Lessons, grade3Path } from '../content/grade3'
import { formatDecimalTr, formatPercentTr } from '../features/course/math'
import styles from './Pages.module.css'

type HeroPropKind = 'disc' | 'pizza' | 'chocolate'

const gradeWorldMeta: Record<GradeLevel, { islandImg: string; subtitle: string; tags: string[]; accentClass: string }> = {
  3: {
    islandImg: '/assets/island-grade3.jpg',
    subtitle: 'Paylaşım Fırını ve Mutfak Adası',
    tags: ['Bütün · Yarım · Çeyrek', 'Birim Kesir', 'Sayı Doğrusu', '1/10 ve 1/100'],
    accentClass: styles.worldWarm,
  },
  4: {
    islandImg: '/assets/island-grade4.svg',
    subtitle: 'Mimarın Köprü ve Ölçü Atölyesi',
    tags: ['Basit · Bileşik · Tam Sayılı', 'Birim Kesir Sıralama', 'Çokluğun Kesri', 'Toplama & Çıkarma'],
    accentClass: styles.worldCobalt,
  },
  5: {
    islandImg: '/assets/island-grade5.jpg',
    subtitle: 'Keşif ve Yüzde Gözlemevi',
    tags: ['Genişletme & Sadeleştirme', 'Ondalık Gösterim', 'Yüzde (%) Köprüsü', 'Payda Eşitleme'],
    accentClass: styles.worldEmerald,
  },
}

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

function discWedge(index: number, total: number, r = 74) {
  const start = polar(100, 100, r, (index * 360) / total)
  const end = polar(100, 100, r, ((index + 1) * 360) / total)
  const largeArc = 360 / total > 180 ? 1 : 0
  return `M 100 100 L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y} Z`
}

function WoodenDiscInteractive({
  denominator,
  selected,
  onToggle,
  reducedMotion,
}: {
  denominator: number
  selected: number[]
  onToggle: (index: number) => void
  reducedMotion: boolean
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={styles.heroDiscSvg}
      role="img"
      aria-label={`Ahşap kesir diski: ${denominator} eş parçada ${selected.length} parça seçili`}
    >
      <defs>
        <linearGradient id="heroWoodRim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#eadbc0" />
          <stop offset="100%" stopColor="#cfb78f" />
        </linearGradient>
        <linearGradient id="heroCobaltSlice" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3575f6" />
          <stop offset="100%" stopColor="#1547ad" />
        </linearGradient>
        <linearGradient id="heroSlotEmpty" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbf8f1" />
          <stop offset="100%" stopColor="#e8dfd0" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="104" r="88" fill="rgba(15,36,57,0.10)" />
      <circle cx="100" cy="100" r="88" fill="url(#heroWoodRim)" stroke="#8c6d43" strokeWidth="2.5" />
      <circle cx="100" cy="100" r="78" fill="#dfd3be" stroke="#b5a182" strokeWidth="1.5" />
      {Array.from({ length: denominator }, (_, idx) => {
        const active = selected.includes(idx)
        const mid = (((idx + 0.5) * 360) / denominator - 90) * (Math.PI / 180)
        const dx = active ? Math.cos(mid) * 5 : 0
        const dy = active ? Math.sin(mid) * 5 : 0
        return (
          <motion.g
            key={`${denominator}-${idx}`}
            style={{ cursor: 'pointer' }}
            animate={{ x: dx, y: dy }}
            transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 20 }}
            onClick={() => onToggle(idx)}
          >
            <path
              d={discWedge(idx, denominator, 74)}
              fill={active ? 'url(#heroCobaltSlice)' : 'url(#heroSlotEmpty)'}
              stroke="#0f2439"
              strokeWidth="2"
            />
          </motion.g>
        )
      })}
      <circle cx="100" cy="100" r="10" fill="#f2a918" stroke="#0f2439" strokeWidth="2" />
    </svg>
  )
}

function GlassBeakerGauge({ numerator, denominator, reducedMotion }: { numerator: number; denominator: number; reducedMotion: boolean }) {
  const ratio = Math.max(0, Math.min(1, numerator / denominator))
  const maxH = 116
  const fillH = maxH * ratio
  const fillY = 152 - fillH
  return (
    <div className={styles.beakerBox} aria-label={`Sıvı ölçü kabı yüzde ${Math.round(ratio * 100)} dolu`}>
      <svg viewBox="0 0 92 178" className={styles.beakerSvg} aria-hidden="true">
        <defs>
          <linearGradient id="beakerFluid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#24c48e" />
            <stop offset="100%" stopColor="#0f7c57" />
          </linearGradient>
        </defs>
        <path d="M 16 26 L 22 26 L 22 152 Q 22 162 32 162 L 60 162 Q 70 162 70 152 L 70 26 L 76 26" fill="#f4f8fb" stroke="#0f2439" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <motion.rect
          x="24"
          width="44"
          rx="5"
          fill="url(#beakerFluid)"
          initial={false}
          animate={{ y: fillY, height: fillH }}
          transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 180, damping: 20 }}
        />
        {Array.from({ length: denominator - 1 }, (_, idx) => {
          const tickY = 152 - ((idx + 1) * maxH) / denominator
          return <line key={idx} x1="24" y1={tickY} x2="40" y2={tickY} stroke="#0f2439" strokeWidth="1.6" opacity="0.55" />
        })}
        <rect x="27" y="32" width="6" height="118" rx="3" fill="rgba(255,255,255,0.55)" />
      </svg>
      <span>{formatPercentTr(numerator, denominator)}</span>
    </div>
  )
}

export function HomePage() {
  const { state } = useProgress()
  const [propKind, setPropKind] = useState<HeroPropKind>('disc')
  const [heroDenom, setHeroDenom] = useState(4)
  const [heroSelected, setHeroSelected] = useState<number[]>([0, 1, 2])

  const completedCount = coreGrade3Lessons.filter((lesson) => state.completedLessons.includes(lesson.id)).length
  const nextLesson = coreGrade3Lessons.find((lesson) => !state.completedLessons.includes(lesson.id)) ?? coreGrade3Lessons[0]
  const assessmentStars = state.lastResult?.records.filter((record) => record.firstAttemptCorrect).length ?? 0
  const stars = state.completedLessons.length * 3 + assessmentStars + state.comparisonBest
  const level = Math.min(5, Math.floor(state.completedLessons.length / 3) + 1)
  const levelProgress = Math.min(100, ((state.completedLessons.length % 3) / 3) * 100)
  const reducedMotion = state.settings.reducedMotion

  const toggleHeroSlice = (idx: number) => {
    setHeroSelected((prev) => (prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]))
  }

  const changeHeroDenom = (d: number) => {
    setHeroDenom(d)
    setHeroSelected(Array.from({ length: Math.max(1, Math.floor((d * 3) / 4)) }, (_, i) => i))
  }

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className={styles.studioPill}>
            <Sparkles size={15} /> 3 · 4 · 5. Sınıf Etkileşimli Matematik Atölyesi
          </span>
          <h1 className={styles.title}>
            Kesirleri
            <br />
            <em>keşfet!</em>
          </h1>
          <p className={styles.lead}>
            Dilimleri kes, sıvı kabını doldur ve pirinç terazide tart. Matematiği ezberlemeden, dokunarak kendi cümlelerinle kur.
          </p>
          <div className={styles.heroActions}>
            <Link className="button primary" to={completedCount ? grade3Path(nextLesson.id) : '/ogren'}>
              {completedCount ? 'Sıradaki derse devam et' : 'Öğrenmeye başla'} <ArrowRight size={20} />
            </Link>
            <Link className="button secondary" to="/laboratuvar">
              Serbestçe dene
            </Link>
          </div>
        </div>

        <div className={styles.heroBenchShell} aria-label="Canlı kesir deneme tezgâhı">
          <div className={styles.heroBenchInner}>
            <div className={styles.benchTopBar}>
              <div className={styles.benchSegmented} role="group" aria-label="Tezgâh nesnesi">
                {([
                  ['disc', 'Ahşap Disk'],
                  ['pizza', 'Pizza'],
                  ['chocolate', 'Çikolata'],
                ] as const).map(([val, label]) => (
                  <button key={val} type="button" aria-pressed={propKind === val} onClick={() => setPropKind(val)}>
                    {label}
                  </button>
                ))}
              </div>
              <div className={styles.benchDenoms} role="group" aria-label="Bölme sayısı">
                {[2, 3, 4, 6, 8].map((d) => (
                  <button key={d} type="button" aria-pressed={heroDenom === d} onClick={() => changeHeroDenom(d)}>
                    {d} parça
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.benchStage}>
              <div className={styles.benchMainModel}>
                {propKind === 'disc' ? (
                  <WoodenDiscInteractive
                    denominator={heroDenom}
                    selected={heroSelected}
                    onToggle={toggleHeroSlice}
                    reducedMotion={reducedMotion}
                  />
                ) : (
                  <FoodFractionModel
                    food={propKind}
                    denominator={heroDenom}
                    selected={heroSelected}
                    onToggle={toggleHeroSlice}
                    reducedMotion={reducedMotion}
                    compact
                  />
                )}
                <small className={styles.tapPrompt}>Dilimlere dokunarak ekle veya çıkar</small>
              </div>
              <GlassBeakerGauge numerator={heroSelected.length} denominator={heroDenom} reducedMotion={reducedMotion} />
            </div>

            <div className={styles.benchReadoutBar}>
              <FractionLabel value={{ numerator: heroSelected.length, denominator: heroDenom }} size="large" />
              <div className={styles.benchReadoutCopy}>
                <strong>
                  {heroDenom} eş parçanın {heroSelected.length} tanesi seçili
                </strong>
                <span>
                  Ondalık: {formatDecimalTr(heroSelected.length, heroDenom)} · Yüzde: {formatPercentTr(heroSelected.length, heroDenom)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="worlds-heading">
        <div className={styles.sectionStack}>
          <h2 id="worlds-heading">Sınıflara göre üç ayrı keşif dünyası</h2>
          <p>MEB ders kitapları ve Maarif Modeli kazanımlarıyla birebir eşleşen 27 ana ders ve 3 ek keşif (toplam 30 istasyon).</p>
        </div>

        <div className={styles.worldsGrid}>
          {([3, 4, 5] as const).map((grade) => {
            const course = getCourseByGrade(grade)
            const meta = gradeWorldMeta[grade]
            const done = course.coreLessons.filter((item) => state.completedLessons.includes(item.id)).length
            return (
              <Link key={grade} to={`/ogren?sinif=${grade}`} className={`${styles.worldBezel} ${meta.accentClass}`}>
                <div className={styles.worldInner}>
                  <div className={styles.worldTopRow}>
                    <span className={styles.worldGradeTag}>
                      <BookOpen size={15} /> {grade}. Sınıf
                    </span>
                    <strong className={styles.worldProgressCount}>
                      {done}/{course.coreLessons.length} ders
                    </strong>
                  </div>

                  <div className={styles.worldArtWell}>
                    <img src={meta.islandImg} alt={`${grade}. sınıf ${meta.subtitle} minyatür atölyesi`} loading="lazy" />
                  </div>

                  <span className={styles.worldSubtitle}>{meta.subtitle}</span>
                  <h3>{course.title}</h3>
                  <p>{course.heroSummary}</p>

                  <div className={styles.worldTagList}>
                    {meta.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <span className={styles.worldAction}>
                    Keşif haritasını aç <ArrowRight size={18} />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="bento-heading">
        <div className={styles.sectionStack}>
          <h2 id="bento-heading">Deney masaları ve canlı simülasyonlar</h2>
          <p>Sadece izlemek yok: tart, dilimle, kesir duvarında hizala ve 10 soruda kendini sına.</p>
        </div>

        <div className={styles.atelierBento}>
          <Link to="/karsilastir" className={styles.bentoMainBezel}>
            <div className={styles.bentoMainInner}>
              <div className={styles.bentoCopy}>
                <span className={styles.bentoBadge}>Canlı Fizik Simülasyonu</span>
                <h3>Pirinç kesir terazisi</h3>
                <p>
                  İki farklı nesneyi kefelere koy; paydalar farklı olsa bile hangi kesrin ağır bastığını ya da tam dengeye geldiğini
                  yay fiziğiyle gör.
                </p>
                <span className={styles.lessonLink}>
                  Modülü aç <ArrowRight size={18} />
                </span>
              </div>

              <div className={styles.bentoScaleArt} aria-hidden="true">
                <svg viewBox="0 0 260 170">
                  <path d="M 110 152 L 130 56 L 150 152 Z" fill="#0f2439" />
                  <rect x="86" y="148" width="88" height="10" rx="5" fill="#d99414" stroke="#0f2439" strokeWidth="2" />
                  <g transform="rotate(-7 130 56)">
                    <line x1="36" y1="56" x2="224" y2="56" stroke="#d99414" strokeWidth="7" strokeLinecap="round" />
                    <circle cx="130" cy="56" r="10" fill="#f2a918" stroke="#0f2439" strokeWidth="2.5" />
                    <line x1="48" y1="56" x2="48" y2="92" stroke="#475b70" strokeWidth="2.5" />
                    <line x1="212" y1="56" x2="212" y2="92" stroke="#475b70" strokeWidth="2.5" />
                    <rect x="16" y="92" width="64" height="30" rx="10" fill="#1d5bd6" stroke="#0f2439" strokeWidth="2" />
                    <text x="48" y="112" textAnchor="middle" fill="white" fontWeight="900" fontSize="15">
                      3/4
                    </text>
                    <rect x="180" y="92" width="64" height="30" rx="10" fill="#fffcf5" stroke="#0f2439" strokeWidth="2" />
                    <text x="212" y="112" textAnchor="middle" fill="#0f2439" fontWeight="900" fontSize="15">
                      1/3
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </Link>

          <div className={styles.bentoSideStack}>
            <Link to="/laboratuvar" className={styles.bentoSideBezel}>
              <div className={styles.bentoSideInner}>
                <div className={styles.bentoIconWrap}>
                  <Layers size={22} />
                </div>
                <div>
                  <h3>3 modlu kesir laboratuvarı</h3>
                  <p>İki tepsili mutfak, lazer hizalamalı kesir duvarı ve 100’lük yüzde karoları tek tezgâhta.</p>
                  <span className={styles.lessonLink}>
                    Kesir mutfağını aç <ArrowRight size={17} />
                  </span>
                </div>
              </div>
            </Link>

            <Link to="/degerlendirme" className={styles.bentoSideBezel}>
              <div className={styles.bentoSideInner}>
                <div className={`${styles.bentoIconWrap} ${styles.bentoIconEmerald}`}>
                  <ClipboardCheck size={22} />
                </div>
                <div>
                  <h3>10 soruluk mini değerlendirme</h3>
                  <p>Süre baskısı olmadan 3, 4 veya 5. sınıf seviyesinde kendini dene; konu bazlı karneni al.</p>
                  <span className={styles.lessonLink}>
                    Değerlendirmeye geç <ArrowRight size={17} />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.rewardPanel} aria-labelledby="reward-title">
        <div className={styles.levelBadge}>
          <Scale size={22} aria-hidden="true" />
          <span>Seviye</span>
          <strong>{level}</strong>
        </div>
        <div className={styles.rewardMain}>
          <h2 id="reward-title">Kesir kaşifi yolculuğun</h2>
          <div className={styles.levelTrack} aria-label={`Seviye ilerlemesi yüzde ${Math.round(levelProgress)}`}>
            <span style={{ width: `${levelProgress}%` }} />
          </div>
          <p>
            {state.completedLessons.length} ders tamamlandı · Süre sınırı ve can kaybı olmadan kendi hızında ustalaş.
          </p>
        </div>
        <div className={styles.rewardStats}>
          <div>
            <Star size={22} fill="currentColor" aria-hidden="true" />
            <strong>{stars}</strong>
            <span>yıldız</span>
          </div>
          <div>
            <Medal size={22} aria-hidden="true" />
            <strong>{Math.floor(state.completedLessons.length / 2)}</strong>
            <span>rozet</span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionStack}>
          <h2>Hızlı başlangıç istasyonları</h2>
          <p>İlk keşfini hemen başlatmak için aşağıdaki başlangıç derslerinden birini seçebilirsin.</p>
        </div>
        <div className={styles.quickStartGrid}>
          {coreGrade3Lessons.slice(0, 3).map((lesson, idx) => (
            <Link to={grade3Path(lesson.id)} className={styles.quickCard} key={lesson.id}>
              <div className={styles.lessonCardTop}>
                <span className={styles.lessonNumber}>0{idx + 1}</span>
                {state.completedLessons.includes(lesson.id) ? (
                  <span className={styles.status}>
                    <CheckCircle2 size={16} /> Tamamlandı
                  </span>
                ) : (
                  <span className={styles.quickMeta}>
                    <Beaker size={15} /> {lesson.minutes} dk
                  </span>
                )}
              </div>
              <h3>{lesson.title}</h3>
              <p>{lesson.description}</p>
              <span className={styles.lessonLink}>
                Dersi aç <ArrowRight size={18} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
