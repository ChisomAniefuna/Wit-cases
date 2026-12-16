import { describe, it, expect, vi } from 'vitest';
import { joinWaitlist, isValidEmail, landingSource } from '../../src/lib/waitlist';

describe('waitlist', () => {
  it('rejects an invalid email without writing', async () => {
    const write = vi.fn();
    expect(await joinWaitlist('not-an-email', 'live_witness', { write })).toBe('invalid');
    expect(write).not.toHaveBeenCalled();
  });
  it('rejects overly long emails', () => expect(isValidEmail(`${'a'.repeat(250)}@x.co`)).toBe(false));
  it('writes email, feature and source, and returns ok', async () => {
    const write = vi.fn().mockResolvedValue(undefined);
    expect(await joinWaitlist(' Sam@Example.com ', 'room_scan', { write, source: 'tiktok' })).toBe('ok');
    expect(write).toHaveBeenCalledWith({ email: 'sam@example.com', feature: 'room_scan', source: 'tiktok' });
  });
  it('returns error when the write fails', async () => {
    const write = vi.fn().mockRejectedValue(new Error('offline'));
    expect(await joinWaitlist('sam@example.com', 'room_scan', { write })).toBe('error');
  });
  it('returns error when Firebase is not configured', async () => {
    expect(await joinWaitlist('sam@example.com', 'live_witness')).toBe('error');
  });
  it('landingSource reads utm_source or falls back to direct', () => {
    sessionStorage.clear();
    expect(landingSource('')).toBe('direct');
    expect(landingSource('?utm_source=instagram&x=1')).toBe('instagram');
    expect(landingSource('')).toBe('instagram'); // remembered for the session
    sessionStorage.clear();
  });
});
