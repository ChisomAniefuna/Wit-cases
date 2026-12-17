import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

const track = vi.fn();
vi.mock('../../src/lib/analytics', () => ({ track: (...a: unknown[]) => track(...a), initAnalytics: () => {} }));

import { AppRoutes } from '../../src/App';
import { setCaseLocks } from '../../src/game/progress';
import { fixtureCase } from '../fixtures/fixtureCase';
import type { CaseFile } from '../../src/cases/types';

const c1: CaseFile = { ...fixtureCase, id: 'case-1', number: 1, title: 'Silent Night', hook: 'Hook one.' };
const c2: CaseFile = { ...fixtureCase, id: 'case-2', number: 2, title: 'Second', hook: 'Hook two.', releaseDate: '2026-12-30' };

const renderAt = (path: string, today = '2026-12-24') =>
  render(<MemoryRouter initialEntries={[path]}><AppRoutes cases={[c1, c2]} today={today} /></MemoryRouter>);

// These tests check the locked screens, so they turn the case locks on (players have them off).
beforeEach(() => setCaseLocks(true));
afterEach(() => setCaseLocks(false));

describe('Landing page', () => {
  it('is the first thing a visitor sees', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { level: 1, name: 'Witness' })).toBeInTheDocument();
    expect(screen.queryByText('Hook one.')).toBeInTheDocument(); // case teaser
    expect(screen.queryByTestId('case-list')).not.toBeInTheDocument();
  });

  it('explains how it works in three steps', () => {
    renderAt('/');
    expect(screen.getAllByTestId('how-step')).toHaveLength(3);
  });

  it('the main button takes the player to the case files', async () => {
    renderAt('/');
    await userEvent.click(screen.getAllByRole('link', { name: /Open the case files/ })[0]);
    expect(screen.getByTestId('case-list')).toBeInTheDocument();
    expect(screen.getByText('Silent Night')).toBeInTheDocument();
  });

  it('shows whether each case is open or when it opens', () => {
    renderAt('/');
    expect(screen.getByText('Play now')).toBeInTheDocument();
    expect(screen.getByText('Coming 30 Dec')).toBeInTheDocument();
  });

  it('before launch the button still leads to the case files, which show the date', () => {
    renderAt('/', '2026-12-17');
    expect(screen.getAllByText('Coming 23 Dec').length).toBeGreaterThan(0);
  });

  it('the Pro waitlist opens from the landing page', async () => {
    renderAt('/');
    await userEvent.click(screen.getByRole('button', { name: 'Join the Pro waitlist' }));
    expect(screen.getByRole('heading', { name: 'Coming to Witness Pro' })).toBeInTheDocument();
    expect(track).toHaveBeenCalledWith('pro_feature_tapped', { feature: 'live_witness', from: 'landing' });
  });

  it('the case files link back to the landing page', async () => {
    renderAt('/cases');
    await userEvent.click(screen.getByRole('link', { name: /About Witness/ }));
    expect(screen.getAllByTestId('how-step')).toHaveLength(3);
  });

  it('leaving a locked case goes back to the case files', async () => {
    renderAt('/case/case-2');
    await userEvent.click(screen.getByRole('link', { name: 'Back to cases' }));
    expect(screen.getByTestId('case-list')).toBeInTheDocument();
  });
});
