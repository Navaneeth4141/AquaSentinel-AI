import { useTranslation } from 'react-i18next';
import { setAppLanguage } from '../i18n';

export function LanguageToggle({ onChange }: { onChange?: (language: 'en' | 'te') => void }) {
  const { i18n, t } = useTranslation();
  const current = i18n.resolvedLanguage === 'te' ? 'te' : 'en';
  const next: 'en' | 'te' = current === 'en' ? 'te' : 'en';
  async function toggle() { await setAppLanguage(next); onChange?.(next); }
  return <button type="button" className="language-toggle" onClick={toggle} aria-label={t('nav.changeLanguage')} title={t('nav.changeLanguage')}>
    <span className={current === 'en' ? 'selected' : ''} aria-pressed={current === 'en'}>EN</span>
    <span className="language-divider" aria-hidden="true">/</span>
    <span className={current === 'te' ? 'selected' : ''} aria-pressed={current === 'te'} lang="te">తెలుగు</span>
  </button>;
}
