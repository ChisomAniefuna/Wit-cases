import type { CaseFile } from '../cases/types';
import { MAX_CASE_SCORE } from '../game/scoring';
import { AppIcon, type IconName } from '../ui/AppIcon';
import { FITNESS_APP } from './Fitness';
import { VIDEO_APP } from './Videos';
import { SOCIAL_APP } from './Social';
import { FEED_APP } from './Feed';
import { SEARCH_APP } from './Search';
import type { AppId } from './types';
import { t, type UiKey } from '../i18n';

interface Props {
  c: CaseFile;
  score: number;
  unread: number;
  onOpen(app: AppId): void;
  onPro(feature: 'live_witness' | 'room_scan'): void;
  onExit?: () => void;
}

type GridApp = { id: AppId & IconName; label: string };

/** The apps on this phone: the standard set, plus fitness, video, social and public-feed apps when the owner used them. */
export function phoneApps(c: CaseFile): GridApp[] {
  const base: { id: AppId & IconName; label: UiKey }[] = [
    { id: 'messages', label: 'app.messages' },
    { id: 'photos', label: 'app.photos' },
    { id: 'phone', label: 'app.phone' },
    { id: 'bank', label: 'app.bank' },
    { id: 'mail', label: 'app.mail' },
    { id: 'calendar', label: 'app.calendar' },
    { id: 'circle', label: 'app.circle' },
  ];
  const out: GridApp[] = base.map((a) => ({ id: a.id, label: t(a.label) }));
  if (c.phone.searches?.length) out.push({ id: 'search', label: SEARCH_APP });
  if (c.phone.fitness?.length) out.push({ id: 'fitness', label: FITNESS_APP });
  if (c.phone.videos?.length) out.push({ id: 'videos', label: VIDEO_APP });
  if (c.phone.social?.posts.length) out.push({ id: 'social', label: SOCIAL_APP });
  if (c.phone.feed?.posts.length) out.push({ id: 'feed', label: FEED_APP });
  return out;
}

/** The day the phone was found: the latest moment anything happened on it. */
function phoneDay(c: CaseFile): { weekday: string; day: number } {
  const p = c.phone;
  const times = [...p.threads.flatMap((th) => th.messages.map((m) => m.at)), ...p.calls.map((x) => x.at)].sort();
  const d = new Date(times[times.length - 1] ?? c.releaseDate);
  return { weekday: new Intl.DateTimeFormat(c.setting.locale, { weekday: 'short' }).format(d).replace('.', '').toUpperCase(), day: d.getDate() };
}

function monogram(name: string): string {
  return name.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w) && !/^(of|and|the)$/i.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
}

export function Home({ c, score, unread, onOpen, onPro, onExit }: Props) {
  const witness = c.people.find((p) => p.id === c.witness.personId)!;
  return (
    <div className="home">
      <div className="home-head">
        <h2>{c.victim.phoneOwnerLabel}</h2>
        <span className="score">{score} / {MAX_CASE_SCORE}</span>
      </div>
      <div className="home-sub">
        <span>{t('home.case', { n: c.number, title: c.title })}</span>
        {onExit && <button className="link" onClick={onExit}>{t('home.leave')}</button>}
      </div>
      <div className="app-grid">
        {phoneApps(c).map((a) => (
          <button key={a.id} className={`app-icon app-${a.id}`} onClick={() => onOpen(a.id)}>
            <span className="glyph"><AppIcon name={a.id} {...(a.id === 'calendar' ? phoneDay(c) : {})} monogram={a.id === 'bank' ? monogram(c.phone.bank.bankName) : undefined} /></span>
            {a.label}
          </button>
        ))}
        <button className="app-icon app-live" onClick={() => onPro('live_witness')} aria-label={t('app.liveAria')}>
          <span className="glyph"><AppIcon name="live" /></span>
          <span className="pro-badge">Pro</span>
          {t('app.live')}
        </button>
        <button className="app-icon app-scan" onClick={() => onPro('room_scan')} aria-label={t('app.scanAria')}>
          <span className="glyph"><AppIcon name="scan" /></span>
          <span className="pro-badge">Pro</span>
          {t('app.scan')}
        </button>
      </div>
      <div className="dock">
        <button className="app-icon app-witness" onClick={() => onOpen('witness')}>
          <span className="glyph"><AppIcon name="witness" /></span>
          {unread > 0 && <span className="badge" aria-label={t('app.unread', { n: unread })}>{unread}</span>}
          {witness.name.split(' ')[0]}
          <span className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{witness.name}</span>
        </button>
        <button className="app-icon app-notes" onClick={() => onOpen('notes')}>
          <span className="glyph"><AppIcon name="notes" /></span>
          {t('app.notes')}
        </button>
      </div>
    </div>
  );
}
