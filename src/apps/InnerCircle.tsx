import { useState } from 'react';
import { AppBar } from '../ui/AppBar';
import { Avatar } from '../ui/Avatar';
import { EvidenceItem } from './EvidenceItem';
import type { AppProps } from './types';
import { t } from '../i18n';

export function InnerCircle({ c, visible, picking, onPick, onBack }: AppProps) {
  const [open, setOpen] = useState<string | null>(null);
  const people = c.people.filter((p) => visible.has(p.id));
  const groups = [...new Set(people.map((p) => p.relation))];
  const current = people.find((p) => p.id === open);

  if (current) {
    return (
      <>
        <AppBar title={current.name} onBack={() => setOpen(null)} backLabel={t('app.circle')} />
        <div className="scroll">
          <EvidenceItem id={current.id} picking={picking} onPick={onPick}>
            <div className="person-view">
              <Avatar name={current.name} src={current.avatar} large />
              <h3>{current.name}</h3>
              <div className="rel">{current.relation}</div>
              <p>{current.bio}</p>
            </div>
          </EvidenceItem>
        </div>
      </>
    );
  }

  return (
    <>
      <AppBar title={t('app.circle')} onBack={onBack} backLabel={t('nav.home')} />
      <div className="scroll">
        {groups.map((g) => (
          <div key={g} role="group" aria-label={g}>
            <div className="section-label">{g}</div>
            {people.filter((p) => p.relation === g).map((p) => (
              <EvidenceItem key={p.id} id={p.id} picking={picking} onPick={onPick} onOpen={() => setOpen(p.id)}>
                <div className="row">
                  <Avatar name={p.name} src={p.avatar} />
                  <div className="main"><div className="title">{p.name}</div><div className="sub">{p.bio}</div></div>
                </div>
              </EvidenceItem>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
