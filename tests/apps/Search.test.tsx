import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { fixtureCase } from '../fixtures/fixtureCase';
import { freshRun } from '../../src/game/progress';
import { visibleItemIds } from '../../src/game/visibility';
import { validateCase, allItemIds } from '../../src/cases/validateCase';
import { phoneApps } from '../../src/apps/Home';
import { Search, SEARCH_APP } from '../../src/apps/Search';
import { describeItem } from '../../src/lib/describe';
import { caseStrings, localizeCase } from '../../src/i18n/caseText';
import type { CaseFile } from '../../src/cases/types';

const withSearches = (): CaseFile => {
  const c = structuredClone(fixtureCase);
  c.phone.searches = [
    { id: 'srch-old', query: 'pizza near me', at: '2026-12-20T18:00:00' },
    { id: 'srch-new', query: 'how to report a fraud', at: '2026-12-24T21:00:00' },
  ];
  return c;
};

describe('Search app', () => {
  it('appears on the home screen only when the case has searches', () => {
    expect(phoneApps(fixtureCase).map((a) => a.id)).not.toContain('search');
    expect(phoneApps(withSearches()).find((a) => a.id === 'search')?.label).toBe(SEARCH_APP);
  });

  it('lists recent searches newest first as pickable evidence', async () => {
    const c = withSearches();
    const picked: string[] = [];
    render(<Search c={c} visible={visibleItemIds(c, freshRun(c))} picking onPick={(id) => picked.push(id)} onBack={() => {}} />);
    const items = Array.from(document.querySelectorAll('[data-item]')).map((e) => e.getAttribute('data-item'));
    expect(items).toEqual(['srch-new', 'srch-old']);
    await userEvent.click(document.querySelector('[data-item="srch-old"]')!);
    expect(picked).toEqual(['srch-old']);
  });

  it('is validated, counted as evidence, described and translatable', () => {
    const c = withSearches();
    expect(validateCase(c)).toEqual([]);
    expect(allItemIds(c)).toContain('srch-new');
    expect(describeItem(c, 'srch-new')).toContain('how to report a fraud');
    expect(caseStrings(c)['search.srch-new.query']).toBe('how to report a fraud');
    const es = localizeCase(c, { 'search.srch-new.query': 'cómo denunciar un fraude' }, 'es');
    expect(es.phone.searches?.find((s) => s.id === 'srch-new')?.query).toBe('cómo denunciar un fraude');
  });
});
