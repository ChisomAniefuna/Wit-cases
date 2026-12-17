import type { CaseFile } from '../cases/types';
import { MAX_CASE_SCORE } from '../game/scoring';
import { Glyph } from '../ui/Glyph';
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

const GRID: { id: AppId; label: UiKey }[] = [
  { id: 'messages', label: 'app.messages' },
  { id: 'photos', label: 'app.photos' },
  { id: 'phone', label: 'app.phone' },
  { id: 'bank', label: 'app.bank' },
  { id: 'mail', label: 'app.mail' },
  { id: 'calendar', label: 'app.calendar' },
  { id: 'circle', label: 'app.circle' },
];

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
        {GRID.map((a) => (
          <button key={a.id} className={`app-icon app-${a.id}`} onClick={() => onOpen(a.id)}>
            <span className="glyph"><Glyph name={a.id} /></span>
            {t(a.label)}
          </button>
        ))}
        <button className="app-icon app-live" onClick={() => onPro('live_witness')} aria-label={t('app.liveAria')}>
          <span className="glyph"><Glyph name="live" /></span>
          <span className="pro-badge">Pro</span>
          {t('app.live')}
        </button>
        <button className="app-icon app-scan" onClick={() => onPro('room_scan')} aria-label={t('app.scanAria')}>
          <span className="glyph"><Glyph name="scan" /></span>
          <span className="pro-badge">Pro</span>
          {t('app.scan')}
        </button>
      </div>
      <div className="dock">
        <button className="app-icon app-witness" onClick={() => onOpen('witness')}>
          <span className="glyph"><Glyph name="witness" /></span>
          {unread > 0 && <span className="badge" aria-label={t('app.unread', { n: unread })}>{unread}</span>}
          {witness.name.split(' ')[0]}
          <span className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{witness.name}</span>
        </button>
        <button className="app-icon app-notes" onClick={() => onOpen('notes')}>
          <span className="glyph"><Glyph name="notes" /></span>
          {t('app.notes')}
        </button>
      </div>
    </div>
  );
}
