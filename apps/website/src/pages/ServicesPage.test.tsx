import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderRoute } from '@/test/renderRoute';

import ServicesPage from './ServicesPage';

const services = [
  ['digital-skills', 'Digital Skills Training'],
  ['corporate-training', 'Corporate Training'],
  ['mentorship', 'Mentorship Programs'],
  ['youth', 'Youth Programs'],
  ['creative-workshops', 'Creative Workshops'],
  ['innovation', 'Innovation & Entrepreneurship'],
] as const;

describe('ServicesPage', () => {
  it('shows the page heading and title', () => {
    renderRoute(<ServicesPage />, '/services');
    expect(screen.getByRole('heading', { level: 1, name: 'Services' })).toBeInTheDocument();
    expect(document.title).toBe('Services | Becc Academy');
  });

  it('shows all six services, each with an anchor the footer can link to', () => {
    const { container } = renderRoute(<ServicesPage />, '/services');
    for (const [id, title] of services) {
      expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument();
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    }
  });

  it('points every service button somewhere real', () => {
    renderRoute(<ServicesPage />, '/services');
    for (const name of ['Find a Mentor', 'View Youth Programs', 'Start Building']) {
      const link = screen.getByRole('link', { name });
      expect(link.getAttribute('href')).toMatch(/^\/(programs|contact|events)/);
    }
  });

  it('ends with a call to action', () => {
    renderRoute(<ServicesPage />, '/services');
    expect(
      screen.getByRole('heading', { name: /Ready to Start Your Learning Journey/i }),
    ).toBeInTheDocument();
  });
});
