import { AppBar } from '../ui/AppBar';
import { byNewest, formatDateTime } from '../lib/format';
import { EvidenceItem } from './EvidenceItem';
import type { AppProps } from './types';
import { t } from '../i18n';

export const SEARCH_APP = 'Google';

/** The search app: the owner's recent searches, newest first. Each one is evidence. */
export function Search({ c, visible, picking, onPick, onBack }: AppProps) {
  const searches = (c.phone.searches ?? []).filter((s) => visible.has(s.id)).sort(byNewest((s) => s.at));
  return (
    <>
      <AppBar title={SEARCH_APP} onBack={onBack} backLabel={t('nav.home')} />
      <div className="scroll">
        <div className="search-box" aria-hidden="true">
          <span className="search-glass" />
          <span>{t('search.box')}</span>
        </div>
        <div className="section-label">{t('search.recent')}</div>
        {searches.length === 0 && <p className="empty">{t('search.empty')}</p>}
        {searches.map((s) => (
          <EvidenceItem key={s.id} id={s.id} picking={picking} onPick={onPick}>
            <div className="row search-row">
              <span className="search-clock" aria-hidden="true" />
              <div className="main">
                <div className="title">{s.query}</div>
                <div className="sub">{formatDateTime(s.at, c)}</div>
              </div>
            </div>
          </EvidenceItem>
        ))}
      </div>
    </>
  );
}
