import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  cleanNickname, compareEntries, isValidEntry, postResult, loadBoard, loadPosted, savePosted,
  loadNickname, saveNickname, BOARD_SIZE, type BoardEntry,
} from '../../src/lib/leaderboard';

const e = (nickname: string, clean: number, timeSec: number, score = clean * 100): BoardEntry =>
  ({ caseId: 'case-1', nickname, clean, score, timeSec });

beforeEach(() => localStorage.clear());

describe('cleanNickname', () => {
  it('trims and squeezes spaces', () => expect(cleanNickname('  Night   Owl ')).toBe('Night Owl'));
  it('keeps letters from any language, digits, _ . -', () => expect(cleanNickname('Zoë_O-Neil.2')).toBe('Zoë_O-Neil.2'));
  it('rejects too short, too long and odd characters', () => {
    expect(cleanNickname('A')).toBeNull();
    expect(cleanNickname('x'.repeat(21))).toBeNull();
    expect(cleanNickname('<script>')).toBeNull();
    expect(cleanNickname('me@mail.com')).toBeNull();
  });
});

describe('compareEntries', () => {
  it('ranks more clean answers first, then the faster time', () => {
    const list = [e('slow', 8, 900), e('fast', 8, 600), e('best', 9, 1500), e('low', 5, 300)];
    expect([...list].sort(compareEntries).map((x) => x.nickname)).toEqual(['best', 'fast', 'slow', 'low']);
  });
  it('breaks a full tie on score', () => {
    expect([e('a', 7, 600, 750), e('b', 7, 600, 800)].sort(compareEntries)[0].nickname).toBe('b');
  });
});

describe('isValidEntry', () => {
  it('accepts a plausible result', () => expect(isValidEntry(e('Sam', 7, 1200, 800))).toBe(true));
  it('rejects impossible numbers', () => {
    expect(isValidEntry(e('Sam', 11, 1200, 1000))).toBe(false);
    expect(isValidEntry(e('Sam', 7, 1200, 600))).toBe(false); // 7 clean answers are worth 700 on their own
    expect(isValidEntry(e('Sam', 7, 20, 800))).toBe(false); // under a minute
    expect(isValidEntry(e('Sam', 7, 1200.5, 800))).toBe(false);
    expect(isValidEntry({ ...e('Sam', 7, 1200, 800), nickname: 'x' })).toBe(false);
  });
});

describe('postResult', () => {
  it('writes a clean entry and remembers it', async () => {
    const write = vi.fn().mockResolvedValue(undefined);
    expect(await postResult(e('  Night  Owl ', 6, 700, 750), { write })).toBe('ok');
    expect(write).toHaveBeenCalledWith(e('Night Owl', 6, 700, 750));
    expect(loadPosted('case-1')).toEqual(e('Night Owl', 6, 700, 750));
    expect(loadNickname()).toBe('Night Owl');
  });
  it('refuses an invalid entry without writing', async () => {
    const write = vi.fn();
    expect(await postResult(e('?', 6, 700), { write })).toBe('invalid');
    expect(write).not.toHaveBeenCalled();
  });
  it('reports a failed write and remembers nothing', async () => {
    const write = vi.fn().mockRejectedValue(new Error('offline'));
    expect(await postResult(e('Sam', 6, 700), { write })).toBe('error');
    expect(loadPosted('case-1')).toBeNull();
  });
});

describe('loadBoard', () => {
  it('returns the top entries in rank order and drops junk', async () => {
    const many = Array.from({ length: BOARD_SIZE + 5 }, (_, i) => e(`P${i}`, 5, 600 + i));
    const read = vi.fn().mockResolvedValue([e('top', 9, 900), ...many, { ...e('bad', 12, 100), score: 2 }]);
    const board = await loadBoard('case-1', { read });
    expect(read).toHaveBeenCalledWith('case-1');
    expect(board).toHaveLength(BOARD_SIZE);
    expect(board![0].nickname).toBe('top');
    expect(board!.some((x) => x.nickname === 'bad')).toBe(false);
  });
  it('is null when the board cannot be read', async () => {
    expect(await loadBoard('case-1', { read: vi.fn().mockRejectedValue(new Error('no config')) })).toBeNull();
  });
});

describe('local memory', () => {
  it('survives broken storage values', () => {
    localStorage.setItem('witness.posted.v1', '{not json');
    expect(loadPosted('case-1')).toBeNull();
    savePosted(e('Sam', 3, 400));
    expect(loadPosted('case-1')?.nickname).toBe('Sam');
    saveNickname('Owl');
    expect(loadNickname()).toBe('Owl');
  });
});
