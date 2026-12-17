import { AppBar } from '../ui/AppBar';
import { byNewest, formatDateTime } from '../lib/format';
import type { AppProps } from './types';
import { t } from '../i18n';

export const FEED_APP = 'Gist';

const initial = (name: string) => name.replace(/[^\p{L}\p{N}]/gu, '').slice(0, 1).toUpperCase();

/**
 * The public feed: strangers posting under the tag trending around the case.
 * It is colour and public mood, not evidence, so nothing here can be attached.
 */
export function Feed({ c, onBack }: AppProps) {
  const feed = c.phone.feed;
  const posts = [...(feed?.posts ?? [])].sort(byNewest((x) => x.at));
  const compact = new Intl.NumberFormat(c.setting.locale, { notation: 'compact', maximumFractionDigits: 1 });
  return (
    <>
      <AppBar title={FEED_APP} onBack={onBack} backLabel={t('nav.home')} />
      <div className="scroll">
        {feed && (
          <div className="feed-trend">
            <div className="sub">{t('feed.trending', { place: feed.place })}</div>
            <div className="feed-tag">{feed.tag}</div>
            <div className="sub">{t('feed.posts', { n: compact.format(feed.total) })}</div>
          </div>
        )}
        {posts.length === 0 && <p className="empty">{t('feed.empty')}</p>}
        {posts.map((x, i) => (
          <article key={`${x.handle}-${x.at}-${i}`} className="feed-post">
            <span className="post-av feed-av" aria-hidden="true">{initial(x.name)}</span>
            <div className="feed-main">
              <div className="feed-head">
                <b>{x.name}</b> <span className="sub">{x.handle} · {formatDateTime(x.at, c)}</span>
              </div>
              <p className="feed-text">{x.text}</p>
              {x.quote && (
                <div className="feed-quote">
                  <div className="feed-head"><b>{x.quote.name}</b> <span className="sub">{x.quote.handle}</span></div>
                  <p>{x.quote.text}</p>
                </div>
              )}
              <div className="feed-stats sub" aria-label={`${x.reposts} / ${x.likes}`}>
                <span>↻ {compact.format(x.reposts)}</span>
                <span>♥ {compact.format(x.likes)}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
