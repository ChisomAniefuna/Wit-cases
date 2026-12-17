import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../../src/App';
import { fixtureCase } from '../fixtures/fixtureCase';
import type { CaseFile } from '../../src/cases/types';

const c: CaseFile = { ...fixtureCase, id: 'case-1', number: 1, releaseDate: '2026-12-01', title: 'Silent Night', hook: 'Hook 1' };

describe('leaving a case from the witness chat', () => {
  beforeEach(() => localStorage.clear());

  it('the chat that opens a case has a back button to the case list', async () => {
    render(<MemoryRouter initialEntries={['/case/case-1']}><AppRoutes cases={[c]} today="2026-12-24" /></MemoryRouter>);
    expect(screen.getByTestId('case-screen')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /Cases/ }));
    expect(screen.queryByTestId('case-screen')).not.toBeInTheDocument();
    expect(screen.getByText('Hook 1')).toBeInTheDocument();
  });
});
