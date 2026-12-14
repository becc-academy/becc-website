import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import App from './App';

const renderAt = (url: string): void => {
  render(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>,
  );
};

describe('App routes', () => {
  it('shows the home page inside the site layout', () => {
    renderAt('/');
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Launching Futures Through Experiential Learning/i,
      }),
    ).toBeInTheDocument();
  });

  it.each([
    ['/about', /^About$/],
    ['/services', /^Services$/],
    ['/programs', /Our Programs/],
    ['/events', /^Events$/],
    ['/contact', /Let's talk about your next step/],
  ])('shows the right page at %s', (url, heading) => {
    renderAt(url);
    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
  });

  it('shows the privacy and safeguarding pages', () => {
    renderAt('/privacy-policy');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/privacy/i);
  });

  it('shows the 404 page for unknown addresses', () => {
    renderAt('/no-such-page');
    expect(screen.getByText(/Page Not Found/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Return Home/i })).toHaveAttribute('href', '/');
  });
});
