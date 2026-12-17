import type { CaseFile } from '../cases/types';
import { MAX_CASE_SCORE } from '../game/scoring';
import { Glyph } from '../ui/Glyph';
import type { AppId } from './types';

interface Props {
  c: CaseFile;
  score: number;
  unread: number;
  onOpen(app: AppId): void;
  onPro(feature: 'live_witness' | 'room_scan'): void;
  onExit?: () => void;
}

const GRID: { id: AppId; label: string }[] = [
  { id: 'messages', label: 'Messages' },
  { id: 'photos', label: 'Photos' },
  { id: 'phone', label: 'Phone' },
  { id: 'bank', label: 'Bank' },
  { id: 'mail', label: 'Mail' },
  { id: 'calendar', label: 'Calendar' },
  { id: 'circle', label: 'Inner circle' },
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
        <span>Case {c.number}: {c.title}</span>
        {onExit && <button className="link" onClick={onExit}>Leave case</button>}
      </div>
      <div className="app-grid">
        {GRID.map((a) => (
          <button key={a.id} className={`app-icon app-${a.id}`} onClick={() => onOpen(a.id)}>
            <span className="glyph"><Glyph name={a.id} /></span>
            {a.label}
          </button>
        ))}
        <button className="app-icon app-live" onClick={() => onPro('live_witness')} aria-label="Talk to the witness live (Pro)">
          <span className="glyph"><Glyph name="live" /></span>
          <span className="pro-badge">Pro</span>
          Live witness
        </button>
        <button className="app-icon app-scan" onClick={() => onPro('room_scan')} aria-label="Scan your own room (Pro)">
          <span className="glyph"><Glyph name="scan" /></span>
          <span className="pro-badge">Pro</span>
          Room scan
        </button>
      </div>
      <div className="dock">
        <button className="app-icon app-witness" onClick={() => onOpen('witness')}>
          <span className="glyph"><Glyph name="witness" /></span>
          {unread > 0 && <span className="badge" aria-label={`${unread} unread`}>{unread}</span>}
          {witness.name.split(' ')[0]}
          <span className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{witness.name}</span>
        </button>
        <button className="app-icon app-notes" onClick={() => onOpen('notes')}>
          <span className="glyph"><Glyph name="notes" /></span>
          Case notes
        </button>
      </div>
    </div>
  );
}
