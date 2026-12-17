import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCaseRun } from '../../src/game/useCaseRun';
import { loadProgress } from '../../src/game/progress';
import { fixtureCase as c } from '../fixtures/fixtureCase';

describe('useCaseRun', () => {
  it('starts a run that has played the chat up to the first choice', () => {
    const { result } = renderHook(() => useCaseRun(c));
    expect(result.current.run.chatLog).toEqual(['n1', 'n2']);
    expect(result.current.run.chatNodeId).toBe('n2');
    expect(result.current.score).toBe(0);
  });

  it('choose advances the chat and unlocks chat-gated items', () => {
    const { result } = renderHook(() => useCaseRun(c));
    expect(result.current.visible.has('pho-2')).toBe(false);
    act(() => result.current.choose(1));
    expect(result.current.run.chatLog).toEqual(['n1', 'n2', 'n4', 'n5', 'n6']);
    expect(result.current.chatEnded).toBe(true);
    expect(result.current.visible.has('pho-2')).toBe(true);
  });

  it('say() sends a typed reply: it follows the free branch and keeps the text', () => {
    const { result } = renderHook(() => useCaseRun(c));
    act(() => result.current.say('  Hi Anna, I am a friend of the family.  '));
    expect(result.current.run.chatLog).toEqual(['n1', 'n2', 'n3', 'n5', 'n6']);
    expect(result.current.run.typed).toEqual({ n3: 'Hi Anna, I am a friend of the family.' });
  });

  it('say() ignores empty text, caps length, and does nothing when there is no choice to answer', () => {
    const { result } = renderHook(() => useCaseRun(c));
    act(() => result.current.say('   '));
    expect(result.current.run.chatLog).toEqual(['n1', 'n2']);
    act(() => result.current.say('x'.repeat(500)));
    expect(result.current.run.typed!.n3).toHaveLength(280);
    act(() => result.current.say('again'));
    expect(result.current.run.chatLog).toEqual(['n1', 'n2', 'n3', 'n5', 'n6']);
  });

  it('answering correctly updates score and persists', () => {
    const { result } = renderHook(() => useCaseRun(c));
    let r: string = '';
    act(() => { r = result.current.answer('p1', 'a', 'call-1'); });
    expect(r).toBe('full');
    expect(result.current.score).toBe(100);
    expect(loadProgress().cases.fixture.run!.puzzles.p1.points).toBe(100);
  });

  it('solving a puzzle unlocks items gated on it', () => {
    const { result } = renderHook(() => useCaseRun(c));
    act(() => { result.current.answer('p1', 'a', 'call-2'); });
    expect(result.current.visible.has('call-3')).toBe(true);
  });

  it('catching a lie appends the follow-up witness node', () => {
    const { result } = renderHook(() => useCaseRun(c));
    act(() => result.current.choose(0));
    act(() => { result.current.answer('p10', 'st-alibi', 'pho-1'); });
    expect(result.current.run.caughtLies).toEqual(['st-alibi']);
    expect(result.current.run.chatLog.at(-1)).toBe('n7');
  });

  it('reloading the hook resumes the same run', () => {
    const first = renderHook(() => useCaseRun(c));
    act(() => first.result.current.choose(0));
    act(() => { first.result.current.answer('p2', 'a', 'call-2'); });
    first.unmount();
    const second = renderHook(() => useCaseRun(c));
    expect(second.result.current.run.chatLog).toEqual(['n1', 'n2', 'n3', 'n5', 'n6']);
    expect(second.result.current.score).toBe(100);
  });

  it('answers or proof outside visible return wrong without consuming an attempt', () => {
    const { result } = renderHook(() => useCaseRun(c));
    let r = '';
    act(() => { r = result.current.answer('p2', 'a', 'call-3'); }); // call-3 locked until p1
    expect(r).toBe('wrong');
    expect(result.current.run.puzzles.p2.attempts).toBe(0);
    act(() => { r = result.current.answer('p10', 'st-alibi', 'pho-1'); }); // statement not yet seen
    expect(r).toBe('wrong');
    expect(result.current.run.puzzles.p10.attempts).toBe(0);
  });

  it('a locked puzzle cannot be answered', () => {
    const { result } = renderHook(() => useCaseRun(c));
    let r = '';
    act(() => { r = result.current.answer('p9', 'a', 'call-1'); });
    expect(r).toBe('wrong');
    expect(result.current.run.puzzles.p9.attempts).toBe(0);
  });

  it('skipPuzzle works only after 3 wrong attempts', () => {
    const { result } = renderHook(() => useCaseRun(c));
    act(() => result.current.skipPuzzle('p2'));
    expect(result.current.run.puzzles.p2.status).toBe('open');
    for (let i = 0; i < 3; i++) act(() => { result.current.answer('p2', 'b', 'call-2'); });
    act(() => result.current.skipPuzzle('p2'));
    expect(result.current.run.puzzles.p2.status).toBe('skipped');
  });

  it('finish records the best score and marks the run finished', () => {
    const { result } = renderHook(() => useCaseRun(c));
    act(() => { result.current.answer('p1', 'a', 'call-1'); });
    act(() => result.current.finish());
    const saved = loadProgress().cases.fixture;
    expect(saved.bestScore).toBe(100);
    expect(saved.finishedOnce).toBe(true);
    expect(saved.run!.finished).toBe(true);
  });

  it('a finished run is kept (for the result screen) and restart starts fresh', () => {
    const first = renderHook(() => useCaseRun(c));
    act(() => { first.result.current.answer('p1', 'a', 'call-1'); });
    act(() => first.result.current.finish());
    first.unmount();
    const second = renderHook(() => useCaseRun(c));
    expect(second.result.current.run.finished).toBe(true);
    act(() => second.result.current.restart());
    expect(second.result.current.run.finished).toBe(false);
    expect(second.result.current.score).toBe(0);
    expect(loadProgress().cases.fixture.bestScore).toBe(100);
  });

  it('addTime adds active playing time and ignores bad or huge steps', () => {
    localStorage.clear();
    const { result } = renderHook(() => useCaseRun(c));
    act(() => result.current.addTime(4000));
    act(() => result.current.addTime(-50));
    act(() => result.current.addTime(10 * 60 * 1000));
    expect(result.current.run.activeMs).toBe(4000);
    expect(loadProgress().cases.fixture.run!.activeMs).toBe(4000);
  });
});
