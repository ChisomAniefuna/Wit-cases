import { useState } from 'react';
import type { Mail as MailT } from '../cases/types';
import { AppBar } from '../ui/AppBar';
import { byNewest, formatDateTime } from '../lib/format';
import { EvidenceItem } from './EvidenceItem';
import type { AppProps } from './types';
import { t, type UiKey } from '../i18n';

const FOLDERS: { id: MailT['folder']; label: UiKey }[] = [
  { id: 'inbox', label: 'mail.inbox' },
  { id: 'sent', label: 'mail.sent' },
  { id: 'archive', label: 'mail.archive' },
];

export function Mail({ c, visible, picking, onPick, onBack }: AppProps) {
  const [folder, setFolder] = useState<MailT['folder']>('inbox');
  const [open, setOpen] = useState<string | null>(null);
  const all = c.phone.mail.filter((m) => visible.has(m.id));
  const mails = all.filter((m) => m.folder === folder).sort(byNewest((m) => m.at));
  const folders = FOLDERS.filter((f) => f.id !== 'archive' || all.some((m) => m.folder === 'archive'));
  const current = all.find((m) => m.id === open);

  if (current) {
    return (
      <>
        <AppBar title={t(FOLDERS.find((f) => f.id === current.folder)!.label)} onBack={() => setOpen(null)} backLabel={t('app.mail')} />
        <div className="scroll">
          <EvidenceItem id={current.id} picking={picking} onPick={onPick}>
            <div className="mail-view">
              <h3>{current.subject}</h3>
              <div className="hdr">{t('mail.from', { who: current.from })}<br />{t('mail.to', { who: current.to })}<br />{formatDateTime(current.at, c)}</div>
              <div className="body">{current.body}</div>
            </div>
          </EvidenceItem>
        </div>
      </>
    );
  }

  return (
    <>
      <AppBar title={t('app.mail')} onBack={onBack} backLabel={t('nav.home')} />
      <div className="tabs" role="tablist">
        {folders.map((f) => (
          <button key={f.id} role="tab" aria-selected={folder === f.id} onClick={() => setFolder(f.id)}>{t(f.label)}</button>
        ))}
      </div>
      <div className="scroll">
        {mails.length === 0 && <p className="empty">{t('mail.empty')}</p>}
        {mails.map((m) => (
          <EvidenceItem key={m.id} id={m.id} picking={picking} onPick={onPick} onOpen={() => setOpen(m.id)}>
            <div className="row">
              <div className="main">
                <div className="title">{m.folder === 'sent' ? t('mail.to', { who: m.to }) : m.from}</div>
                <div className="sub" style={{ color: 'var(--ink)' }}>{m.subject}</div>
                <div className="sub">{m.body}</div>
              </div>
              <div className="side">{formatDateTime(m.at, c)}</div>
            </div>
          </EvidenceItem>
        ))}
      </div>
    </>
  );
}
