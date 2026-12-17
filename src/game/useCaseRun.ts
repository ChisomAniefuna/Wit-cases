import { useCallback, useMemo, useRef, useState } from 'react';
import type { CaseFile, ItemId } from '../cases/types';
import { advance, freeChoiceIndex, followUpFor, statementsInLog } from './chat';
import { finishRun, loadProgress, saveProgress, startRun, type CaseRun, type Progress } from './progress';
import { applyAttempt, caseScore, judge, skip, type AttemptResult } from './scoring';
import { isUnlocked, visibleItemIds } from './visibility';

/** Plays the chat forward from where the run stopped (used for a new run). */
function playOpening(c: CaseFile, run: CaseRun): CaseRun {
  if (run.chatLog.length) return run;
  const { log, stopAt } = advance(c.chat, c.chat.start);
  return { ...run, chatLog: log.map((n) => n.id), chatNodeId: stopAt.id };
}

function withRun(p: Progress, c: CaseFile, run: CaseRun): Progress {
  return { ...p, cases: { ...p.cases, [c.id]: { ...p.cases[c.id], run } } };
}

function initial(c: CaseFile): Progress {
  let p = loadProgress();
  const existing = p.cases[c.id]?.run;
  if (!existing || !Object.keys(existing.puzzles).every((id) => c.puzzles.some((pz) => pz.id === id))) {
    p = startRun(p, c); // no run, or a run saved against an older version of the case
  }
  p = withRun(p, c, playOpening(c, p.cases[c.id].run!));
  saveProgress(p);
  return p;
}

export const MAX_TYPED = 280;
/** Longest single step of playing time we accept; anything bigger is a sleeping device, not play. */
export const MAX_TIME_STEP_MS = 60_000;

export function chatHasEnded(c: CaseFile, run: CaseRun): boolean {
  return run.chatLog.some((id) => c.chat.nodes.find((n) => n.id === id)?.end);
}

export function useCaseRun(c: CaseFile) {
  const [progress, setProgress] = useState<Progress>(() => initial(c));
  const ref = useRef(progress);

  const commit = useCallback((next: Progress) => {
    ref.current = next;
    saveProgress(next);
    setProgress(next);
  }, []);

  const current = () => ref.current.cases[c.id].run!;

  const choose = useCallback((choiceIndex: number) => {
    const run = current();
    const { log, stopAt } = advance(c.chat, run.chatNodeId, choiceIndex);
    if (!log.length) return;
    commit(withRun(ref.current, c, { ...run, chatLog: [...run.chatLog, ...log.map((n) => n.id)], chatNodeId: stopAt.id }));
  }, [c, commit]);

  /** A reply the player typed. The witness answers with the node's free branch; the bubble shows the typed text. */
  const say = useCallback((text: string) => {
    const clean = text.trim().slice(0, MAX_TYPED);
    if (!clean) return;
    const run = current();
    const index = freeChoiceIndex(c.chat, run.chatNodeId);
    if (index === null) return;
    const { log, stopAt } = advance(c.chat, run.chatNodeId, index);
    if (!log.length) return;
    commit(withRun(ref.current, c, {
      ...run,
      chatLog: [...run.chatLog, ...log.map((n) => n.id)],
      chatNodeId: stopAt.id,
      typed: { ...(run.typed ?? {}), [log[0].id]: clean },
    }));
  }, [c, commit]);

  const answer = useCallback((puzzleId: string, ans: string, proof: ItemId): AttemptResult => {
    const run = current();
    const pz = c.puzzles.find((p) => p.id === puzzleId);
    const state = run.puzzles[puzzleId];
    if (!pz || !state || state.status !== 'open' || run.finished || !isUnlocked(pz.unlock, run)) return 'wrong';
    const visible = visibleItemIds(c, run);
    if (!visible.has(proof)) return 'wrong';
    if (pz.kind === 'lie' && !statementsInLog(c.chat, run.chatLog).some((s) => s.statementId === ans)) return 'wrong';
    if (pz.kind === 'question' && c.answerMode === 'tap' && !visible.has(ans)) return 'wrong';

    const result = judge(pz, ans, proof);
    let next: CaseRun = { ...run, puzzles: { ...run.puzzles, [puzzleId]: applyAttempt(state, result) } };
    if (pz.kind === 'lie' && result !== 'wrong' && !next.caughtLies.includes(pz.answer)) {
      next = { ...next, caughtLies: [...next.caughtLies, pz.answer] };
      const follow = followUpFor(c.chat, puzzleId);
      if (follow) {
        const { log, stopAt } = advance(c.chat, follow);
        next = { ...next, chatLog: [...next.chatLog, ...log.map((n) => n.id)], chatNodeId: stopAt.id };
      }
    }
    commit(withRun(ref.current, c, next));
    return result;
  }, [c, commit]);

  const skipPuzzle = useCallback((puzzleId: string) => {
    const run = current();
    const state = run.puzzles[puzzleId];
    if (!state) return;
    const next = skip(state);
    if (next === state) return;
    commit(withRun(ref.current, c, { ...run, puzzles: { ...run.puzzles, [puzzleId]: next } }));
  }, [c, commit]);

  const addTime = useCallback((ms: number) => {
    if (!(ms > 0) || ms > MAX_TIME_STEP_MS) return;
    const run = current();
    if (run.finished) return;
    commit(withRun(ref.current, c, { ...run, activeMs: (run.activeMs ?? 0) + Math.round(ms) }));
  }, [c, commit]);

  const finish = useCallback(() => {
    const run = current();
    if (run.finished) return;
    commit(finishRun(ref.current, c.id, caseScore(run.puzzles)));
  }, [c, commit]);

  const restart = useCallback(() => {
    const p = startRun(ref.current, c);
    commit(withRun(p, c, playOpening(c, p.cases[c.id].run!)));
  }, [c, commit]);

  const run = progress.cases[c.id].run!;
  const visible = useMemo(() => visibleItemIds(c, run), [c, run]);
  return {
    run,
    visible,
    score: caseScore(run.puzzles),
    bestScore: progress.cases[c.id].bestScore,
    chatEnded: chatHasEnded(c, run),
    choose,
    say,
    answer,
    skipPuzzle,
    addTime,
    finish,
    restart,
  };
}

export type CaseRunApi = ReturnType<typeof useCaseRun>;
