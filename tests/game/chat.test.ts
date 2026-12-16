import { describe, it, expect } from 'vitest';
import { advance, freeChoiceIndex, followUpFor, statementsInLog } from '../../src/game/chat';
import { fixtureCase } from '../fixtures/fixtureCase';

const script = fixtureCase.chat;
const ids = (nodes: { id: string }[]) => nodes.map((n) => n.id);

describe('chat', () => {
  it('advance from start stops at first node with choices', () => {
    const r = advance(script, 'n1');
    expect(ids(r.log)).toEqual(['n1', 'n2']);
    expect(r.stopAt.id).toBe('n2');
  });
  it('choosing option 1 follows its next', () => {
    const r = advance(script, 'n2', 1);
    expect(ids(r.log)).toEqual(['n4', 'n5', 'n6']);
    expect(r.stopAt.end).toBe(true);
  });
  it('choosing option 0 takes the other branch', () => expect(ids(advance(script, 'n2', 0).log)).toEqual(['n3', 'n5', 'n6']));
  it('advance from an end node returns it with empty log', () => {
    const r = advance(script, 'n6');
    expect(r.log).toEqual([]);
    expect(r.stopAt.id).toBe('n6');
  });
  it('an invalid choice index changes nothing', () => {
    const r = advance(script, 'n2', 5);
    expect(r.log).toEqual([]);
    expect(r.stopAt.id).toBe('n2');
  });
  it('a dead-end follow-up node is logged and stops', () => expect(ids(advance(script, 'n7').log)).toEqual(['n7']));
  it('a typed reply follows choice 0 unless the node names another', () => {
    expect(freeChoiceIndex(script, 'n2')).toBe(0);
    const custom = { ...script, nodes: script.nodes.map((n) => (n.id === 'n2' ? { ...n, freeChoice: 1 } : n)) };
    expect(freeChoiceIndex(custom, 'n2')).toBe(1);
    expect(freeChoiceIndex(script, 'n6')).toBeNull();
  });
  it('followUpFor returns afterCaught node or null', () => {
    expect(followUpFor(script, 'p10')).toBe('n7');
    expect(followUpFor(script, 'p1')).toBeNull();
  });
  it('statementsInLog lists only statements the player has seen', () => {
    expect(statementsInLog(script, ['n1', 'n2'])).toEqual([]);
    expect(statementsInLog(script, ['n1', 'n2', 'n3', 'n5'])).toEqual([{ statementId: 'st-alibi', text: 'I was at home all night.' }]);
  });
});
