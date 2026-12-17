import type { CaseFile } from '../cases/types';
import { localeOf, t } from '../i18n';

export function formatMoney(amount: number, c: CaseFile): string {
  return new Intl.NumberFormat(c.setting.locale, { style: 'currency', currency: c.setting.currency, signDisplay: 'auto' })
    .format(amount)
    .replace('−', '-');
}

/** Case content times are wall-clock times in the case's own country, so parse them as local without shifting. */
function parseLocal(iso: string): Date {
  const [d, t = '00:00:00'] = iso.split('T');
  const [y, m, day] = d.split('-').map(Number);
  const [hh, mm, ss] = t.split(':').map(Number);
  return new Date(y, m - 1, day, hh || 0, mm || 0, ss || 0);
}

/** Items from long before the case (more than about 11 months) show their year, so old history is not mistaken for recent. */
function yearIfOld(d: Date, c: CaseFile): { year?: 'numeric' } {
  const ageDays = (parseLocal(c.releaseDate).getTime() - d.getTime()) / 86_400_000;
  return ageDays > 330 ? { year: 'numeric' } : {};
}

export function formatDateTime(iso: string, c: CaseFile): string {
  const d = parseLocal(iso);
  return new Intl.DateTimeFormat(c.setting.locale, { day: 'numeric', month: 'short', ...yearIfOld(d, c), hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
}

export function formatDate(iso: string, c: CaseFile): string {
  const d = parseLocal(iso);
  return new Intl.DateTimeFormat(c.setting.locale, { weekday: 'short', day: 'numeric', month: 'short', ...yearIfOld(d, c) }).format(d);
}

export function formatTime(iso: string, c: CaseFile): string {
  return new Intl.DateTimeFormat(c.setting.locale, { hour: '2-digit', minute: '2-digit', hour12: false }).format(parseLocal(iso));
}

export function formatDuration(sec: number): string {
  if (sec <= 0) return '';
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m ? t('duration.ms', { m, s: s.toString().padStart(2, '0') }) : t('duration.s', { s });
}

/** "30 Dec" for a YYYY-MM-DD release date, in the player's language. */
export function releaseDay(releaseDate: string): string {
  return new Intl.DateTimeFormat(localeOf(), { day: 'numeric', month: 'short' }).format(parseLocal(releaseDate));
}

/** "Coming 30 Dec" style label for a YYYY-MM-DD release date. */
export function releaseLabel(releaseDate: string): string {
  return t('release.coming', { date: releaseDay(releaseDate) });
}

export function todayLocal(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const byNewest = <T>(get: (x: T) => string) => (a: T, b: T) => get(b).localeCompare(get(a));
