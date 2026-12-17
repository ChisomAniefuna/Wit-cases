import { AppBar } from '../ui/AppBar';
import { byNewest, formatDateTime } from '../lib/format';
import { EvidenceItem } from './EvidenceItem';
import type { AppProps } from './types';
import { t } from '../i18n';

export const VIDEO_APP = 'YouTube';

/** The video app's watch history, newest first, with how far each video got. */
export function Videos({ c, visible, picking, onPick, onBack }: AppProps) {
  const videos = (c.phone.videos ?? []).filter((v) => visible.has(v.id)).sort(byNewest((v) => v.at));
  return (
    <>
      <AppBar title={VIDEO_APP} onBack={onBack} backLabel={t('nav.home')} />
      <div className="scroll">
        <div className="section-label">{t('vid.history')}</div>
        {videos.length === 0 && <p className="empty">{t('vid.empty')}</p>}
        {videos.map((v) => (
          <EvidenceItem key={v.id} id={v.id} picking={picking} onPick={onPick}>
            <div className="row vid-row">
              <div className="vid-thumb" aria-hidden="true">
                <span className="vid-play" />
                <span className="vid-bar" style={{ width: `${v.watchedPct}%` }} />
              </div>
              <div className="main">
                <div className="title">{v.title}</div>
                <div className="sub">{v.channel}</div>
                <div className="sub">{formatDateTime(v.at, c)} · {t('vid.watched', { n: v.watchedPct })}</div>
              </div>
            </div>
          </EvidenceItem>
        ))}
      </div>
    </>
  );
}
