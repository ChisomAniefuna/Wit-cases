import type { ItemId, Puzzle } from '../cases/types';

export type AttemptResult = 'full' | 'half' | 'wrong';
export interface PuzzleState { attempts: number; points: number; status: 'open' | 'solved' | 'skipped' }

export const POINTS_PER_PUZZLE = 100;
export const MAX_CASE_SCORE = 1000;
const MULTIPLIERS = [1, 0.5, 0.25];

export const freshPuzzle = (): PuzzleState => ({ attempts: 0, points: 0, status: 'open' });

/** Multiplier for the attempt with this 0-based index. */
export function attemptMultiplier(attemptIndex: number): number {
  return MULTIPLIERS[Math.min(attemptIndex, MULTIPLIERS.length - 1)];
}

/** Most points the next attempt can still earn. */
export function nextMaxPoints(s: PuzzleState): number {
  return Math.round(POINTS_PER_PUZZLE * attemptMultiplier(s.attempts));
}

export function judge(p: Puzzle, answer: string, proof: ItemId): AttemptResult {
  if (answer !== p.answer) return 'wrong';
  return p.acceptedProof.includes(proof) ? 'full' : 'half';
}

export function applyAttempt(s: PuzzleState, r: AttemptResult): PuzzleState {
  if (s.status !== 'open') return s;
  if (r === 'wrong') return { ...s, attempts: s.attempts + 1 };
  const base = r === 'full' ? POINTS_PER_PUZZLE : POINTS_PER_PUZZLE / 2;
  return { attempts: s.attempts + 1, points: Math.round(base * attemptMultiplier(s.attempts)), status: 'solved' };
}

export function canSkip(s: PuzzleState): boolean {
  return s.status === 'open' && s.attempts >= 3;
}

export function skip(s: PuzzleState): PuzzleState {
  return canSkip(s) ? { ...s, points: 0, status: 'skipped' } : s;
}

/** Puzzles solved on the first try with the right proof: what the leaderboard ranks first. */
export function cleanCount(states: Record<string, PuzzleState>): number {
  return Object.values(states).filter((s) => s.status === 'solved' && s.attempts === 1 && s.points === POINTS_PER_PUZZLE).length;
}

export function caseScore(states: Record<string, PuzzleState>): number {
  return Object.values(states).reduce((sum, s) => sum + s.points, 0);
}
