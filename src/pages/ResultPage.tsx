import { ArrowRight, RotateCcw } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { useProgress } from '../app/ProgressContext'
import { scoreByType, scoreRecords } from '../features/assessment/score'
import styles from './Pages.module.css'

const typeName = { build: 'Kesri oluştur', identify: 'Modeli oku', compare: 'Karşılaştır' }

export function ResultPage() {
  const { state, setAssessment } = useProgress()
  const navigate = useNavigate()
  const result = state.lastResult
  if (!result?.completed) return <div className={`${styles.page} ${styles.narrow}`}><p className={styles.eyebrow}>Henüz sonuç yok</p><h1 className={styles.pageTitle}>Önce soruları çözelim.</h1><p className={styles.lead}>Tamamlanmış bir mini değerlendirme sonucu bulunamadı.</p><Link to="/degerlendirme" className="button primary">Değerlendirmeye git <ArrowRight size={18} /></Link></div>
  const correct = result.records.filter((record) => record.firstAttemptCorrect).length
  const score = scoreRecords(result.records, result.questionIds.length)
  const stats = (['build', 'identify', 'compare'] as const).map((type) => { const typeScore = scoreByType(result.records, type); return { type, good: typeScore.correct, total: typeScore.total, percent: typeScore.percent } })
  const retry = () => { setAssessment(null); navigate('/degerlendirme') }
  return <div className={`${styles.page} ${styles.narrow}`}>
    <div className={styles.resultHero}><img className={styles.resultMascot} src="/assets/mascot-boy-success.png" alt="Başarısını kutlayan öğrenci" /><p className={styles.eyebrow}>Harika çalıştın!</p><div className={styles.score}>{correct}/10</div><h1>{score >= 70 ? 'Kesir gözün güçleniyor!' : 'Bir tur daha keşfedelim.'}</h1><p>İlk denemede %{score} başarı. Yeniden denemelerin öğrenmene yardım etti ama ilk puanı değiştirmedi.</p></div>
    <div className={styles.statsGrid} style={{ marginTop: '1rem' }}>{stats.map((item) => <article className={styles.stat} key={item.type}><span>{typeName[item.type]}</span><strong>{item.good}/{item.total}</strong><div className={styles.progressTrack}><div className={styles.progressFill} style={{ width: `${item.percent}%` }} /></div><span>%{item.percent} ilk deneme</span>{item.percent < 70 && <p><Link to={item.type === 'compare' ? '/ders/es-paydalari-karsilastir' : '/ogren'}>Bu konuyu tekrar et</Link></p>}</article>)}</div>
    <div className={styles.toolbar}><button className="button primary" onClick={retry}><RotateCcw size={18} /> Yeniden çöz</button><Link className="button secondary" to="/ogren">Derslere dön</Link></div>
  </div>
}
