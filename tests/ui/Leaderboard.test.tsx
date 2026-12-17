import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const track = vi.fn();
vi.mock('../../src/lib/analytics', () => ({ track: (...a: unknown[]) => track(...a), initAnalytics: () => {} }));

import { Leaderboard } from '../../src/ui/Leaderboard';
import { freshRun, type CaseRun } from '../../src/game/progress';
import { fixtureCase } from '../fixtures/fixtureCase';

const c = { ...fixtureCase, id: 'case-1' };
import type { BoardEntry } from '../../src/lib/leaderboard';

function finishedRun(ranked: boolean): CaseRun {
  const run = freshRun(c);
  const ids = Object.keys(run.puzzles);
  ids.forEach((id, i) => { run.puzzles[id] = i < 2 ? { attempts: 1, points: 100, status: 'solved' } : { attempts: 2, points: 50, status: 'solved' }; });
  return { ...run, finished: true, ranked, activeMs: 754_400 };
}

const row = (nickname: string, clean: number, timeSec: number): BoardEntry => ({ caseId: c.id, nickname, clean, score: clean * 100, timeSec });

beforeEach(() => { localStorage.clear(); track.mockReset(); });

describe('Leaderboard', () => {
  it('shows this run: clean answers and time', async () => {
    render(<Leaderboard c={c} run={finishedRun(true)} deps={{ read: vi.fn().mockResolvedValue([]) }} />);
    expect(screen.getByTestId('run-clean')).toHaveTextContent('2 of 10');
    expect(screen.getByTestId('run-time')).toHaveTextContent('12m 34s');
    expect(await screen.findByText(/No one has posted yet/)).toBeInTheDocument();
  });

  it('lists the board in rank order', async () => {
    const read = vi.fn().mockResolvedValue([row('Slow', 8, 900), row('Fast', 8, 600), row('Top', 9, 1200)]);
    render(<Leaderboard c={c} run={finishedRun(true)} deps={{ read }} />);
    const items = await screen.findAllByTestId('board-row');
    expect(items.map((li) => li.textContent)).toEqual([
      expect.stringContaining('Top'), expect.stringContaining('Fast'), expect.stringContaining('Slow'),
    ]);
    expect(items[0]).toHaveTextContent('9/10');
    expect(items[0]).toHaveTextContent('20m 00s');
  });

  it('posts a first run under a nickname and marks it on the board', async () => {
    const posted: BoardEntry[] = [];
    const write = vi.fn(async (e: BoardEntry) => { posted.push(e); });
    const read = vi.fn(async () => [row('Top', 9, 1200), ...posted]);
    render(<Leaderboard c={c} run={finishedRun(true)} deps={{ write, read }} />);
    await userEvent.type(screen.getByLabelText('Nickname'), 'Night Owl');
    await userEvent.click(screen.getByRole('button', { name: 'Post to the leaderboard' }));
    expect(write).toHaveBeenCalledWith({ caseId: c.id, nickname: 'Night Owl', clean: 2, score: 600, timeSec: 754 });
    expect(await screen.findByText('Posted as Night Owl. You are number 2.')).toBeInTheDocument();
    expect(screen.queryByLabelText('Nickname')).not.toBeInTheDocument();
    const mine = (await screen.findAllByTestId('board-row'))[1];
    expect(mine).toHaveClass('mine');
    expect(track).toHaveBeenCalledWith('leaderboard_posted', { case_id: c.id, clean: 2 });
  });

  it('explains a bad nickname and does not post', async () => {
    const write = vi.fn();
    render(<Leaderboard c={c} run={finishedRun(true)} deps={{ write, read: vi.fn().mockResolvedValue([]) }} />);
    await userEvent.type(screen.getByLabelText('Nickname'), '<b>');
    await userEvent.click(screen.getByRole('button', { name: 'Post to the leaderboard' }));
    expect(write).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent('2 to 20 letters');
  });

  it('a replay cannot be posted', async () => {
    render(<Leaderboard c={c} run={finishedRun(false)} deps={{ read: vi.fn().mockResolvedValue([]) }} />);
    expect(screen.getByText(/Only your first time through a case goes on the leaderboard/)).toBeInTheDocument();
    expect(screen.queryByLabelText('Nickname')).not.toBeInTheDocument();
  });

  it('says so when the board cannot be reached', async () => {
    render(<Leaderboard c={c} run={finishedRun(true)} deps={{ read: vi.fn().mockRejectedValue(new Error('x')) }} />);
    expect(await screen.findByText("The leaderboard isn't available right now.")).toBeInTheDocument();
  });
});
