import { Beaker, BookOpen, Home, Scale, Settings, Shapes, Star } from 'lucide-react'
import { motion } from 'motion/react'
import { NavLink, Outlet } from 'react-router'
import { useProgress } from '../app/ProgressContext'
import styles from './AppShell.module.css'

const navItems = [
  { to: '/', label: 'Atölye', icon: Home, end: true },
  { to: '/ogren', label: 'Dersler', icon: BookOpen },
  { to: '/laboratuvar', label: 'Laboratuvar', icon: Beaker },
  { to: '/karsilastir', label: 'Terazi', icon: Scale },
  { to: '/alistirmalar', label: 'Alıştırmalar', icon: Shapes },
  { to: '/ayarlar', label: 'Ayarlar', icon: Settings },
]

export function AppShell() {
  const { storageAvailable, state } = useProgress()
  const stars =
    state.completedLessons.length * 3 +
    (state.lastResult?.records.filter((record) => record.firstAttemptCorrect).length ?? 0) +
    state.comparisonBest
  const reduced = state.settings.reducedMotion

  return (
    <div className={styles.shell}>
      <a href="#main" className="skip-link">
        İçeriğe geç
      </a>
      <header className={styles.headerWrap}>
        <div className={styles.dock}>
          <NavLink to="/" className={styles.brand} aria-label="Kesir Atölyesi ana sayfa">
            <span className={styles.mark} aria-hidden="true">
              <Shapes size={22} strokeWidth={2.5} />
            </span>
            <span>
              Kesir <strong>Atölyesi</strong>
            </span>
          </NavLink>

          <nav className={styles.nav} aria-label="Ana menü">
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="active-dock-pill"
                        className={styles.activePill}
                        transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className={styles.navInner}>
                      <Icon size={18} strokeWidth={2.3} />
                      <span>{label}</span>
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <span className={styles.starScore} aria-label={`${stars} yıldız kazandın`}>
            <Star size={17} fill="currentColor" aria-hidden="true" />
            <strong>{stars}</strong>
          </span>
        </div>
      </header>

      {!storageAvailable && (
        <div className={styles.storageNote} role="status">
          İlerleme bu cihazda kaydedilemiyor; yine de çalışmaya devam edebilirsin.
        </div>
      )}

      <main id="main" className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>Kesir Atölyesi · Somut matematik ve keşif laboratuvarı</span>
          <span>Kişisel veri toplanmaz · Tarayıcı içi güvenli kayıt</span>
        </div>
      </footer>
    </div>
  )
}
