import { useEffect, useState, type FormEvent } from 'react';
import type { CaseFile } from '../cases/types';
import type { CaseRun } from '../game/progress';
import { caseScore, cleanCount } from '../game/scoring';
import { track } from '../lib/analytics';
import { formatDuration } from '../lib/format';
import { t } from '../i18n';
import {
  compareEntries, loadBoard, loadNickname, loadPosted, postResult, type BoardEntry,
} from '../lib/leaderboard';

type Deps = Parameters<typeof postResult>[1] & Parameters<typeof loadBoard>[1];

const same = (a: BoardEntry, b: BoardEntry | null) =>
  !!b && a.nickname === b.nickname && a.clean === b.clean && a.timeSec === b.timeSec && a.score === b.score;

export function Leaderboard({ c, run, deps }: { c: CaseFile; run: CaseRun; deps?: Deps }) {
  const clean = cleanCount(run.puzzles);
  const timeSec = Math.round((run.activeMs ?? 0) / 1000);
  const [board, setBoard] = useState<BoardEntry[] | null | 'loading'>('loading');
  const [posted, setPosted] = useState<BoardEntry | null>(() => loadPosted(c.id));
  const [nickname, setNickname] = useState(loadNickname);
  const [status, setStatus] = useState<'idle' | 'sending' | 'invalid' | 'error'>('idle');

  useEffect(() => {
    let live = true;
    loadBoard(c.id, deps).then((b) => { if (live) setBoard(b); });
    return () => { live = false; };
  }, [c.id, deps, posted]);

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    setStatus('sending');
    const entry: BoardEntry = { caseId: c.id, nickname, clean, score: caseScore(run.puzzles), timeSec };
    const r = await postResult(entry, deps);
    if (r === 'ok') {
      track('leaderboard_posted', { case_id: c.id, clean });
      setStatus('idle');
      setPosted(loadPosted(c.id));
    } else {
      setStatus(r);
    }
  };

  const rows = Array.isArray(board) ? board : [];
  const myIndex = rows.findIndex((r) => same(r, posted));
  const canPost = run.ranked === true && !posted;

  return (
    <section className="board" aria-labelledby="board-title">
      <h2 id="board-title">{t('lb.title')}</h2>
      <p className="muted">{t('lb.explain')}</p>

      <div className="board-run">
        <div><span className="board-num" data-testid="run-clean">{t('lb.cleanOf', { n: clean, total: c.puzzles.length })}</span><span className="muted">{t('lb.cleanLabel')}</span></div>
        <div><span className="board-num" data-testid="run-time">{formatDuration(timeSec) || '0s'}</span><span className="muted">{t('lb.timeLabel')}</span></div>
      </div>

      {canPost && (
        <form className="board-form" onSubmit={submit}>
          <label htmlFor="board-nick">{t('lb.nickname')}</label>
          <div className="board-form-row">
            <input id="board-nick" value={nickname} maxLength={20} autoComplete="nickname" onChange={(e) => { setNickname(e.target.value); setStatus('idle'); }} />
            <button className="btn red" type="submit" disabled={status === 'sending' || !nickname.trim()}>{t('lb.post')}</button>
          </div>
          <p className="muted small">{t('lb.public')}</p>
          {status === 'invalid' && <div role="alert" className="feedback wrong">{t('lb.invalid')}</div>}
          {status === 'error' && <div role="alert" className="feedback wrong">{t('lb.error')}</div>}
        </form>
      )}
      {posted && (
        <p className="feedback good">{t('lb.posted', { name: posted.nickname })}{myIndex >= 0 ? t('lb.rank', { n: myIndex + 1 }) : ''}</p>
      )}
      {!posted && run.ranked !== true && (
        <p className="muted">{t('lb.replay')}</p>
      )}

      {board === 'loading' && <p className="muted">{t('lb.loading')}</p>}
      {board === null && <p className="muted">{t('lb.unavailable')}</p>}
      {Array.isArray(board) && board.length === 0 && <p className="muted">{t('lb.empty')}</p>}
      {rows.length > 0 && (
        <ol className="board-list">
          {[...rows].sort(compareEntries).map((r, i) => (
            <li key={`${r.nickname}-${r.timeSec}-${i}`} data-testid="board-row" className={i === myIndex ? 'mine' : undefined}>
              <span className="board-rank">{i + 1}</span>
              <span className="board-name">{r.nickname}{i === myIndex ? t('lb.you') : ''}</span>
              <span className="board-clean">{r.clean}/{c.puzzles.length}</span>
              <span className="board-time">{formatDuration(r.timeSec)}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
