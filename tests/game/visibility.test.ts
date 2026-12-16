import { describe, it, expect } from 'vitest';
import { isUnlocked, visibleItemIds } from '../../src/game/visibility';
import { freshRun } from '../../src/game/progress';
import { fixtureCase } from '../fixtures/fixtureCase';

describe('visibility', () => {
  it('no unlock means visible', () => expect(isUnlocked(undefined, freshRun(fixtureCase))).toBe(true));
  it('item with afterPuzzle is hidden until that puzzle is solved or skipped', () => {
    const run = freshRun(fixtureCase);
    const u = { afterPuzzle: 'p1' };
    expect(isUnlocked(u, run)).toBe(false);
    run.puzzles.p1 = { attempts: 1, points: 100, status: 'solved' };
    expect(isUnlocked(u, run)).toBe(true);
    run.puzzles.p1 = { attempts: 3, points: 0, status: 'skipped' };
    expect(isUnlocked(u, run)).toBe(true);
  });
  it('item with afterChatNode is hidden until that node is in chatLog', () => {
    const run = freshRun(fixtureCase);
    expect(isUnlocked({ afterChatNode: 'n4' }, run)).toBe(false);
    run.chatLog = ['n1', 'n2', 'n4'];
    expect(isUnlocked({ afterChatNode: 'n4' }, run)).toBe(true);
  });
  it('visibleItemIds excludes locked items (so they cannot be picked as answer or proof)', () => {
    const run = freshRun(fixtureCase);
    const v = visibleItemIds(fixtureCase, run);
    expect(v.has('call-1')).toBe(true);
    expect(v.has('call-3')).toBe(false);
    expect(v.has('pho-2')).toBe(false);
    run.puzzles.p1 = { attempts: 1, points: 100, status: 'solved' };
    expect(visibleItemIds(fixtureCase, run).has('call-3')).toBe(true);
  });
});
