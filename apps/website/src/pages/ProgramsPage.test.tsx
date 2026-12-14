import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderRoute } from '@/test/renderRoute';

import ProgramsPage from './ProgramsPage';

describe('ProgramsPage', () => {
  it('lists every program', () => {
    renderRoute(<ProgramsPage />, '/programs');
    expect(screen.getByRole('heading', { level: 1, name: 'Our Programs' })).toBeInTheDocument();
    for (const name of [
      'Innovators Program',
      'Summer Code Camp',
      'Foundations Lab',
      'Educators Network (Train-the-Trainer)',
    ]) {
      expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument();
    }
  });

  it('shows fees and intakes as "To be confirmed" rather than made-up values', () => {
    renderRoute(<ProgramsPage />, '/programs');
    expect(screen.getAllByText(/To be confirmed/i).length).toBeGreaterThan(0);
  });

  it('has an FAQ for parents and learners', () => {
    renderRoute(<ProgramsPage />, '/programs');
    expect(
      screen.getByRole('heading', { name: /Questions parents and learners ask/i }),
    ).toBeInTheDocument();
  });

  it('opens the enquiry form with the program filled in', () => {
    renderRoute(<ProgramsPage />, '/programs');
    const [firstApply] = screen.getAllByRole('button', { name: /Apply Now/i });
    fireEvent.click(firstApply as HTMLElement);
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toHaveValue('Innovators Program');
  });

  it('keeps the enquiry form open after a refresh (state lives in the address)', () => {
    renderRoute(<ProgramsPage />, '/programs', '/programs?apply=summer-code-camp');
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toHaveValue('Summer Code Camp');
  });

  it('closes the enquiry form', () => {
    renderRoute(<ProgramsPage />, '/programs', '/programs?apply=summer-code-camp');
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
