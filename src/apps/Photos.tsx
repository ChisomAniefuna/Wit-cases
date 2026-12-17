import { useState } from 'react';
import type { Photo } from '../cases/types';
import { AppBar } from '../ui/AppBar';
import { byNewest, formatDateTime } from '../lib/format';
import { EvidenceItem } from './EvidenceItem';
import type { AppProps } from './types';
import { t } from '../i18n';

export function PhotoImage({ photo, className = 'ph' }: { photo: Photo; className?: string }) {
  if (photo.src) return <img className={className} src={photo.src} alt={photo.caption} loading="lazy" />;
  return <div className="ph-placeholder" aria-hidden="true"><span>{photo.caption}</span></div>;
}

export function Photos({ c, visible, picking, onPick, onBack }: AppProps) {
  const [open, setOpen] = useState<string | null>(null);
  const photos = c.phone.photos.filter((p) => visible.has(p.id)).sort(byNewest((p) => p.at));
  const current = photos.find((p) => p.id === open);

  if (current) {
    return (
      <>
        <AppBar title={t('photos.title')} onBack={() => setOpen(null)} backLabel={t('app.photos')} />
        <div className="scroll photo-view">
          <EvidenceItem id={current.id} picking={picking} onPick={onPick}>
            <div className="big"><PhotoImage photo={current} /></div>
          </EvidenceItem>
          <div className="info">
            <div className="cap">{current.caption}</div>
            <div className="muted">{formatDateTime(current.at, c)} · {current.place}</div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <AppBar title={t('app.photos')} onBack={onBack} backLabel={t('nav.home')} />
      <div className="scroll">
        {photos.length === 0 && <p className="empty">{t('photos.empty')}</p>}
        <div className="photo-grid">
          {photos.map((p) => (
            <EvidenceItem key={p.id} id={p.id} picking={picking} onPick={onPick} onOpen={() => setOpen(p.id)} label={p.caption}>
              <PhotoImage photo={p} />
            </EvidenceItem>
          ))}
        </div>
      </div>
    </>
  );
}
