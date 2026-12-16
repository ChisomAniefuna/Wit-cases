import { describe, it, expect } from 'vitest';
import { validateCase, allItemIds } from '../../src/cases/validateCase';
import { fixtureCase } from '../fixtures/fixtureCase';
import type { CaseFile } from '../../src/cases/types';

const clone = (): CaseFile => structuredClone(fixtureCase);

describe('validateCase', () => {
  it('accepts the fixture', () => expect(validateCase(fixtureCase)).toEqual([]));

  it('requires exactly 10 puzzles', () =>
    expect(validateCase({ ...fixtureCase, puzzles: fixtureCase.puzzles.slice(0, 9) })).toContain('Case must have exactly 10 puzzles (found 9)'));

  it('rejects proof pointing at a missing item', () => {
    const c = clone();
    c.puzzles[0].acceptedProof = ['nope'];
    expect(validateCase(c)).toContain('Puzzle p1: proof item "nope" does not exist');
  });

  it('rejects a lie puzzle whose answer is not a chat statementId', () => {
    const c = clone();
    c.puzzles[9].answer = 'st-missing';
    expect(validateCase(c)).toContain('Puzzle p10: lie answer "st-missing" is not a chat statement');
  });

  it('requires 3 or 4 options for question puzzles in options mode', () => {
    const c = clone();
    c.puzzles[1].options = c.puzzles[1].options!.slice(0, 2);
    expect(validateCase(c)).toContain('Puzzle p2: options mode needs 3 or 4 options');
  });

  it('requires the answer to be an existing item in tap mode', () => {
    const c = clone();
    c.answerMode = 'tap';
    for (const p of c.puzzles) if (p.kind === 'question') { delete p.options; p.answer = 'per-anna'; }
    c.puzzles[2].answer = 'ghost';
    expect(validateCase(c)).toEqual(['Puzzle p3: tap answer "ghost" does not exist']);
  });

  it('requires the options answer to be one of the option ids', () => {
    const c = clone();
    c.puzzles[3].answer = 'z';
    expect(validateCase(c)).toContain('Puzzle p4: answer "z" is not one of its options');
  });

  it('rejects duplicate item ids', () => {
    const c = clone();
    c.phone.calls[1].id = 'call-1';
    expect(validateCase(c)).toContain('Duplicate item id "call-1"');
  });

  it('rejects chat choices pointing at missing nodes', () => {
    const c = clone();
    c.chat.nodes[1].choices![0].next = 'n99';
    expect(validateCase(c)).toContain('Chat node "n2": next "n99" does not exist');
  });

  it('rejects a freeChoice that is not one of the choices', () => {
    const c = clone();
    c.chat.nodes[1].freeChoice = 2;
    expect(validateCase(c)).toContain('Chat node "n2": freeChoice 2 is not one of its choices');
  });

  it('rejects em dashes in any text', () => {
    const c = clone();
    c.phone.mail[0].body = 'Signed — attached.';
    expect(validateCase(c).some((e) => e.startsWith('Em dash found in'))).toBe(true);
  });

  it('rejects witness.personId not in people', () => {
    const c = clone();
    c.witness.personId = 'per-zed';
    expect(validateCase(c)).toContain('Witness "per-zed" is not in people');
  });

  it('reports a bad shape instead of throwing', () => {
    const bad = { ...clone(), title: 42 } as unknown as CaseFile;
    expect(validateCase(bad).length).toBeGreaterThan(0);
  });

  it('allItemIds covers every evidence kind', () => {
    const ids = allItemIds(fixtureCase);
    for (const id of ['per-anna', 'thr-anna', 'msg-1', 'pho-1', 'call-3', 'txn-2', 'mail-2', 'cal-2']) expect(ids.has(id)).toBe(true);
  });
});
