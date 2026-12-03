import { Beaker, BookOpen, Home, Scale, Settings, Shapes, Star } from 'lucide-react'
import { NavLink, Outlet } from 'react-router'
import { useProgress } from '../app/ProgressContext'
import styles from './AppShell.module.css'

const navItems = [
  { to: '/', label: 'Ana sayfa', icon: Home, end: true },
  { to: '/ogren', label: 'Dersler', icon: BookOpen },
  { to: '/laboratuvar', label: 'Laboratuvar', icon: Beaker },
  { to: '/karsilastir', label: 'Karşılaştır', icon: Scale },
  { to: '/alistirmalar', label: 'Alıştırmalar', icon: Shapes },
  { to: '/ayarlar', label: 'Ayarlar', icon: Settings },
]

export function AppShell() {
  const { storageAvailable, state } = useProgress()
  const stars = state.completedLessons.length * 3 + (state.lastResult?.records.filter((record) => record.firstAttemptCorrect).length ?? 0) + state.comparisonBest
  return (
    <div className={styles.shell}>
      <a href="#main" className="skip-link">İçeriğe geç</a>
      <header className={styles.header}>
        <NavLink to="/" className={styles.brand} aria-label="Kesir Atölyesi ana sayfa">
          <span className={styles.mark} aria-hidden="true"><Shapes size={26} strokeWidth={2.7} /></span>
          <span>Kesir <strong>Atölyesi</strong></span>
        </NavLink>
        <nav className={styles.nav} aria-label="Ana menü">
          {navItems.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}><Icon size={20} strokeWidth={2.4} /><span>{label}</span></NavLink>)}
        </nav>
        <span className={styles.starScore} aria-label={`${stars} yıldız kazandın`}><Star size={18} fill="currentColor" aria-hidden="true" /><strong>{stars}</strong></span>
      </header>
      {!storageAvailable && <div className={styles.storageNote} role="status">İlerleme bu cihazda kaydedilemiyor; yine de çalışmaya devam edebilirsin.</div>}
      <main id="main" className={styles.main}><Outlet /></main>
      <footer className={styles.footer}><span>Kesirleri parça parça keşfet.</span><span>Kişisel bilgi toplanmaz.</span></footer>
    </div>
  )
}
