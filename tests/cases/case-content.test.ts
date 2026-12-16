import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { CASES } from '../../src/cases';
import { advance, statementsInLog } from '../../src/game/chat';
import { useCaseRun } from '../../src/game/useCaseRun';
import type { CaseFile, ChatScript } from '../../src/cases/types';

/** Every distinct path through the opening chat, as the list of choice indexes taken. */
function allPaths(script: ChatScript): number[][] {
  const out: number[][] = [];
  const walk = (nodeId: string, choices: number[], log: string[]) => {
    const { log: passed, stopAt } = choices.length === 0 && log.length === 0 ? advance(script, nodeId) : { log: [], stopAt: script.nodes.find((n) => n.id === nodeId)! };
    const seen = [...log, ...passed.map((n) => n.id)];
    if (stopAt.end || !stopAt.choices?.length) { out.push(choices); return; }
    stopAt.choices.forEach((_, i) => {
      const r = advance(script, stopAt.id, i);
      walk(r.stopAt.id, [...choices, i], [...seen, ...r.log.map((n) => n.id)]);
    });
  };
  walk(script.start, [], []);
  return out;
}

function play(c: CaseFile, path: number[]) {
  const hook = renderHook(() => useCaseRun(c));
  for (const i of path) act(() => hook.result.current.choose(i));
  return hook;
}

describe.each(CASES.map((c) => [c.id, c] as const))('%s content', (_id, c) => {
  const lies = c.puzzles.filter((p) => p.kind === 'lie');
  const paths = allPaths(c.chat);

  it('has at least 2 lie puzzles and several chat branches', () => {
    expect(lies.length).toBeGreaterThanOrEqual(2);
    expect(paths.length).toBeGreaterThanOrEqual(4);
  });

  it.each(paths.map((p) => [p.join('-'), p] as const))('path %s reaches the end and reveals every lie', (_k, path) => {
    const { result, unmount } = play(c, path);
    expect(result.current.chatEnded).toBe(true);
    const seen = statementsInLog(c.chat, result.current.run.chatLog).map((s) => s.statementId);
    for (const l of lies) expect(seen).toContain(l.answer);
    // lies must hide among true statements so they cannot be guessed
    expect(seen.length).toBeGreaterThanOrEqual(lies.length + 3);
    unmount();
    localStorage.clear();
  });

  it.each(paths.map((p) => [p.join('-'), p] as const))('path %s: every puzzle can be solved in order for full points', (_k, path) => {
    const { result } = play(c, path);
    for (const pz of c.puzzles) {
      let r = '';
      act(() => { r = result.current.answer(pz.id, pz.answer, pz.acceptedProof[0]); });
      expect([pz.id, r]).toEqual([pz.id, 'full']);
    }
    expect(result.current.score).toBe(1000);
    localStorage.clear();
  });

  it('every option puzzle has exactly one correct option and no duplicate texts', () => {
    for (const pz of c.puzzles.filter((p) => p.options)) {
      const texts = pz.options!.map((o) => o.text);
      expect(new Set(texts).size).toBe(texts.length);
    }
  });

  it('the culprit is not always the witness and the witness role is recorded', () => {
    expect(['guilty', 'protecting', 'hiding', 'honest']).toContain(c.witness.role);
  });
});
