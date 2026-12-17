import { en, type Dict, type UiKey } from './en';

export type Lang = 'en' | 'es' | 'fr' | 'pt' | 'de';
export const LANGS: { id: Lang; name: string; locale: string }[] = [
  { id: 'en', name: 'English', locale: 'en-GB' },
  { id: 'es', name: 'Español', locale: 'es' },
  { id: 'fr', name: 'Français', locale: 'fr' },
  { id: 'pt', name: 'Português (Brasil)', locale: 'pt-BR' },
  { id: 'de', name: 'Deutsch', locale: 'de' },
];
export const LANG_KEY = 'witness.lang';

const dicts: Partial<Record<Lang, Dict>> = { en };
let current: Lang = 'en';

export const isLang = (v: unknown): v is Lang => LANGS.some((l) => l.id === v);
export const getLang = (): Lang => current;
export const localeOf = (l: Lang = current): string => LANGS.find((x) => x.id === l)!.locale;

/** Saved choice first, then the browser's languages, then English. */
export function detectLang(saved: string | null, browser: readonly string[]): Lang {
  if (isLang(saved)) return saved;
  for (const b of browser) {
    const base = b.toLowerCase().split('-')[0];
    if (isLang(base)) return base;
  }
  return 'en';
}

export function registerDict(l: Lang, d: Dict): void { dicts[l] = d; }
export function setCurrentLang(l: Lang): void { current = l; }

/** Interface text in the current language, with {name} values filled in. Falls back to English. */
export function t(key: UiKey, vars?: Record<string, string | number>): string {
  const s = dicts[current]?.[key] ?? en[key];
  return vars ? s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : s;
}

export type { UiKey, Dict };
