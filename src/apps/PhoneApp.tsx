import { useState } from 'react';
import { AppBar } from '../ui/AppBar';
import { Avatar } from '../ui/Avatar';
import { byNewest, formatDateTime, formatDuration } from '../lib/format';
import { EvidenceItem } from './EvidenceItem';
import type { AppProps } from './types';

const DIR = { in: 'Incoming', out: 'Outgoing', missed: 'Missed' } as const;

export function PhoneApp({ c, visible, picking, onPick, onBack }: AppProps) {
  const [tab, setTab] = useState<'recents' | 'favourites'>('recents');
  const calls = c.phone.calls.filter((k) => visible.has(k.id)).sort(byNewest((k) => k.at));
  const favourites = c.people.filter((p) => p.favourite && visible.has(p.id));
  const person = (id: string) => c.people.find((p) => p.id === id);

  return (
    <>
      <AppBar title="Phone" onBack={onBack} backLabel="Home" />
      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'recents'} onClick={() => setTab('recents')}>Recents</button>
        <button role="tab" aria-selected={tab === 'favourites'} onClick={() => setTab('favourites')}>Favourites</button>
      </div>
      <div className="scroll">
        {tab === 'recents' && (calls.length ? calls.map((k) => {
          const who = person(k.personId);
          return (
            <EvidenceItem key={k.id} id={k.id} picking={picking} onPick={onPick}>
              <div className="row">
                <Avatar name={who?.name ?? '?'} src={who?.avatar} />
                <div className="main">
                  <div className="title" style={k.direction === 'missed' ? { color: 'var(--red)' } : undefined}>{who?.name ?? 'Unknown'}</div>
                  <div className="sub">{DIR[k.direction]}{k.durationSec ? ` · ${formatDuration(k.durationSec)}` : ''}</div>
                </div>
                <div className="side">{formatDateTime(k.at, c)}</div>
              </div>
            </EvidenceItem>
          );
        }) : <p className="empty">No recent calls.</p>)}
        {tab === 'favourites' && (favourites.length ? favourites.map((p) => (
          <EvidenceItem key={p.id} id={p.id} picking={picking} onPick={onPick}>
            <div className="row">
              <Avatar name={p.name} src={p.avatar} />
              <div className="main"><div className="title">{p.name}</div><div className="sub">{p.relation}</div></div>
            </div>
          </EvidenceItem>
        )) : <p className="empty">No favourites.</p>)}
      </div>
    </>
  );
}
