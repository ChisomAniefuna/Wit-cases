import { useState } from 'react';
import { AppBar } from '../ui/AppBar';
import { Avatar } from '../ui/Avatar';
import { byNewest, formatDateTime, formatTime, formatDate } from '../lib/format';
import { EvidenceItem } from './EvidenceItem';
import type { AppProps } from './types';
import { t } from '../i18n';

export function Messages({ c, visible, picking, onPick, onBack }: AppProps) {
  const [open, setOpen] = useState<string | null>(null);
  const threads = c.phone.threads
    .map((t) => ({ t, msgs: t.messages.filter((m) => visible.has(m.id)).sort((a, b) => a.at.localeCompare(b.at)) }))
    .filter((x) => x.msgs.length)
    .sort(byNewest((x) => x.msgs.at(-1)!.at));
  const person = (id: string) => c.people.find((p) => p.id === id);
  const current = threads.find((x) => x.t.id === open);

  if (current) {
    const who = person(current.t.personId);
    let lastDay = '';
    return (
      <>
        <AppBar title={who?.name ?? t('unknown')} onBack={() => setOpen(null)} backLabel={t('app.messages')} />
        <div className="scroll">
          <div className="thread">
            {current.msgs.map((m) => {
              const mine = m.from === 'me';
              const day = formatDate(m.at, c);
              const sep = day !== lastDay ? <div className="day-sep" key={`d-${m.id}`}>{(lastDay = day)}</div> : null;
              return [
                sep,
                <EvidenceItem key={m.id} id={m.id} picking={picking} onPick={onPick} className={mine ? 'mine' : ''}>
                  <div className={`bubble ${mine ? 'me' : 'them'}`}>
                    {m.text}
                    <span className="t">{formatTime(m.at, c)}</span>
                  </div>
                </EvidenceItem>,
              ];
            })}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <AppBar title={t('app.messages')} onBack={onBack} backLabel={t('nav.home')} />
      <div className="scroll">
        {threads.length === 0 && <p className="empty">{t('msg.empty')}</p>}
        {threads.map(({ t: th, msgs }) => {
          const who = person(th.personId);
          const last = msgs.at(-1)!;
          return (
            <button key={th.id} className="row" onClick={() => setOpen(th.id)}>
              <Avatar name={who?.name ?? '?'} src={who?.avatar} />
              <span className="main">
                <span className="title" style={{ display: 'block' }}>{who?.name ?? t('unknown')}</span>
                <span className="sub" style={{ display: 'block' }}>{last.from === 'me' ? t('msg.you') : ''}{last.text}</span>
              </span>
              <span className="side">{formatDateTime(last.at, c)}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
