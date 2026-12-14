import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderRoute } from '@/test/renderRoute';

import AboutPage from './AboutPage';

describe('AboutPage', () => {
  it('shows the page heading and title', () => {
    renderRoute(<AboutPage />, '/about');
    expect(screen.getByRole('heading', { level: 1, name: 'About' })).toBeInTheDocument();
    expect(document.title).toBe('About Us | Becc Academy');
  });

  it('shows our story, mission, vision and values', () => {
    renderRoute(<AboutPage />, '/about');
    expect(
      screen.getByRole('heading', { name: /Educating Minds, Inspiring Hearts/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Our Mission' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Our Vision' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Core Values' })).toBeInTheDocument();
  });

  it('uses "experiential learning" and makes no overclaims', () => {
    const { container } = renderRoute(<AboutPage />, '/about');
    expect(container.textContent).not.toMatch(/experience learning/i);
    expect(container.textContent).not.toMatch(/thousands of learners/i);
  });

  it('introduces the leadership team', () => {
    renderRoute(<AboutPage />, '/about');
    expect(
      screen.getByRole('heading', { name: /Meet Our Distinguished Leadership/i }),
    ).toBeInTheDocument();
    for (const name of [
      'Edmund N. O. Akogeram',
      'Barbara O. Asiamah',
      'Clifford O. Yeboah',
      'Clifford N. Sarpong',
    ]) {
      expect(screen.getByText(name)).toBeInTheDocument();
    }
  });
});
