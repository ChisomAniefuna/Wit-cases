import { Link } from 'react-router-dom';
import type { CaseFile } from '../cases/types';
import { lockReason, type Progress } from '../game/progress';
import { releaseLabel } from '../lib/format';

export function lockLabel(c: CaseFile, all: CaseFile[], reason: ReturnType<typeof lockReason>): string {
  if (reason === 'not-released') return releaseLabel(c.releaseDate);
  const prev = all.filter((o) => o.number < c.number).sort((a, b) => b.number - a.number)[0];
  return `Finish case ${prev?.number ?? c.number - 1} first`;
}

export function CaseSelect({ cases, progress, today }: { cases: CaseFile[]; progress: Progress; today: string }) {
  return (
    <div className="scroll">
      <header className="brand">
        <Link to="/" className="brand-back">‹ About Witness</Link>
        <h1>WITNESS</h1>
        <p>A phone. A witness. A death that wasn't an accident.</p>
      </header>
      <div className="case-list" data-testid="case-list">
        {cases.length === 0 && <p className="empty">The first case files open soon.</p>}
        {cases.map((c) => {
          const reason = lockReason(c, cases, progress, today);
          const entry = progress.cases[c.id];
          const inner = (
            <>
              <div className="num">Case {c.number} · {c.setting.country}</div>
              <h2>{c.title}</h2>
              <p>{c.hook}</p>
              <div className="meta">
                {reason
                  ? lockLabel(c, cases, reason)
                  : entry?.finishedOnce
                    ? `Closed · Best ${entry.bestScore}/1000`
                    : entry?.run && !entry.run.finished
                      ? 'In progress · Continue'
                      : 'Open the case'}
              </div>
              {entry?.finishedOnce && !reason && <span className="stamp">Closed</span>}
            </>
          );
          return reason ? (
            <div key={c.id} className="case-card locked" aria-disabled="true">{inner}</div>
          ) : (
            <Link key={c.id} to={`/case/${c.id}`} className="case-card">{inner}</Link>
          );
        })}
      </div>
      <p className="footer-note">New cases arrive 30 Dec and in January.</p>
    </div>
  );
}
