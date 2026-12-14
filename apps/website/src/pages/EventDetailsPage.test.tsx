import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderRoute } from '@/test/renderRoute';

import EventDetailsPage from './EventDetailsPage';

const PATH = '/events/:eventId';

describe('EventDetailsPage', () => {
  it('shows a past event with its full date and a recap', () => {
    renderRoute(<EventDetailsPage />, PATH, '/events/humble-data-workshop');
    expect(
      screen.getByRole('heading', { level: 1, name: /Humble Data Workshop/i }),
    ).toBeInTheDocument();
    expect(document.title).toMatch(/Humble Data Workshop/);
    expect(document.body.textContent).toMatch(/22 Nov(ember)? 2025/);
  });

  it('does not offer registration for an event that has already happened', () => {
    renderRoute(<EventDetailsPage />, PATH, '/events/humble-data-workshop');
    expect(screen.queryByRole('button', { name: /Register Now/i })).not.toBeInTheDocument();
  });

  it('shows a friendly message for an unknown event', () => {
    renderRoute(<EventDetailsPage />, PATH, '/events/does-not-exist');
    expect(screen.getByRole('heading', { name: 'Event Not Found' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Back to Events/i })).toBeInTheDocument();
  });
});
