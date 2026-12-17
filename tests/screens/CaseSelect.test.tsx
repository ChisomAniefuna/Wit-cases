import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../../src/App';
import { fixtureCase } from '../fixtures/fixtureCase';
import { saveProgress, setCaseLocks } from '../../src/game/progress';
import type { CaseFile } from '../../src/cases/types';

const mk = (n: 1 | 2 | 3, releaseDate: string, title: string): CaseFile => ({ ...fixtureCase, id: `case-${n}`, number: n, releaseDate, title, hook: `Hook ${n}` });
const cases = [mk(1, '2026-12-23', 'Silent Night'), mk(2, '2026-12-23', 'Second Story'), mk(3, '2026-12-30', 'New Year')];

function renderAt(path: string, today = '2026-12-24') {
  return render(<MemoryRouter initialEntries={[path]}><AppRoutes cases={cases} today={today} /></MemoryRouter>);
}

// These tests check the locked screens, so they turn the case locks on (players have them off).
beforeEach(() => setCaseLocks(true));
afterEach(() => setCaseLocks(false));

describe('CaseSelect', () => {
  it('a released, unlocked case shows title, hook and best score', () => {
    saveProgress({ version: 1, cases: { 'case-1': { bestScore: 640, finishedOnce: true, run: null } } });
    renderAt('/cases');
    expect(screen.getByText('Silent Night')).toBeInTheDocument();
    expect(screen.getByText('Hook 1')).toBeInTheDocument();
    expect(screen.getByText(/Best score 640 of 1000/)).toBeInTheDocument();
  });
  it('a case not yet released shows its release date', () => {
    renderAt('/cases');
    expect(screen.getByText('Coming 30 Dec')).toBeInTheDocument();
  });
  it('a case whose previous case is unfinished says so', () => {
    renderAt('/cases');
    expect(screen.getByText('Finish case 1 first')).toBeInTheDocument();
  });
  it('visiting a locked case link renders the locked screen instead of the case', () => {
    renderAt('/case/case-3');
    expect(screen.getByRole('heading', { name: /locked/i })).toBeInTheDocument();
    expect(screen.queryByTestId('case-screen')).not.toBeInTheDocument();
  });
  it('visiting an unknown case shows not found', () => {
    renderAt('/case/nope');
    expect(screen.getByRole('heading', { name: /no case file/i })).toBeInTheDocument();
  });
});

describe('CaseSelect with the locks off (what players get)', () => {
  beforeEach(() => { localStorage.clear(); setCaseLocks(false); });
  it('every case is a playable link, even unreleased and out of order', () => {
    renderAt('/cases', '2026-12-01');
    expect(screen.queryByText(/Coming/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Finish case/)).not.toBeInTheDocument();
    for (const n of [1, 2, 3]) expect(document.querySelector(`a[href="/case/case-${n}"]`)).not.toBeNull();
  });
  it('opening the last case directly shows the case, not the locked screen', () => {
    renderAt('/case/case-3', '2026-12-01');
    expect(screen.queryByRole('heading', { name: /locked/i })).not.toBeInTheDocument();
  });
});
