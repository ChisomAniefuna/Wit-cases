import { Link } from 'react-router-dom';
import { t } from '../i18n';

export function LockedCase({ title, reason }: { title?: string; reason?: string }) {
  return (
    <div className="center-pane">
      <h1>{title ? t('locked.title') : t('locked.none')}</h1>
      {title && <p>{title}</p>}
      <p>{reason ?? t('locked.noneBody')}</p>
      <Link to="/cases" className="btn ghost">{t('locked.back')}</Link>
    </div>
  );
}
