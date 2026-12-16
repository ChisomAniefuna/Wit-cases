import { describe, it, expect, beforeAll } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../../src/App';
import { timing } from '../../src/ui/timing';
import { fixtureCase } from '../fixtures/fixtureCase';
import type { CaseFile } from '../../src/cases/types';

beforeAll(() => { timing.typingMs = 0; });

const tapCase: CaseFile = {
  ...fixtureCase,
  answerMode: 'tap',
  puzzles: fixtureCase.puzzles.map((p) => (p.kind === 'question' ? { ...p, options: undefined, answer: p.acceptedProof[0] } : p)),
};

async function openPhone(c: CaseFile) {
  const user = userEvent.setup();
  render(<MemoryRouter initialEntries={[`/case/${c.id}`]}><AppRoutes cases={[c]} today="2026-12-24" /></MemoryRouter>);
  await user.click(await screen.findByRole('button', { name: 'What happened?' }));
  await user.click(await screen.findByRole('button', { name: 'Open the phone' }));
  await user.click(screen.getByRole('button', { name: /Case notes/ }));
  return user;
}

const total = () => screen.getByTestId('case-total').textContent;
const pickItem = async (user: ReturnType<typeof userEvent.setup>, app: RegExp, id: string) => {
  await user.click(screen.getByRole('button', { name: app }));
  await user.click(document.querySelector(`[data-item="${id}"]`)!);
};

describe('Case notes and answering', () => {
  it('lists 10 puzzles and a live total out of 1000', async () => {
    await openPhone(fixtureCase);
    expect(screen.getAllByTestId('puzzle-row')).toHaveLength(10);
    expect(total()).toBe('0');
    expect(screen.getByText('/ 1000')).toBeInTheDocument();
  });

  it('options flow awards 100 for answer + accepted proof', async () => {
    const user = await openPhone(fixtureCase);
    await user.click(screen.getByRole('button', { name: /Question 1\?/ }));
    await user.click(screen.getByRole('button', { name: 'Option A' }));
    await user.click(screen.getByRole('button', { name: 'Attach proof' }));
    expect(screen.getByText(/Tap the item that proves it/)).toBeInTheDocument();
    await pickItem(user, /Phone/, 'call-1');
    expect(screen.getByText(/Anna Vale/, { selector: '.attached' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(within(screen.getByRole('dialog')).getByText(/\+100/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Done' }));
    expect(total()).toBe('100');
  });

  it('tap flow awards 50 for answer + other proof', async () => {
    const user = await openPhone(tapCase);
    await user.click(screen.getByRole('button', { name: /Question 2\?/ }));
    await user.click(screen.getByRole('button', { name: 'Choose answer' }));
    await pickItem(user, /Phone/, 'call-2');
    await user.click(screen.getByRole('button', { name: 'Attach proof' }));
    await pickItem(user, /Phone/, 'call-1');
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(within(screen.getByRole('dialog')).getByText(/\+50/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Done' }));
    expect(total()).toBe('50');
  });

  it('wrong then right shows 50, and skip appears only after 3 wrong', async () => {
    const user = await openPhone(fixtureCase);
    await user.click(screen.getByRole('button', { name: /Question 2\?/ }));
    await user.click(screen.getByRole('button', { name: 'Option B' }));
    await user.click(screen.getByRole('button', { name: 'Attach proof' }));
    await pickItem(user, /Phone/, 'call-2');
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(screen.getByText(/Not quite. Try again/)).toBeInTheDocument();
    expect(screen.getByText(/worth up to 50/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Skip for 0' })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Option A' }));
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    await user.click(screen.getByRole('button', { name: 'Done' }));
    expect(total()).toBe('50');

    await user.click(screen.getByRole('button', { name: /Question 3\?/ }));
    await user.click(screen.getByRole('button', { name: 'Option C' }));
    await user.click(screen.getByRole('button', { name: 'Attach proof' }));
    await pickItem(user, /Bank/, 'txn-2');
    for (let i = 0; i < 3; i++) await user.click(screen.getByRole('button', { name: 'Submit' }));
    await user.click(screen.getByRole('button', { name: 'Skip for 0' }));
    const row = screen.getAllByTestId('puzzle-row')[2];
    expect(within(row).getByText('Skipped')).toBeInTheDocument();
  });

  it('a lie puzzle lets the player pick a statement they have seen', async () => {
    const user = await openPhone(fixtureCase);
    await user.click(screen.getByRole('button', { name: /Which statement was a lie\?/ }));
    await user.click(screen.getByRole('button', { name: 'I was at home all night.' }));
    await user.click(screen.getByRole('button', { name: 'Attach proof' }));
    await pickItem(user, /Photos/, 'pho-1');
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(within(screen.getByRole('dialog')).getByText(/\+100/)).toBeInTheDocument();
  });

  it('locked puzzles show as Locked and cannot be opened', async () => {
    await openPhone(fixtureCase);
    const row = screen.getAllByTestId('puzzle-row')[8];
    expect(within(row).getByText('Locked')).toBeInTheDocument();
    expect(row).toBeDisabled();
  });

  it('cancelling a pick returns to the sheet', async () => {
    const user = await openPhone(fixtureCase);
    await user.click(screen.getByRole('button', { name: /Question 1\?/ }));
    await user.click(screen.getByRole('button', { name: 'Attach proof' }));
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.getByRole('button', { name: 'Submit' })).toBeDisabled();
  });

  it('when all 10 are solved or skipped, "Close the case" goes to the result', async () => {
    const user = await openPhone(fixtureCase);
    expect(screen.queryByRole('button', { name: 'Close the case' })).not.toBeInTheDocument();
    const proofs: Record<number, [RegExp, string]> = {
      1: [/Phone/, 'call-1'], 2: [/Phone/, 'call-2'], 3: [/Bank/, 'txn-2'], 4: [/Mail/, 'mail-1'], 5: [/Mail/, 'mail-1'],
      6: [/Calendar/, 'cal-1'], 7: [/Photos/, 'pho-1'], 8: [/Bank/, 'txn-1'], 9: [/Phone/, 'call-3'],
    };
    for (let n = 1; n <= 9; n++) {
      await user.click(screen.getByRole('button', { name: new RegExp(`Question ${n}\\?`) }));
      await user.click(screen.getByRole('button', { name: 'Option A' }));
      await user.click(screen.getByRole('button', { name: 'Attach proof' }));
      await pickItem(user, ...proofs[n]);
      await user.click(screen.getByRole('button', { name: 'Submit' }));
      await user.click(screen.getByRole('button', { name: 'Done' }));
    }
    await user.click(screen.getByRole('button', { name: /Which statement was a lie\?/ }));
    await user.click(screen.getByRole('button', { name: 'I was at home all night.' }));
    await user.click(screen.getByRole('button', { name: 'Attach proof' }));
    await pickItem(user, /Phone/, 'call-1');
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    await user.click(screen.getByRole('button', { name: 'Done' }));
    expect(total()).toBe('900');
    await user.click(screen.getByRole('button', { name: 'Close the case' }));
    expect(await screen.findByTestId('result-screen')).toBeInTheDocument();
  });
});
