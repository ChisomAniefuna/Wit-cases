import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { WitnessChat } from '../../src/apps/WitnessChat';
import { useCaseRun } from '../../src/game/useCaseRun';
import { fixtureCase as c } from '../fixtures/fixtureCase';

function Harness({ onOpenPhone = () => {}, seen = 0 }: { onOpenPhone?: () => void; seen?: number }) {
  const api = useCaseRun(c);
  const [seenCount, setSeen] = useState(seen);
  return <WitnessChat c={c} api={api} typingMs={0} seenCount={seenCount} onSeen={setSeen} onOpenPhone={onOpenPhone} />;
}

describe('WitnessChat', () => {
  it('shows witness messages up to the first choices', async () => {
    render(<Harness />);
    expect(await screen.findByText('I need your help.')).toBeInTheDocument();
    expect(screen.getByText('Hello. Are you the detective?')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'What happened?' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Who are you?' })).toBeInTheDocument();
    expect(screen.getByText('Anna Vale')).toBeInTheDocument();
  });

  it('tapping a reply shows it as a player bubble and continues', async () => {
    render(<Harness />);
    await userEvent.click(await screen.findByRole('button', { name: 'Who are you?' }));
    expect(await screen.findByText('Here is his phone.')).toBeInTheDocument();
    const bubble = screen.getByText('Who are you?');
    expect(bubble.closest('.bubble')).toHaveClass('me');
    expect(screen.queryByRole('button', { name: 'What happened?' })).not.toBeInTheDocument();
  });

  it('the player can type their own reply instead of picking one', async () => {
    render(<Harness />);
    const box = await screen.findByRole('textbox', { name: 'Type your own reply' });
    await userEvent.type(box, 'I am a friend of the family');
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));
    const mine = await screen.findByText('I am a friend of the family');
    expect(mine.closest('.bubble')).toHaveClass('me');
    expect(screen.queryByText('What happened?')).not.toBeInTheDocument();
    expect(await screen.findByText('I was at home all night.')).toBeInTheDocument();
    expect(screen.queryByRole('textbox', { name: 'Type your own reply' })).not.toBeInTheDocument();
  });

  it('Send is disabled until something is typed, and Enter sends', async () => {
    render(<Harness />);
    expect(await screen.findByRole('button', { name: 'Send' })).toBeDisabled();
    await userEvent.type(screen.getByRole('textbox', { name: 'Type your own reply' }), 'hello{Enter}');
    expect(await screen.findByText('hello')).toBeInTheDocument();
  });

  it('when the end is reached an "Open the phone" button appears', async () => {
    const onOpen = vi.fn();
    render(<Harness onOpenPhone={onOpen} />);
    expect(screen.queryByRole('button', { name: 'Open the phone' })).not.toBeInTheDocument();
    await userEvent.click(await screen.findByRole('button', { name: 'What happened?' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Open the phone' }));
    expect(onOpen).toHaveBeenCalled();
  });

  it('shows a typing indicator before each new witness message', async () => {
    vi.useFakeTimers();
    const api = { run: { chatLog: ['n1', 'n2'], chatNodeId: 'n2' }, chatEnded: false, choose: () => {} } as never;
    render(<WitnessChat c={c} api={api} typingMs={600} seenCount={0} onSeen={() => {}} />);
    expect(screen.getByLabelText('Anna Vale is typing')).toBeInTheDocument();
    expect(screen.queryByText('Hello. Are you the detective?')).not.toBeInTheDocument();
    await act(async () => { vi.advanceTimersByTime(650); });
    expect(screen.getByText('Hello. Are you the detective?')).toBeInTheDocument();
    vi.useRealTimers();
  });

  it('already-seen messages appear at once', () => {
    const api = { run: { chatLog: ['n1', 'n2'], chatNodeId: 'n2' }, chatEnded: false, choose: () => {} } as never;
    render(<WitnessChat c={c} api={api} typingMs={600} seenCount={2} onSeen={() => {}} />);
    expect(screen.getByText('I need your help.')).toBeInTheDocument();
  });
});
