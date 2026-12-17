import type { CaseFile } from '../cases/types';
import { freshPuzzle, type PuzzleState } from './scoring';

export interface CaseRun {
  chatNodeId: string; chatLog: string[]; puzzles: Record<string, PuzzleState>; caughtLies: string[]; finished: boolean;
  typed?: Record<string, string>; // player node id -> what the player typed instead of the preset reply
  activeMs?: number; // time spent with the case open on screen
  ranked?: boolean; // set when the run finishes: true only for the first time the case is closed
}
export interface CaseProgress { bestScore: number; finishedOnce: boolean; run: CaseRun | null }
export interface Progress { version: 1; cases: Record<string, CaseProgress> }
export const STORAGE_KEY = 'witness.progress.v1';

export const emptyProgress = (): Progress => ({ version: 1, cases: {} });

function defaultStorage(): Storage | undefined {
  try { return window.localStorage; } catch { return undefined; }
}

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const isStrArr = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === 'string');

function isPuzzleState(v: unknown): v is PuzzleState {
  return isObj(v) && typeof v.attempts === 'number' && typeof v.points === 'number' && ['open', 'solved', 'skipped'].includes(v.status as string);
}

function isRun(v: unknown): v is CaseRun {
  return isObj(v)
    && typeof v.chatNodeId === 'string'
    && isStrArr(v.chatLog)
    && isObj(v.puzzles) && Object.values(v.puzzles).every(isPuzzleState)
    && isStrArr(v.caughtLies)
    && typeof v.finished === 'boolean';
}

export function loadProgress(storage: Storage | undefined = defaultStorage()): Progress {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    const data: unknown = JSON.parse(raw);
    if (!isObj(data) || data.version !== 1 || !isObj(data.cases)) return emptyProgress();
    const cases: Record<string, CaseProgress> = {};
    for (const [id, entry] of Object.entries(data.cases)) {
      if (!isObj(entry)) continue;
      cases[id] = {
        bestScore: typeof entry.bestScore === 'number' ? entry.bestScore : 0,
        finishedOnce: entry.finishedOnce === true,
        run: isRun(entry.run) ? cleanRun(entry.run) : null,
      };
    }
    return { version: 1, cases };
  } catch {
    return emptyProgress();
  }
}

function cleanRun(run: CaseRun): CaseRun {
  let out = run;
  if (run.typed !== undefined) {
    const ok = isObj(run.typed) && Object.values(run.typed).every((v) => typeof v === 'string');
    out = { ...out, typed: ok ? run.typed : {} };
  }
  if (run.activeMs !== undefined && !(typeof run.activeMs === 'number' && Number.isFinite(run.activeMs) && run.activeMs >= 0)) out = { ...out, activeMs: 0 };
  if (run.ranked !== undefined && typeof run.ranked !== 'boolean') out = { ...out, ranked: false };
  return out;
}

export function saveProgress(p: Progress, storage: Storage | undefined = defaultStorage()): void {
  try { storage?.setItem(STORAGE_KEY, JSON.stringify(p)); } catch { /* storage full or blocked: play on without saving */ }
}

function entry(p: Progress, id: string): CaseProgress {
  return p.cases[id] ?? { bestScore: 0, finishedOnce: false, run: null };
}

export function freshRun(c: CaseFile): CaseRun {
  return {
    chatNodeId: c.chat.start,
    chatLog: [],
    puzzles: Object.fromEntries(c.puzzles.map((pz) => [pz.id, freshPuzzle()])),
    caughtLies: [],
    finished: false,
  };
}

export function startRun(p: Progress, c: CaseFile): Progress {
  return { ...p, cases: { ...p.cases, [c.id]: { ...entry(p, c.id), run: freshRun(c) } } };
}

export function finishRun(p: Progress, caseId: string, score: number): Progress {
  const e = entry(p, caseId);
  return {
    ...p,
    cases: {
      ...p.cases,
      [caseId]: { bestScore: Math.max(e.bestScore, score), finishedOnce: true, run: e.run ? { ...e.run, finished: true, ranked: !e.finishedOnce } : null },
    },
  };
}

export type LockReason = 'not-released' | 'previous-unfinished' | null;

/**
 * Whether cases wait for their release date and for the previous case to be finished.
 * Off: every case is open to every player. Set to true to bring the weekly drip back.
 */
export const CASE_LOCKS = false;
let locksOn = CASE_LOCKS;
/** For tests only: turn the locks on or off. */
export function setCaseLocks(on: boolean) { locksOn = on; }
export function caseLocksOn(): boolean { return locksOn; }

// A testing switch: dev builds can open every case (?open=all). Players never see it.
let openAll = false;
export function setOpenAll(on: boolean) { openAll = on; }

export function lockReason(c: CaseFile, all: CaseFile[], p: Progress, today: string): LockReason {
  if (openAll || !locksOn) return null;
  if (today < c.releaseDate) return 'not-released';
  const earlier = all.filter((o) => o.number < c.number).sort((a, b) => b.number - a.number)[0];
  if (earlier && !p.cases[earlier.id]?.finishedOnce) return 'previous-unfinished';
  return null;
}
