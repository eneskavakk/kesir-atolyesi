import { AlertTriangle } from 'lucide-react'
import { useState } from 'react'
import { useProgress } from '../app/ProgressContext'
import styles from './Pages.module.css'

export function SettingsPage() {
  const { state, updateSettings, resetProgress } = useProgress()
  const [confirming, setConfirming] = useState(false)
  return <div className={`${styles.page} ${styles.narrow}`}>
    <p className={styles.eyebrow}>Sana uygun çalışma</p><h1 className={styles.pageTitle}>Ayarlar</h1><p className={styles.lead}>Hareket hızını ve animasyon biçimini değiştirebilirsin. Seçimlerin bu tarayıcıda saklanır.</p>
    <div className={styles.settingsList}>
      <section className={styles.settingsRow}><div><h2>Animasyon hızı</h2><p>Öğretim sahnelerinin ilerleme hızını seç.</p></div><div className={styles.segmented}>{([0.5, 1, 1.5] as const).map((speed) => <button className={styles.segment} aria-pressed={state.settings.speed === speed} key={speed} onClick={() => updateSettings({ ...state.settings, speed })}>{speed}×</button>)}</div></section>
      <section className={styles.settingsRow}><div><h2>Azaltılmış hareket</h2><p>Animasyon yerine öğretim adımlarını sabit karelerle göster.</p></div><button className={styles.switch} role="switch" aria-checked={state.settings.reducedMotion} aria-label="Azaltılmış hareket" onClick={() => updateSettings({ ...state.settings, reducedMotion: !state.settings.reducedMotion })}><span /></button></section>
      <section className={styles.settingsRow}><div><h2>İlerlemeyi sıfırla</h2><p>Yalnızca Kesir Atölyesi ders ve değerlendirme kayıtlarını siler.</p></div>{!confirming ? <button className="button danger" onClick={() => setConfirming(true)}><AlertTriangle size={18} /> Sıfırla</button> : <div className={styles.toolbar}><button className="button danger" onClick={() => { resetProgress(); setConfirming(false) }}>Evet, sil</button><button className="button ghost" onClick={() => setConfirming(false)}>Vazgeç</button></div>}</section>
    </div>
  </div>
}
