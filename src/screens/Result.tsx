import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import type { CaseFile } from '../cases/types';
import { loadProgress, lockReason, saveProgress, startRun } from '../game/progress';
import { caseScore, MAX_CASE_SCORE } from '../game/scoring';
import { saveSeen } from '../game/seen';
import { track } from '../lib/analytics';
import { describeItem } from '../lib/describe';
import { releaseLabel } from '../lib/format';
import { shareResult } from '../lib/share';
import { Leaderboard } from '../ui/Leaderboard';

export function Result({ c, cases, today }: { c: CaseFile; cases: CaseFile[]; today: string }) {
  const navigate = useNavigate();
  const [shareState, setShareState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const progress = loadProgress();
  const entry = progress.cases[c.id];
  const run = entry?.run;
  if (!run?.finished) return <Navigate to={`/case/${c.id}`} replace />;

  const score = caseScore(run.puzzles);
  const missed = c.puzzles.filter((p) => (run.puzzles[p.id]?.points ?? 0) < 100);
  const next = cases.filter((o) => o.number > c.number).sort((a, b) => a.number - b.number)[0];
  const nextReason = next ? lockReason(next, cases, progress, today) : null;

  const playAgain = () => {
    saveProgress(startRun(loadProgress(), c));
    saveSeen(c.id, 0);
    navigate(`/case/${c.id}`);
  };

  const share = async () => {
    const r = await shareResult(c, score);
    if (r !== 'failed') track('result_shared', { case_id: c.id, score });
    setShareState(r === 'copied' ? 'copied' : r === 'failed' ? 'failed' : 'idle');
  };

  return (
    <div className="scroll" data-testid="result-screen">
      <div className="result">
        <div className="muted" style={{ letterSpacing: '0.16em', fontSize: 11, textTransform: 'uppercase' }}>Case {c.number} closed</div>
        <h1 style={{ fontSize: 26, marginTop: 4 }}>{c.title}</h1>
        <div className="big-score" data-testid="result-score">{score}</div>
        <div className="muted">out of {MAX_CASE_SCORE}. Your best is {Math.max(entry.bestScore, score)}.</div>

        <Leaderboard c={c} run={run} />

        <h2>What really happened</h2>
        <p className="summary">{c.reveal.summary}</p>

        <h2>The night, hour by hour</h2>
        <ol>{c.reveal.timeline.map((t) => <li key={t}>{t}</li>)}</ol>

        {missed.length > 0 && (
          <>
            <h2>Clues you missed</h2>
            <ul className="missed">
              {missed.map((p) => (
                <li key={p.id} data-testid="missed-clue">
                  <strong>{p.prompt}</strong>
                  <br />
                  {p.acceptedProof.map((id) => describeItem(c, id)).join(' · ')}
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="actions">
          <button className="btn red block" onClick={share}>Share your score</button>
          {shareState === 'copied' && <div className="feedback good">Copied</div>}
          {shareState === 'failed' && <div className="feedback wrong">Could not share. Try again.</div>}
          {next && !nextReason && <Link className="btn block" to={`/case/${next.id}`}>Next case: {next.title}</Link>}
          {next && nextReason === 'not-released' && <p className="muted" style={{ textAlign: 'center' }}>Case {next.number} opens {releaseLabel(next.releaseDate).replace('Coming ', '')}</p>}
          {!next && <p className="muted" style={{ textAlign: 'center' }}>More cases are on the way.</p>}
          <button className="btn ghost block" onClick={playAgain}>Play again</button>
          <Link className="btn ghost block" to="/cases">All cases</Link>
        </div>
      </div>
    </div>
  );
}
