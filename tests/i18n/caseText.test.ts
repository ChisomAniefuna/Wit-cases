import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { CASES } from '../../src/cases';
import { validateCase } from '../../src/cases/validateCase';
import { caseStrings, localizeCase } from '../../src/i18n/caseText';
import { fixtureCase } from '../fixtures/fixtureCase';

const LANGS = ['es', 'fr', 'pt', 'de'] as const;

describe('localizeCase', () => {
  it('swaps every translatable string and keeps ids, names and numbers', () => {
    const text = Object.fromEntries(Object.keys(caseStrings(fixtureCase)).map((k) => [k, `[${k}]`]));
    const out = localizeCase(fixtureCase, text, 'fr');
    const outStrings = caseStrings(out);
    for (const k of Object.keys(text)) expect(outStrings[k]).toBe(`[${k}]`);
    expect(out.people.map((p) => p.name)).toEqual(fixtureCase.people.map((p) => p.name));
    expect(out.puzzles.map((p) => p.answer)).toEqual(fixtureCase.puzzles.map((p) => p.answer));
    expect(out.setting.locale).toBe('fr');
    expect(out.setting.currency).toBe(fixtureCase.setting.currency);
  });
  it('returns the case untouched for English or no translation', () => {
    expect(localizeCase(fixtureCase, undefined, 'de')).toBe(fixtureCase);
    expect(localizeCase(fixtureCase, { title: 'x' }, 'en')).toBe(fixtureCase);
  });
});

describe.each(CASES.flatMap((c) => LANGS.map((l) => [c.id, l, c] as const)))('%s in %s', (id, lang, c) => {
  const file = resolve(__dirname, `../../src/cases/i18n/${id}.${lang}.json`);
  it('has a complete translation file', () => {
    expect(existsSync(file), file).toBe(true);
    const text = JSON.parse(readFileSync(file, 'utf8')) as Record<string, string>;
    expect(Object.keys(text).sort()).toEqual(Object.keys(caseStrings(c)).sort());
    for (const [k, v] of Object.entries(text)) {
      expect(typeof v === 'string' && v.trim().length > 0, k).toBe(true);
      expect(v, k).not.toContain('—');
    }
    expect(validateCase(localizeCase(c, text, lang))).toEqual([]);
  });
});
