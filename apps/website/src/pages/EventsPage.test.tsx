import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderRoute } from '@/test/renderRoute';

import EventsPage from './EventsPage';

describe('EventsPage', () => {
  it('shows the coming-soon panel when there are no upcoming events', () => {
    renderRoute(<EventsPage />, '/events');
    expect(screen.getByRole('heading', { name: 'Upcoming events' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /New events for 2027 are coming soon/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Host or partner with us/i })).toHaveAttribute(
      'href',
      '/contact',
    );
  });

  it('lists past events with a recap link', () => {
    renderRoute(<EventsPage />, '/events');
    expect(screen.getByRole('heading', { name: 'Past events' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Humble Data Workshop' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'General Annual Meeting' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /View recap/i }).length).toBeGreaterThan(0);
  });

  it('only shows filters that have events', () => {
    renderRoute(<EventsPage />, '/events');
    expect(screen.getByRole('button', { name: 'Workshops' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Community' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Sports' })).not.toBeInTheDocument();
  });

  it('filters from the address so a refresh keeps the choice', () => {
    renderRoute(<EventsPage />, '/events', '/events?category=community');
    expect(screen.getByRole('heading', { name: 'General Annual Meeting' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Humble Data Workshop' })).not.toBeInTheDocument();
  });

  it('filters by search text', () => {
    renderRoute(<EventsPage />, '/events');
    fireEvent.change(screen.getByPlaceholderText('Find an event...'), {
      target: { value: 'humble' },
    });
    expect(screen.getByRole('heading', { name: 'Humble Data Workshop' })).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'General Annual Meeting' }),
    ).not.toBeInTheDocument();
  });
});
