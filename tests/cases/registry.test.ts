import { describe, it, expect } from 'vitest';
import { CASES, getCase } from '../../src/cases';
import { validateCase } from '../../src/cases/validateCase';

describe('case registry', () => {
  it('has at least one case', () => expect(CASES.length).toBeGreaterThan(0));
  it.each(CASES.map((c) => [c.id, c] as const))('%s passes validateCase', (_id, c) => expect(validateCase(c)).toEqual([]));
  it('case numbers and ids are unique and sorted', () => {
    const nums = CASES.map((c) => c.number);
    expect(new Set(nums).size).toBe(nums.length);
    expect([...nums].sort((a, b) => a - b)).toEqual(nums);
    expect(new Set(CASES.map((c) => c.id)).size).toBe(CASES.length);
  });
  it('getCase finds by id', () => {
    expect(getCase(CASES[0].id)).toBe(CASES[0]);
    expect(getCase('nope')).toBeUndefined();
  });
});
