import { describe, it, expect, vi, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useActiveClock } from '../../src/game/activeClock';

afterEach(() => vi.useRealTimers());

describe('useActiveClock', () => {
  it('reports elapsed time while running and visible', () => {
    vi.useFakeTimers();
    const onElapsed = vi.fn();
    const { unmount } = renderHook(() => useActiveClock(true, onElapsed));
    vi.advanceTimersByTime(10_000);
    unmount();
    const total = onElapsed.mock.calls.reduce((s, [ms]) => s + ms, 0);
    expect(total).toBeGreaterThanOrEqual(9_000);
    expect(total).toBeLessThanOrEqual(10_000);
  });
  it('reports nothing when not running', () => {
    vi.useFakeTimers();
    const onElapsed = vi.fn();
    const { unmount } = renderHook(() => useActiveClock(false, onElapsed));
    vi.advanceTimersByTime(10_000);
    unmount();
    expect(onElapsed).not.toHaveBeenCalled();
  });
});
