import { AppBar } from '../ui/AppBar';
import { byNewest, formatDateTime } from '../lib/format';
import { EvidenceItem } from './EvidenceItem';
import type { AppProps } from './types';
import { t } from '../i18n';

export const SOCIAL_APP = 'Instagram';

/** The social app's feed: the owner's posts and friends' posts, newest first. */
export function Social({ c, visible, picking, onPick, onBack }: AppProps) {
  const social = c.phone.social;
  const posts = (social?.posts ?? []).filter((x) => visible.has(x.id)).sort(byNewest((x) => x.at));
  const name = (pid: string) => (pid === 'me' ? social?.handle ?? '' : c.people.find((p) => p.id === pid)?.name ?? '');
  const num = new Intl.NumberFormat(c.setting.locale);
  return (
    <>
      <AppBar title={SOCIAL_APP} onBack={onBack} backLabel={t('nav.home')} />
      <div className="scroll">
        {posts.length === 0 && <p className="empty">{t('post.empty')}</p>}
        {posts.map((x) => (
          <EvidenceItem key={x.id} id={x.id} picking={picking} onPick={onPick} className="post">
            <div className="post-head">
              <span className="post-av" aria-hidden="true">{name(x.personId).replace('@', '').slice(0, 1).toUpperCase()}</span>
              <div>
                <div className="title">{name(x.personId)}</div>
                <div className="sub">{formatDateTime(x.at, c)}{x.place ? ` · ${x.place}` : ''}</div>
              </div>
            </div>
            {x.src && <img className="post-img" src={x.src} alt={x.caption} loading="lazy" />}
            <div className="post-body">
              <div className="post-likes">{t('post.likes', { n: num.format(x.likes) })}</div>
              <p><b>{name(x.personId)}</b> {x.caption}</p>
              {x.comments.map((cm, i) => <p key={i} className="post-cm"><b>{cm.from}</b> {cm.text}</p>)}
            </div>
          </EvidenceItem>
        ))}
      </div>
    </>
  );
}
