import { describe, it, expect } from 'vitest';
import { judge, applyAttempt, canSkip, skip, caseScore, MAX_CASE_SCORE, type PuzzleState } from '../../src/game/scoring';
import { fixtureCase } from '../fixtures/fixtureCase';

const fresh: PuzzleState = { attempts: 0, points: 0, status: 'open' };
const p1 = fixtureCase.puzzles[0];

describe('scoring', () => {
  it('full on first try = 100', () => expect(applyAttempt(fresh, 'full').points).toBe(100));
  it('half on first try = 50', () => expect(applyAttempt(fresh, 'half').points).toBe(50));
  it('full on second try = 50', () => expect(applyAttempt(applyAttempt(fresh, 'wrong'), 'full').points).toBe(50));
  it('half on third try = 12.5 rounded to 13', () =>
    expect(applyAttempt(applyAttempt(applyAttempt(fresh, 'wrong'), 'wrong'), 'half').points).toBe(13));
  it('fourth and later attempts use 0.25', () => {
    let s = fresh;
    for (let i = 0; i < 4; i++) s = applyAttempt(s, 'wrong');
    expect(applyAttempt(s, 'full').points).toBe(25);
  });
  it('wrong keeps puzzle open and adds an attempt', () => expect(applyAttempt(fresh, 'wrong')).toEqual({ attempts: 1, points: 0, status: 'open' }));
  it('solved puzzle records status solved', () => expect(applyAttempt(fresh, 'full').status).toBe('solved'));
  it('cannot skip before 3 wrong attempts', () => {
    const two = applyAttempt(applyAttempt(fresh, 'wrong'), 'wrong');
    expect(canSkip(two)).toBe(false);
    expect(skip(two)).toEqual(two);
  });
  it('skip after 3 wrong = 0 points, status skipped', () => {
    const three = [1, 2, 3].reduce((s) => applyAttempt(s, 'wrong'), fresh);
    expect(canSkip(three)).toBe(true);
    expect(skip(three)).toEqual({ attempts: 3, points: 0, status: 'skipped' });
  });
  it('judge: right answer + accepted proof = full; right answer + other proof = half; wrong answer = wrong', () => {
    expect(judge(p1, 'a', 'call-1')).toBe('full');
    expect(judge(p1, 'a', 'call-2')).toBe('half');
    expect(judge(p1, 'b', 'call-1')).toBe('wrong');
  });
  it('applying an attempt to a solved puzzle changes nothing', () => {
    const solved = applyAttempt(fresh, 'full');
    expect(applyAttempt(solved, 'wrong')).toEqual(solved);
    expect(applyAttempt(skip({ attempts: 3, points: 0, status: 'open' }), 'full').status).toBe('skipped');
  });
  it('caseScore sums points', () => {
    expect(caseScore({ p1: { attempts: 1, points: 100, status: 'solved' }, p2: { attempts: 2, points: 25, status: 'solved' } })).toBe(125);
    expect(MAX_CASE_SCORE).toBe(1000);
  });
});

describe('cleanCount', () => {
  it('counts only puzzles solved on the first try with the right proof', async () => {
    const { cleanCount } = await import('../../src/game/scoring');
    expect(cleanCount({
      a: { attempts: 1, points: 100, status: 'solved' },
      b: { attempts: 1, points: 50, status: 'solved' },
      c: { attempts: 2, points: 50, status: 'solved' },
      d: { attempts: 3, points: 0, status: 'skipped' },
      e: { attempts: 0, points: 0, status: 'open' },
    })).toBe(1);
  });
});
