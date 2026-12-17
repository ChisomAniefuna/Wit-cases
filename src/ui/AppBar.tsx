import type { ReactNode } from 'react';
import { t } from '../i18n';

export function AppBar({ title, onBack, backLabel = t('nav.back'), right }: { title: ReactNode; onBack?: () => void; backLabel?: string; right?: ReactNode }) {
  return (
    <div className="app-bar">
      {onBack && <button className="back" onClick={onBack}>‹ {backLabel}</button>}
      <h2>{title}</h2>
      {right}
    </div>
  );
}
