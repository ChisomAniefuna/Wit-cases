import type { CaseFile, ItemId, Puzzle } from '../cases/types';
import { canSkip, nextMaxPoints, type AttemptResult, type PuzzleState } from '../game/scoring';
import { describeItem } from '../lib/describe';

export interface Draft { puzzleId: string; answer?: string; proof?: ItemId; result?: AttemptResult; points?: number }

interface Props {
  c: CaseFile;
  puzzle: Puzzle;
  index: number;
  state: PuzzleState;
  draft: Draft;
  statements: { statementId: string; text: string }[];
  onAnswer(answer: string): void;
  onPick(kind: 'answer' | 'proof'): void;
  onSubmit(): void;
  onSkip(): void;
  onClose(): void;
}

export function AnswerSheet({ c, puzzle, index, state, draft, statements, onAnswer, onPick, onSubmit, onSkip, onClose }: Props) {
  const solved = state.status !== 'open';
  const isLie = puzzle.kind === 'lie';
  const tap = !isLie && c.answerMode === 'tap';

  return (
    <div className="sheet-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sheet" role="dialog" aria-label={`Puzzle ${index + 1}`}>
        <div className="grab" />
        <h3>{isLie ? 'Catch the lie' : `Puzzle ${index + 1}`}</h3>
        <p className="prompt">{puzzle.prompt}</p>

        {draft.result && draft.result !== 'wrong' ? (
          <>
            <div className="feedback good">
              {draft.result === 'full' ? 'Correct, and your proof holds.' : 'Right answer, but that proof does not prove it.'} +{draft.points}
              {isLie && <><br />The witness has been told. Check your chat.</>}
            </div>
            <div className="actions"><button className="btn block" onClick={onClose}>Done</button></div>
          </>
        ) : solved ? (
          <>
            <div className="feedback good">{state.status === 'skipped' ? 'Skipped.' : `Solved. +${state.points}`}</div>
            <div className="actions"><button className="btn block" onClick={onClose}>Done</button></div>
          </>
        ) : (
          <>
            <div className="step">{isLie ? '1. The false statement' : '1. Your answer'}</div>
            {isLie && (statements.length
              ? statements.map((s) => (
                <button key={s.statementId} className="choice" aria-pressed={draft.answer === s.statementId} onClick={() => onAnswer(s.statementId)}>{s.text}</button>
              ))
              : <p className="muted">The witness has not said anything you can test yet.</p>)}
            {!isLie && !tap && puzzle.options?.map((o) => (
              <button key={o.id} className="choice" aria-pressed={draft.answer === o.id} onClick={() => onAnswer(o.id)}>{o.text}</button>
            ))}
            {tap && (
              <>
                {draft.answer && <div className="attached">{describeItem(c, draft.answer)}</div>}
                <button className="btn ghost block" onClick={() => onPick('answer')}>{draft.answer ? 'Change answer' : 'Choose answer'}</button>
              </>
            )}

            <div className="step">2. Your proof</div>
            {draft.proof && <div className="attached">{describeItem(c, draft.proof)}</div>}
            <button className="btn ghost block" onClick={() => onPick('proof')}>{draft.proof ? 'Change proof' : 'Attach proof'}</button>

            {draft.result === 'wrong' && (
              <div className="feedback wrong">Not quite. Try again. Your next attempt is worth up to {nextMaxPoints(state)} points.</div>
            )}
            <div className="actions">
              <button className="btn red block" disabled={!draft.answer || !draft.proof} onClick={onSubmit}>Submit</button>
              {canSkip(state) && <button className="btn ghost block" onClick={onSkip}>Skip for 0</button>}
              <button className="btn ghost block" onClick={onClose}>Close</button>
            </div>
            <p className="muted" style={{ fontSize: 12, marginTop: 10 }}>
              Up to {nextMaxPoints(state)} points. Wrong answers lower what this puzzle is worth.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
