import { describe, it, expect, vi, beforeEach, beforeAll } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

const track = vi.fn();
vi.mock('../../src/lib/analytics', () => ({ track: (...a: unknown[]) => track(...a), initAnalytics: () => {} }));
const join = vi.fn();
vi.mock('../../src/lib/waitlist', async (orig) => ({ ...(await orig<object>()), joinWaitlist: (...a: unknown[]) => join(...a) }));

import { ProTeaser } from '../../src/ui/ProTeaser';
import { AppRoutes } from '../../src/App';
import { timing } from '../../src/ui/timing';
import { fixtureCase as c } from '../fixtures/fixtureCase';

beforeAll(() => { timing.typingMs = 0; });
beforeEach(() => { track.mockReset(); join.mockReset(); });

describe('ProTeaser', () => {
  it('tapping "Talk to the witness live" opens the sheet and fires pro_feature_tapped', async () => {
    const user = userEvent.setup();
    render(<MemoryRouter initialEntries={['/case/fixture']}><AppRoutes cases={[c]} today="2026-12-24" /></MemoryRouter>);
    await user.click(await screen.findByRole('button', { name: 'What happened?' }));
    await user.click(await screen.findByRole('button', { name: 'Open the phone' }));
    await user.click(screen.getByRole('button', { name: /Talk to the witness live/ }));
    expect(screen.getByRole('heading', { name: 'Coming to Witness Pro' })).toBeInTheDocument();
    expect(track).toHaveBeenCalledWith('pro_feature_tapped', { case_id: 'fixture', feature: 'live_witness' });
  });

  it('an invalid email shows a message without calling the waitlist', async () => {
    const user = userEvent.setup();
    render(<ProTeaser feature="room_scan" onClose={() => {}} />);
    await user.type(screen.getByLabelText('Email'), 'nope');
    await user.click(screen.getByRole('button', { name: 'Join the waitlist' }));
    expect(screen.getByText('Enter a valid email')).toBeInTheDocument();
    expect(join).not.toHaveBeenCalled();
  });

  it('a failed join shows the error copy', async () => {
    join.mockResolvedValue('error');
    const user = userEvent.setup();
    render(<ProTeaser feature="room_scan" onClose={() => {}} />);
    await user.type(screen.getByLabelText('Email'), 'sam@example.com');
    await user.click(screen.getByRole('button', { name: 'Join the waitlist' }));
    expect(await screen.findByText("That didn't go through. Try again in a moment.")).toBeInTheDocument();
    expect(track).not.toHaveBeenCalledWith('waitlist_joined', expect.anything());
  });

  it('success shows the confirmation and fires waitlist_joined', async () => {
    join.mockResolvedValue('ok');
    const user = userEvent.setup();
    render(<ProTeaser feature="live_witness" onClose={() => {}} />);
    await user.type(screen.getByLabelText('Email'), 'sam@example.com');
    await user.click(screen.getByRole('button', { name: 'Join the waitlist' }));
    expect(await screen.findByText("You're on the list.")).toBeInTheDocument();
    expect(join).toHaveBeenCalledWith('sam@example.com', 'live_witness');
    expect(track).toHaveBeenCalledWith('waitlist_joined', { feature: 'live_witness' });
  });
});
