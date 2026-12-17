import { describe, it, expect, vi, beforeEach, beforeAll, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

const track = vi.fn();
vi.mock('../../src/lib/analytics', () => ({ track: (...a: unknown[]) => track(...a), initAnalytics: () => {} }));

import { AppRoutes } from '../../src/App';
import { shareText } from '../../src/lib/share';
import { saveProgress, freshRun, loadProgress, type CaseRun, setCaseLocks } from '../../src/game/progress';
import { timing } from '../../src/ui/timing';
import { fixtureCase } from '../fixtures/fixtureCase';
import type { CaseFile } from '../../src/cases/types';

beforeAll(() => { timing.typingMs = 0; });
beforeEach(() => track.mockReset());

const c1: CaseFile = { ...fixtureCase, id: 'case-1', number: 1 };
const c2: CaseFile = { ...fixtureCase, id: 'case-2', number: 2, title: 'Second', releaseDate: '2026-12-30' };

function seed(finished: boolean, best = 700): CaseRun {
  const run = freshRun(c1);
  run.chatLog = ['n1', 'n2', 'n3', 'n5', 'n6'];
  run.chatNodeId = 'n6';
  for (const p of c1.puzzles) run.puzzles[p.id] = { attempts: 1, points: 100, status: 'solved' };
  run.puzzles.p3 = { attempts: 1, points: 50, status: 'solved' };
  run.puzzles.p7 = { attempts: 3, points: 0, status: 'skipped' };
  run.finished = finished;
  saveProgress({ version: 1, cases: { 'case-1': { bestScore: best, finishedOnce: finished, run } } });
  return run;
}

const renderAt = (path: string) =>
  render(<MemoryRouter initialEntries={[path]}><AppRoutes cases={[c1, c2]} today="2026-12-24" /></MemoryRouter>);

// These tests check the locked screens, so they turn the case locks on (players have them off).
beforeEach(() => setCaseLocks(true));
afterEach(() => setCaseLocks(false));

describe('shareText', () => {
  it('is the exact spoiler-free string', () => {
    expect(shareText(c1, 850, 'https://witness.example/case/case-1?utm_source=share'))
      .toBe('I closed Case 1: The Fixture on Witness with 850/1000. Can you beat it? https://witness.example/case/case-1?utm_source=share');
  });
  it('contains no reveal text', () => {
    const t = shareText(c1, 850, 'u?utm_source=share');
    expect(t).not.toContain(c1.reveal.summary);
  });
});

describe('Result', () => {
  it('shows score, best score, what happened and the timeline', () => {
    seed(true, 900);
    renderAt('/case/case-1/result');
    expect(screen.getByTestId('result-score')).toHaveTextContent('850');
    expect(screen.getByText(/Your best is 900/)).toBeInTheDocument();
    expect(screen.getByText('Anna did it.')).toBeInTheDocument();
    expect(screen.getByText('22:30 Anna leaves')).toBeInTheDocument();
  });

  it('missed clues list matches puzzles below full', () => {
    seed(true);
    renderAt('/case/case-1/result');
    const missed = screen.getAllByTestId('missed-clue');
    expect(missed).toHaveLength(2);
    expect(missed[0]).toHaveTextContent('Question 3?');
    expect(missed[0]).toHaveTextContent('Ben Vale');
    expect(missed[1]).toHaveTextContent('Question 7?');
    expect(missed[1]).toHaveTextContent('Dinner');
  });

  it('shows when the next case opens', () => {
    seed(true);
    renderAt('/case/case-1/result');
    expect(screen.getByText(/Case 2 opens 30 Dec/)).toBeInTheDocument();
  });

  it('a result link without a finished run goes back to the case', () => {
    seed(false);
    renderAt('/case/case-1/result');
    expect(screen.getByTestId('case-screen')).toBeInTheDocument();
  });

  it('play again starts a fresh run and keeps the best score', async () => {
    seed(true, 900);
    renderAt('/case/case-1/result');
    await userEvent.click(screen.getByRole('button', { name: 'Play again' }));
    expect(await screen.findByTestId('case-screen')).toBeInTheDocument();
    const p = loadProgress().cases['case-1'];
    expect(p.bestScore).toBe(900);
    expect(p.run!.finished).toBe(false);
  });

  it('sharing copies the text when navigator.share is missing and fires result_shared', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    seed(true);
    renderAt('/case/case-1/result');
    await userEvent.click(screen.getByRole('button', { name: 'Share your score' }));
    expect(await screen.findByText('Copied')).toBeInTheDocument();
    expect(writeText.mock.calls[0][0]).toMatch(/with 850\/1000\. Can you beat it\? .*\/case\/case-1\?utm_source=share$/);
    expect(track).toHaveBeenCalledWith('result_shared', { case_id: 'case-1', score: 850 });
  });

  it('closing the case fires case_finished once with the score', async () => {
    seed(false);
    const user = userEvent.setup();
    renderAt('/case/case-1');
    await user.click(screen.getByRole('button', { name: /Case notes/ }));
    await user.click(screen.getByRole('button', { name: 'Close the case' }));
    expect(await screen.findByTestId('result-screen')).toBeInTheDocument();
    expect(track.mock.calls.filter((x) => x[0] === 'case_finished')).toEqual([['case_finished', { case_id: 'case-1', score: 850 }]]);
  });

  it('shows the leaderboard section with this run', async () => {
    seed(true);
    renderAt('/case/case-1/result');
    expect(screen.getByRole('heading', { name: 'Leaderboard' })).toBeInTheDocument();
    expect(screen.getByTestId('run-clean')).toHaveTextContent('8 of 10');
    expect(await screen.findByText("The leaderboard isn't available right now.")).toBeInTheDocument();
  });
});
