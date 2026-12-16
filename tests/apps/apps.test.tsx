import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { fixtureCase as c } from '../fixtures/fixtureCase';
import { freshRun } from '../../src/game/progress';
import { visibleItemIds } from '../../src/game/visibility';
import { Messages } from '../../src/apps/Messages';
import { Photos } from '../../src/apps/Photos';
import { PhoneApp } from '../../src/apps/PhoneApp';
import { Bank } from '../../src/apps/Bank';
import { Mail } from '../../src/apps/Mail';
import { Calendar } from '../../src/apps/Calendar';
import { InnerCircle } from '../../src/apps/InnerCircle';
import { Home } from '../../src/apps/Home';

const visible = visibleItemIds(c, freshRun(c)); // call-3 and pho-2 locked
const base = { c, visible, picking: false, onPick: () => {}, onBack: () => {} };
const items = () => Array.from(document.querySelectorAll('[data-item]')).map((e) => e.getAttribute('data-item'));

describe('evidence apps', () => {
  it('Messages lists threads and opens a thread with its messages', async () => {
    render(<Messages {...base} />);
    await userEvent.click(screen.getByText('Anna Vale'));
    expect(screen.getByText('Coming home tonight.')).toBeInTheDocument();
    expect(items()).toEqual(['msg-1', 'msg-2']);
  });

  it('Photos lists only visible photos newest first', () => {
    render(<Photos {...base} />);
    expect(items()).toEqual(['pho-1']);
  });

  it('Photos opens a photo with its date, time and place', async () => {
    render(<Photos {...base} />);
    await userEvent.click(screen.getByLabelText('Dinner'));
    expect(screen.getByText(/24 Dec/)).toBeInTheDocument();
    expect(screen.getByText(/Home/)).toBeInTheDocument();
  });

  it('Phone Recents lists visible calls newest first', () => {
    render(<PhoneApp {...base} />);
    expect(items()).toEqual(['call-2', 'call-1']);
  });

  it('Phone Favourites lists people with favourite: true', async () => {
    render(<PhoneApp {...base} />);
    await userEvent.click(screen.getByRole('tab', { name: 'Favourites' }));
    expect(items()).toEqual(['per-anna', 'per-cora']);
  });

  it('Bank shows balance and signed amounts in the case currency, newest first', () => {
    render(<Bank {...base} />);
    expect(screen.getByText('£1,000.00')).toBeInTheDocument();
    expect(screen.getByText('-£250.00')).toBeInTheDocument();
    expect(screen.getByText('+£900.00')).toBeInTheDocument();
    expect(items()).toEqual(['txn-2', 'txn-1', 'txn-3']);
  });

  it('Mail shows the inbox, then sent', async () => {
    render(<Mail {...base} />);
    expect(items()).toEqual(['mail-1']);
    await userEvent.click(screen.getByRole('tab', { name: 'Sent' }));
    expect(items()).toEqual(['mail-2']);
  });

  it('Mail opens a message body', async () => {
    render(<Mail {...base} />);
    await userEvent.click(screen.getByText('Your will'));
    expect(screen.getByText('Signed copy attached.')).toBeInTheDocument();
  });

  it('Calendar lists events newest first', () => {
    render(<Calendar {...base} />);
    expect(items()).toEqual(['cal-2', 'cal-1']);
  });

  it('InnerCircle groups people by relation', () => {
    render(<InnerCircle {...base} />);
    const daughter = screen.getByRole('group', { name: 'Daughter' });
    expect(within(daughter).getByText('Anna Vale')).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Solicitor' })).toBeInTheDocument();
  });

  it('in picking mode tapping an item calls onPick with its id', async () => {
    const onPick = vi.fn();
    render(<PhoneApp {...base} picking onPick={onPick} />);
    await userEvent.click(document.querySelector('[data-item="call-1"]')!);
    expect(onPick).toHaveBeenCalledWith('call-1');
  });

  it('in picking mode tapping a photo picks it instead of opening it', async () => {
    const onPick = vi.fn();
    render(<Photos {...base} picking onPick={onPick} />);
    await userEvent.click(screen.getByLabelText('Dinner'));
    expect(onPick).toHaveBeenCalledWith('pho-1');
  });
});

describe('Home', () => {
  it('shows every app and the live score', () => {
    render(<Home c={c} score={150} unread={0} onOpen={() => {}} onPro={() => {}} />);
    for (const name of ['Anna Vale', 'Messages', 'Photos', 'Phone', 'Bank', 'Mail', 'Calendar', 'Inner circle', 'Case notes']) {
      expect(screen.getByRole('button', { name: new RegExp(name) })).toBeInTheDocument();
    }
    expect(screen.getByText('150 / 1000')).toBeInTheDocument();
  });
  it('shows an unread badge on the witness app', () => {
    render(<Home c={c} score={0} unread={2} onOpen={() => {}} onPro={() => {}} />);
    expect(screen.getByLabelText('2 unread')).toBeInTheDocument();
  });
  it('opens an app', async () => {
    const onOpen = vi.fn();
    render(<Home c={c} score={0} unread={0} onOpen={onOpen} onPro={() => {}} />);
    await userEvent.click(screen.getByRole('button', { name: /Bank/ }));
    expect(onOpen).toHaveBeenCalledWith('bank');
  });
});
