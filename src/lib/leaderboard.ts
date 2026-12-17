import { MAX_CASE_SCORE, POINTS_PER_PUZZLE } from '../game/scoring';
import { getDb } from './firebase';

/** One posted result. Only a nickname is public: no email, no account. */
export interface BoardEntry { caseId: string; nickname: string; clean: number; score: number; timeSec: number }
interface Deps { write?: (e: BoardEntry) => Promise<void>; read?: (caseId: string) => Promise<unknown[]> }

export const BOARD_SIZE = 50;
export const PUZZLES_PER_CASE = MAX_CASE_SCORE / POINTS_PER_PUZZLE;
export const MIN_TIME_SEC = 60;
export const MAX_TIME_SEC = 7 * 24 * 3600;
const COLLECTION = 'leaderboard';
const POSTED_KEY = 'witness.posted.v1';
const NICK_KEY = 'witness.nickname';
const NICK_RE = /^[\p{L}\p{N}_.\- ]{2,20}$/u;

export function cleanNickname(raw: string): string | null {
  const s = raw.trim().replace(/\s+/g, ' ');
  return NICK_RE.test(s) ? s : null;
}

/** More clean answers first, then the faster time, then the higher score. */
export function compareEntries(a: BoardEntry, b: BoardEntry): number {
  return b.clean - a.clean || a.timeSec - b.timeSec || b.score - a.score;
}

const isInt = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v);

export function isValidEntry(e: unknown): e is BoardEntry {
  if (!e || typeof e !== 'object') return false;
  const x = e as Record<string, unknown>;
  return typeof x.caseId === 'string' && /^case-\d{1,2}$/.test(x.caseId)
    && typeof x.nickname === 'string' && cleanNickname(x.nickname) === x.nickname
    && isInt(x.clean) && x.clean >= 0 && x.clean <= PUZZLES_PER_CASE
    && isInt(x.score) && x.score <= MAX_CASE_SCORE && x.score >= x.clean * POINTS_PER_PUZZLE
    && isInt(x.timeSec) && x.timeSec >= MIN_TIME_SEC && x.timeSec <= MAX_TIME_SEC;
}

const pick = (e: BoardEntry): BoardEntry => ({ caseId: e.caseId, nickname: e.nickname, clean: e.clean, score: e.score, timeSec: e.timeSec });

async function firestoreWrite(e: BoardEntry): Promise<void> {
  const [db, { addDoc, collection, serverTimestamp }] = await Promise.all([getDb(), import('firebase/firestore')]);
  await addDoc(collection(db, COLLECTION), { ...e, createdAt: serverTimestamp() });
}

async function firestoreRead(caseId: string): Promise<unknown[]> {
  const [db, { collection, getDocs, limit, orderBy, query, where }] = await Promise.all([getDb(), import('firebase/firestore')]);
  const snap = await getDocs(query(collection(db, COLLECTION), where('caseId', '==', caseId), orderBy('clean', 'desc'), orderBy('timeSec', 'asc'), limit(BOARD_SIZE)));
  return snap.docs.map((d) => d.data());
}

export async function postResult(entry: BoardEntry, deps: Deps = {}): Promise<'ok' | 'invalid' | 'error'> {
  const nickname = cleanNickname(entry.nickname);
  const clean = nickname ? pick({ ...entry, nickname }) : null;
  if (!clean || !isValidEntry(clean)) return 'invalid';
  try {
    await (deps.write ?? firestoreWrite)(clean);
  } catch {
    return 'error';
  }
  savePosted(clean);
  saveNickname(clean.nickname);
  return 'ok';
}

/** The top of a case's board in rank order, or null when it cannot be reached. */
export async function loadBoard(caseId: string, deps: Deps = {}): Promise<BoardEntry[] | null> {
  try {
    const rows = await (deps.read ?? firestoreRead)(caseId);
    return rows.filter(isValidEntry).filter((r) => r.caseId === caseId).map(pick).sort(compareEntries).slice(0, BOARD_SIZE);
  } catch {
    return null;
  }
}

function readPosted(): Record<string, BoardEntry> {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(POSTED_KEY) ?? '{}');
    return data && typeof data === 'object' && !Array.isArray(data) ? (data as Record<string, BoardEntry>) : {};
  } catch {
    return {};
  }
}

export function loadPosted(caseId: string): BoardEntry | null {
  const e = readPosted()[caseId];
  return isValidEntry(e) ? e : null;
}

export function savePosted(e: BoardEntry): void {
  try { localStorage.setItem(POSTED_KEY, JSON.stringify({ ...readPosted(), [e.caseId]: e })); } catch { /* storage blocked */ }
}

export function loadNickname(): string {
  try { return localStorage.getItem(NICK_KEY) ?? ''; } catch { return ''; }
}

export function saveNickname(n: string): void {
  try { localStorage.setItem(NICK_KEY, n); } catch { /* storage blocked */ }
}
