import type { Workout } from '../cases/types';
import { AppBar } from '../ui/AppBar';
import { byNewest, formatDateTime } from '../lib/format';
import { EvidenceItem } from './EvidenceItem';
import type { AppProps } from './types';
import { t } from '../i18n';

export const FITNESS_APP = 'Strava';

/** The fitness app: the owner's workouts, then friends' workouts from the shared feed. */
export function Fitness({ c, visible, picking, onPick, onBack }: AppProps) {
  const all = (c.phone.fitness ?? []).filter((w) => visible.has(w.id)).sort(byNewest((w) => w.start));
  const mine = all.filter((w) => w.personId === 'me');
  const friends = all.filter((w) => w.personId !== 'me');
  const km = new Intl.NumberFormat(c.setting.locale, { maximumFractionDigits: 1 });
  const name = (pid: string) => (pid === 'me' ? t('fit.you') : c.people.find((p) => p.id === pid)?.name ?? '');

  const card = (w: Workout) => (
    <EvidenceItem key={w.id} id={w.id} picking={picking} onPick={onPick}>
      <div className="row fit-row">
        <div className="fit-ring" aria-hidden="true" />
        <div className="main">
          <div className="title">{w.kind}{w.personId !== 'me' ? ` · ${name(w.personId)}` : ''}</div>
          <div className="sub">{formatDateTime(w.start, c)} · {w.place}</div>
          {w.note && <div className="sub">{w.note}</div>}
        </div>
        <div className="fit-stats">
          {w.distanceKm !== undefined && <div className="fit-big">{t('fit.km', { n: km.format(w.distanceKm) })}</div>}
          <div className="sub">{t('fit.min', { n: w.durationMin })}</div>
        </div>
      </div>
    </EvidenceItem>
  );

  return (
    <>
      <AppBar title={FITNESS_APP} onBack={onBack} backLabel={t('nav.home')} />
      <div className="scroll">
        {all.length === 0 && <p className="empty">{t('fit.empty')}</p>}
        {mine.length > 0 && <div className="section-label">{t('fit.mine')}</div>}
        {mine.map(card)}
        {friends.length > 0 && <div className="section-label">{t('fit.friends')}</div>}
        {friends.map(card)}
      </div>
    </>
  );
}
