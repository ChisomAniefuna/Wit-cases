import { describe, it, expect, vi, beforeAll } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

const track = vi.fn();
vi.mock('../../src/lib/analytics', () => ({ track: (...a: unknown[]) => track(...a), initAnalytics: () => {} }));

import { AppRoutes } from '../../src/App';
import { timing } from '../../src/ui/timing';
import { fixtureCase as c } from '../fixtures/fixtureCase';

beforeAll(() => { timing.typingMs = 0; });

describe('analytics wiring', () => {
  it('fires case_opened, chat_finished and puzzle_answered once per submit', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter initialEntries={['/case/fixture']}><AppRoutes cases={[c]} today="2026-12-24" /></MemoryRouter>);
    await user.click(await screen.findByRole('button', { name: 'What happened?' }));
    await user.click(await screen.findByRole('button', { name: 'Open the phone' }));
    await user.click(screen.getByRole('button', { name: /Case notes/ }));
    await user.click(screen.getByRole('button', { name: /Question 1\?/ }));
    await user.click(screen.getByRole('button', { name: 'Option B' }));
    await user.click(screen.getByRole('button', { name: 'Attach proof' }));
    await user.click(screen.getByRole('button', { name: /Phone/ }));
    await user.click(document.querySelector('[data-item="call-1"]')!);
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    const names = track.mock.calls.map((x) => x[0]);
    expect(names.filter((n) => n === 'case_opened').length).toBeGreaterThanOrEqual(1);
    expect(names).toContain('chat_finished');
    expect(track.mock.calls.filter((x) => x[0] === 'puzzle_answered')).toEqual([
      ['puzzle_answered', { case_id: 'fixture', puzzle_id: 'p1', result: 'wrong', attempt: 1 }],
    ]);
  });
});
