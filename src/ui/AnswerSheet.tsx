import type { CaseFile, ItemId, Puzzle } from '../cases/types';
import { canSkip, nextMaxPoints, type AttemptResult, type PuzzleState } from '../game/scoring';
import { describeItem } from '../lib/describe';
import { t } from '../i18n';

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
      <div className="sheet" role="dialog" aria-label={t('sheet.puzzle', { n: index + 1 })}>
        <div className="grab" />
        <h3>{isLie ? t('sheet.lie') : t('sheet.puzzle', { n: index + 1 })}</h3>
        <p className="prompt">{puzzle.prompt}</p>

        {draft.result && draft.result !== 'wrong' ? (
          <>
            <div className="feedback good">
              {draft.result === 'full' ? t('sheet.full') : t('sheet.half')} +{draft.points}
              {isLie && <><br />{t('sheet.toldWitness')}</>}
            </div>
            <div className="actions"><button className="btn block" onClick={onClose}>{t('sheet.done')}</button></div>
          </>
        ) : solved ? (
          <>
            <div className="feedback good">{state.status === 'skipped' ? t('sheet.skippedDone') : t('sheet.solved', { n: state.points })}</div>
            <div className="actions"><button className="btn block" onClick={onClose}>{t('sheet.done')}</button></div>
          </>
        ) : (
          <>
            <div className="step">{isLie ? t('sheet.stepLie') : t('sheet.stepAnswer')}</div>
            {isLie && (statements.length
              ? statements.map((s) => (
                <button key={s.statementId} className="choice" aria-pressed={draft.answer === s.statementId} onClick={() => onAnswer(s.statementId)}>{s.text}</button>
              ))
              : <p className="muted">{t('sheet.noStatements')}</p>)}
            {!isLie && !tap && puzzle.options?.map((o) => (
              <button key={o.id} className="choice" aria-pressed={draft.answer === o.id} onClick={() => onAnswer(o.id)}>{o.text}</button>
            ))}
            {tap && (
              <>
                {draft.answer && <div className="attached">{describeItem(c, draft.answer)}</div>}
                <button className="btn ghost block" onClick={() => onPick('answer')}>{draft.answer ? t('sheet.changeAnswer') : t('sheet.chooseAnswer')}</button>
              </>
            )}

            <div className="step">{t('sheet.stepProof')}</div>
            {draft.proof && <div className="attached">{describeItem(c, draft.proof)}</div>}
            <button className="btn ghost block" onClick={() => onPick('proof')}>{draft.proof ? t('sheet.changeProof') : t('sheet.attachProof')}</button>

            {draft.result === 'wrong' && (
              <div className="feedback wrong">{t('sheet.wrong', { n: nextMaxPoints(state) })}</div>
            )}
            <div className="actions">
              <button className="btn red block" disabled={!draft.answer || !draft.proof} onClick={onSubmit}>{t('sheet.submit')}</button>
              {canSkip(state) && <button className="btn ghost block" onClick={onSkip}>{t('sheet.skip')}</button>}
              <button className="btn ghost block" onClick={onClose}>{t('sheet.close')}</button>
            </div>
            <p className="muted" style={{ fontSize: 12, marginTop: 10 }}>
              {t('sheet.upTo', { n: nextMaxPoints(state) })}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
