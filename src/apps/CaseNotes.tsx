import type { CaseFile } from '../cases/types';
import type { CaseRun } from '../game/progress';
import { MAX_CASE_SCORE } from '../game/scoring';
import { isUnlocked } from '../game/visibility';
import { AppBar } from '../ui/AppBar';
import { t } from '../i18n';

interface Props {
  c: CaseFile;
  run: CaseRun;
  score: number;
  onOpenPuzzle(id: string): void;
  onClose(): void;
  onBack(): void;
}

export function CaseNotes({ c, run, score, onOpenPuzzle, onClose, onBack }: Props) {
  const allDone = c.puzzles.every((p) => run.puzzles[p.id]?.status !== 'open');
  return (
    <div className="notes">
      <AppBar title={t('app.notes')} onBack={onBack} backLabel={t('nav.home')} />
      <div className="scroll">
        <div className="total">
          <b data-testid="case-total">{score}</b><span className="muted">/ {MAX_CASE_SCORE}</span>
        </div>
        {c.puzzles.map((p, i) => {
          const s = run.puzzles[p.id];
          const locked = !isUnlocked(p.unlock, run);
          const status = locked ? t('notes.locked') : s.status === 'solved' ? `+${s.points}` : s.status === 'skipped' ? t('notes.skipped') : s.attempts ? t('notes.wrong', { n: s.attempts }) : t('notes.open');
          return (
            <button key={p.id} data-testid="puzzle-row" className={`puzzle-row${locked ? ' locked' : ''}`} disabled={locked} onClick={() => onOpenPuzzle(p.id)}>
              <span className="n">{i + 1}</span>
              <span className="q">{locked ? t('notes.lockedPrompt') : p.prompt}</span>
              <span className={`st ${s.status}`}>{status}</span>
            </button>
          );
        })}
        {allDone && (
          <div className="close-case">
            <button className="btn red block" onClick={onClose}>{t('notes.close')}</button>
          </div>
        )}
      </div>
    </div>
  );
}
