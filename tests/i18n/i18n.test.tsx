import { describe, it, expect, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { en } from '../../src/i18n/en';
import { es } from '../../src/i18n/es';
import { fr } from '../../src/i18n/fr';
import { pt } from '../../src/i18n/pt';
import { de } from '../../src/i18n/de';
import { detectLang, setCurrentLang, t } from '../../src/i18n';
import { LangProvider } from '../../src/i18n/LangProvider';
import { AppRoutes } from '../../src/App';
import { fixtureCase } from '../fixtures/fixtureCase';

const holes = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

afterEach(() => { setCurrentLang('en'); localStorage.clear(); });

describe.each([['es', es], ['fr', fr], ['pt', pt], ['de', de]] as const)('%s interface text', (_lang, dict) => {
  it('has exactly the English keys', () => expect(Object.keys(dict).sort()).toEqual(Object.keys(en).sort()));
  it('keeps every {placeholder} and has no empty strings or em dashes', () => {
    for (const k of Object.keys(en) as (keyof typeof en)[]) {
      expect(holes(dict[k]), k).toEqual(holes(en[k]));
      expect(dict[k].trim(), k).not.toBe('');
      expect(dict[k], k).not.toContain('—');
    }
  });
});

describe('detectLang', () => {
  it('prefers a saved choice', () => expect(detectLang('de', ['fr-FR'])).toBe('de'));
  it('uses the first supported browser language', () => expect(detectLang(null, ['ja', 'pt-BR', 'es'])).toBe('pt'));
  it('falls back to English', () => expect(detectLang('xx', ['ja', 'zh'])).toBe('en'));
});

describe('t', () => {
  it('fills values and follows the current language', () => {
    expect(t('home.case', { n: 2, title: 'X' })).toBe('Case 2: X');
    setCurrentLang('fr');
    expect(t('home.case', { n: 2, title: 'X' })).toBe('Dossier 2 : X');
  });
});

describe('language picker', () => {
  it('switches the whole landing page and remembers the choice', async () => {
    const c = { ...fixtureCase, id: 'case-1', number: 1 as const };
    render(<MemoryRouter><LangProvider initial="es"><AppRoutes cases={[c]} today="2026-12-24" /></LangProvider></MemoryRouter>);
    expect(await screen.findByText('Alguien está mintiendo.')).toBeInTheDocument();
    await userEvent.selectOptions(screen.getByLabelText('Idioma'), 'de');
    expect(await screen.findByText('Jemand lügt.')).toBeInTheDocument();
    expect(localStorage.getItem('witness.lang')).toBe('de');
  });
});
