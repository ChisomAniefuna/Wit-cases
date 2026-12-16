import { AppBar } from '../ui/AppBar';
import { byNewest, formatDate, formatTime } from '../lib/format';
import { EvidenceItem } from './EvidenceItem';
import type { AppProps } from './types';

export function Calendar({ c, visible, picking, onPick, onBack }: AppProps) {
  const events = c.phone.calendar.filter((e) => visible.has(e.id)).sort(byNewest((e) => e.start));
  return (
    <>
      <AppBar title="Calendar" onBack={onBack} backLabel="Home" />
      <div className="scroll">
        {events.length === 0 && <p className="empty">No events.</p>}
        {events.map((e) => (
          <EvidenceItem key={e.id} id={e.id} picking={picking} onPick={onPick}>
            <div className="row">
              <div style={{ width: 64, flex: 'none', fontSize: 12, color: 'var(--gold)' }}>{formatDate(e.start, c)}</div>
              <div className="main">
                <div className="title">{e.title}</div>
                <div className="sub">{formatTime(e.start, c)} to {formatTime(e.end, c)}{e.place ? ` · ${e.place}` : ''}</div>
              </div>
            </div>
          </EvidenceItem>
        ))}
      </div>
    </>
  );
}
