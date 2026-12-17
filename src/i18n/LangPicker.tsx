import { LANGS, t } from './index';
import { useLang } from './LangProvider';

export function LangPicker({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <label className={`lang-picker ${className}`}>
      <span className="sr-only">{t('lang.label')}</span>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="8" cy="8" r="6.5" /><path d="M1.5 8h13M8 1.5c2 2 2.8 4.2 2.8 6.5S10 12.5 8 14.5M8 1.5C6 3.5 5.2 5.7 5.2 8S6 12.5 8 14.5" /></svg>
      <select value={lang} onChange={(e) => setLang(e.target.value as typeof lang)} aria-label={t('lang.label')}>
        {LANGS.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
      </select>
    </label>
  );
}
