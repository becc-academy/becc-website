import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderRoute } from '@/test/renderRoute';

import HomePage from './HomePage';

describe('HomePage', () => {
  it('sets its own page title', () => {
    renderRoute(<HomePage />);
    expect(document.title).toMatch(/Becc Academy/);
  });

  it('shows the hero with both calls to action', () => {
    renderRoute(<HomePage />);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Launching Futures Through Experiential Learning/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Get Involved/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Contact Us/i })).toHaveAttribute('href', '/contact');
  });

  it('shows the mission and the Becc Code values', () => {
    renderRoute(<HomePage />);
    expect(
      screen.getByRole('heading', { name: /Educating Minds, Inspiring Hearts/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'The Becc Code' })).toBeInTheDocument();
    for (const value of ['Build', 'Create', 'Change']) {
      expect(screen.getByRole('heading', { level: 3, name: value })).toBeInTheDocument();
    }
  });

  it('lists the featured programs', () => {
    renderRoute(<HomePage />);
    const heading = screen.getByRole('heading', { name: 'Featured Programs' });
    const section = heading.closest('section') ?? document.body;
    expect(
      within(section).getByRole('heading', { name: 'Innovators Program' }),
    ).toBeInTheDocument();
    expect(within(section).getByRole('heading', { name: 'Summer Code Camp' })).toBeInTheDocument();
  });

  it('shows the gallery and testimonials', () => {
    renderRoute(<HomePage />);
    expect(screen.getByRole('heading', { name: 'Learning in action' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Testimonials' })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { name: 'Learning became fun' }).length).toBeGreaterThan(
      0,
    );
  });

  it('uses "Becc Academy" and never the old B.E.C.C spelling', () => {
    const { container } = renderRoute(<HomePage />);
    expect(container.textContent).not.toMatch(/B\.E\.C\.C/);
  });
});
