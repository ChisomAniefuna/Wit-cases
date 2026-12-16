import { describe, it, expect, vi, beforeEach } from 'vitest';

const capture = vi.fn();
const init = vi.fn();
vi.mock('posthog-js', () => ({ default: { init: (...a: unknown[]) => init(...a), capture: (...a: unknown[]) => capture(...a) } }));

beforeEach(() => { vi.resetModules(); capture.mockReset(); init.mockReset(); });

describe('analytics', () => {
  it('with no key, track is a no-op and does not throw', async () => {
    const a = await import('../../src/lib/analytics');
    await a.initAnalytics('', undefined);
    expect(() => a.track('case_opened', { case_id: 'case-1' })).not.toThrow();
    expect(init).not.toHaveBeenCalled();
    expect(capture).not.toHaveBeenCalled();
  });

  it('with a key, track calls posthog.capture with name and props', async () => {
    const a = await import('../../src/lib/analytics');
    await a.initAnalytics('phc_test', 'https://eu.i.posthog.example');
    expect(init).toHaveBeenCalledWith('phc_test', expect.objectContaining({ api_host: 'https://eu.i.posthog.example' }));
    a.track('puzzle_answered', { case_id: 'case-1', puzzle_id: 'p1', result: 'full', attempt: 1 });
    expect(capture).toHaveBeenCalledWith('puzzle_answered', { case_id: 'case-1', puzzle_id: 'p1', result: 'full', attempt: 1 });
  });

  it('events fired while PostHog loads are sent once it is ready', async () => {
    const a = await import('../../src/lib/analytics');
    const ready = a.initAnalytics('phc_test');
    a.track('case_opened', { case_id: 'case-1' });
    await ready;
    expect(capture).toHaveBeenCalledWith('case_opened', { case_id: 'case-1' });
  });

  it('a throwing posthog never breaks the game', async () => {
    capture.mockImplementation(() => { throw new Error('blocked'); });
    const a = await import('../../src/lib/analytics');
    await a.initAnalytics('phc_test');
    expect(() => a.track('case_opened', { case_id: 'case-1' })).not.toThrow();
  });
});
