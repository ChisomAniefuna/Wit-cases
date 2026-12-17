import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { loadProgress, saveProgress, startRun, finishRun, lockReason, setOpenAll, setCaseLocks, CASE_LOCKS, STORAGE_KEY, emptyProgress, type Progress } from '../../src/game/progress';
import { fixtureCase } from '../fixtures/fixtureCase';
import type { CaseFile } from '../../src/cases/types';

const mk = (n: 1 | 2 | 3, releaseDate: string): CaseFile => ({ ...fixtureCase, id: `case-${n}`, number: n, releaseDate });
const case1 = mk(1, '2026-12-23');
const case2 = mk(2, '2026-12-23');
const case3 = mk(3, '2026-12-30');
const all = [case1, case2, case3];
const empty: Progress = { version: 1, cases: {} };
const finished = (...ids: string[]): Progress => ({
  version: 1,
  cases: Object.fromEntries(ids.map((id) => [id, { bestScore: 500, finishedOnce: true, run: null }])),
});

let storage: Storage;
beforeEach(() => { storage = window.localStorage; storage.clear(); });

describe('progress storage', () => {
  it('returns empty progress when nothing is saved', () => expect(loadProgress(storage)).toEqual(empty));
  it('returns empty progress when storage has garbage', () => {
    storage.setItem(STORAGE_KEY, '{oops');
    expect(loadProgress(storage)).toEqual({ version: 1, cases: {} });
  });
  it('returns empty progress for an unknown version', () => {
    storage.setItem(STORAGE_KEY, JSON.stringify({ version: 0, cases: { x: { bestScore: 1, finishedOnce: true, run: null } } }));
    expect(loadProgress(storage)).toEqual(empty);
  });
  it('drops a corrupted run but keeps the best score', () => {
    storage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, cases: { 'case-1': { bestScore: 300, finishedOnce: true, run: { chatNodeId: 5 } } } }));
    expect(loadProgress(storage).cases['case-1']).toEqual({ bestScore: 300, finishedOnce: true, run: null });
  });
  it('drops a case entry that is not an object', () => {
    storage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, cases: { 'case-1': 'nope' } }));
    expect(loadProgress(storage)).toEqual(empty);
  });
  it('round-trips a mid-case run (resume)', () => {
    let p = startRun(emptyProgress(), case1);
    const run = p.cases['case-1'].run!;
    run.chatNodeId = 'n4';
    run.chatLog = ['n1', 'n2', 'n4'];
    run.puzzles.p1 = { attempts: 1, points: 100, status: 'solved' };
    saveProgress(p, storage);
    expect(loadProgress(storage)).toEqual(p);
  });
  it('round-trips typed replies and drops a corrupted typed map', () => {
    const p = startRun(emptyProgress(), case1);
    p.cases['case-1'].run!.typed = { n3: 'hey, it is me' };
    saveProgress(p, storage);
    expect(loadProgress(storage).cases['case-1'].run!.typed).toEqual({ n3: 'hey, it is me' });
    const raw = JSON.parse(storage.getItem(STORAGE_KEY)!);
    raw.cases['case-1'].run.typed = { n3: 5 };
    storage.setItem(STORAGE_KEY, JSON.stringify(raw));
    expect(loadProgress(storage).cases['case-1'].run!.typed).toEqual({});
  });
  it('saveProgress does not throw when storage is full or blocked', () => {
    const broken = { setItem: () => { throw new Error('quota'); } } as unknown as Storage;
    expect(() => saveProgress(empty, broken)).not.toThrow();
  });
});

describe('runs', () => {
  it('startRun creates fresh puzzle states and keeps bestScore', () => {
    const p = startRun(finished('case-1'), case1);
    expect(p.cases['case-1'].bestScore).toBe(500);
    expect(p.cases['case-1'].finishedOnce).toBe(true);
    const run = p.cases['case-1'].run!;
    expect(run.chatNodeId).toBe('n1');
    expect(Object.keys(run.puzzles)).toHaveLength(10);
    expect(run.puzzles.p3).toEqual({ attempts: 0, points: 0, status: 'open' });
    expect(run.finished).toBe(false);
  });
  it('finishRun keeps the higher best score', () => {
    let p = finishRun(startRun(empty, case1), 'case-1', 700);
    p = finishRun(startRun(p, case1), 'case-1', 500);
    expect(p.cases['case-1'].bestScore).toBe(700);
    expect(p.cases['case-1'].finishedOnce).toBe(true);
    expect(p.cases['case-1'].run!.finished).toBe(true);
  });
});

describe('every case is open to players', () => {
  it('locks are off, so unreleased and out-of-order cases are playable', () => {
    expect(CASE_LOCKS).toBe(false);
    expect(lockReason(case1, all, empty, '2026-12-01')).toBeNull();
    expect(lockReason(case3, all, empty, '2026-12-01')).toBeNull();
  });
});

describe('lockReason (when locks are turned back on)', () => {
  beforeEach(() => setCaseLocks(true));
  afterEach(() => setCaseLocks(CASE_LOCKS));
  it('case 1 released and first is unlocked', () => expect(lockReason(case1, all, empty, '2026-12-23')).toBeNull());
  it('case 1 before release is locked', () => expect(lockReason(case1, all, empty, '2026-12-22')).toBe('not-released'));
  it('case 2 locked until case 1 finishedOnce', () => {
    expect(lockReason(case2, all, empty, '2026-12-24')).toBe('previous-unfinished');
    expect(lockReason(case2, all, finished('case-1'), '2026-12-24')).toBeNull();
  });
  it('case 3 on 2026-12-30 with case 2 finished is unlocked', () =>
    expect(lockReason(case3, all, finished('case-1', 'case-2'), '2026-12-30')).toBeNull());
  it('release date beats previous-unfinished', () => expect(lockReason(case3, all, empty, '2026-12-29')).toBe('not-released'));
});

describe('leaderboard eligibility and time', () => {
  beforeEach(() => localStorage.clear());
  it('the first finish of a case is ranked', () => {
    const p = finishRun(startRun(emptyProgress(), case1), 'case-1', 500);
    expect(p.cases['case-1'].run!.ranked).toBe(true);
  });
  it('a replay after the case was closed once is not ranked', () => {
    let p = finishRun(startRun(emptyProgress(), case1), 'case-1', 500);
    p = finishRun(startRun(p, case1), 'case-1', 900);
    expect(p.cases['case-1'].run!.ranked).toBe(false);
  });
  it('keeps a saved activeMs and drops a broken one', () => {
    const p = startRun(emptyProgress(), case1);
    p.cases['case-1'].run!.activeMs = 65000;
    saveProgress(p);
    expect(loadProgress().cases['case-1'].run!.activeMs).toBe(65000);
    (p.cases['case-1'].run as unknown as Record<string, unknown>).activeMs = 'lots';
    saveProgress(p);
    expect(loadProgress().cases['case-1'].run!.activeMs).toBe(0);
  });
});

describe('open all (testing switch)', () => {
  beforeEach(() => setCaseLocks(true));
  afterEach(() => { setOpenAll(false); setCaseLocks(CASE_LOCKS); });
  it('opens unreleased and out-of-order cases', () => {
    setOpenAll(true);
    expect(lockReason(case1, all, empty, '2026-12-01')).toBeNull();
    expect(lockReason(case2, all, empty, '2026-12-01')).toBeNull();
  });
  it('is off by default, so locks apply when they are on', () => {
    expect(lockReason(case2, all, empty, '2026-12-24')).toBe('previous-unfinished');
  });
});
