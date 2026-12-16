import { describe, it, expect } from 'vitest';
import { formatMoney, formatDateTime, todayLocal } from '../../src/lib/format';
import { fixtureCase as gbCase } from '../fixtures/fixtureCase';

describe('format', () => {
  it('formats GBP with sign', () => expect(formatMoney(-250, gbCase)).toBe('-£250.00'));
  it('formats a positive amount', () => expect(formatMoney(900, gbCase)).toBe('£900.00'));
  it('formats a date and time in the case locale', () => {
    const s = formatDateTime('2026-12-24T23:14:00', gbCase);
    expect(s).toContain('24 Dec');
    expect(s).toContain('23:14');
  });
  it('todayLocal gives YYYY-MM-DD for the local date', () => {
    expect(todayLocal(new Date(2026, 11, 3, 23, 59))).toBe('2026-12-03');
    expect(todayLocal()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
