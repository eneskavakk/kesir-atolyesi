import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import styles from './Pages.module.css'

export function NotFoundPage() {
  return <div className={`${styles.page} ${styles.notFound}`}><p className={styles.eyebrow}>404 • Sayfa bulunamadı</p><h1 className={styles.pageTitle}>Bu parça yerine oturmadı.</h1><p className={styles.lead}>Aradığın sayfa taşınmış veya bağlantı yanlış olabilir.</p><Link className="button primary" to="/"><ArrowLeft size={18} /> Ana sayfaya dön</Link></div>
}
