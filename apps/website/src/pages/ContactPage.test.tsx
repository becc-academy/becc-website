import { fireEvent, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { renderRoute } from '@/test/renderRoute';

import ContactPage from './ContactPage';

const fill = (name: string, value: string): void => {
  fireEvent.change(document.querySelector(`[name="${name}"]`) as Element, { target: { value } });
};

const fillValidForm = (): void => {
  fireEvent.click(screen.getByRole('button', { name: /Partnership/ }));
  fill('name', 'Ama Mensah');
  fill('email', 'ama@example.com');
  fill('message', 'We would like to partner on a coding club.');
};

describe('ContactPage', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows the intro panel with real contact details', () => {
    renderRoute(<ContactPage />, '/contact');
    expect(
      screen.getByRole('heading', { level: 1, name: /Let's talk about your next step/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'info@beccacademy.com' })).toHaveAttribute(
      'href',
      'mailto:info@beccacademy.com',
    );
    expect(screen.getByRole('link', { name: /Chat on WhatsApp/i })).toHaveAttribute(
      'href',
      expect.stringContaining('wa.me'),
    );
    expect(screen.getByRole('link', { name: /Becc Academy on LinkedIn/i })).toBeInTheDocument();
  });

  it('shows the message form with a privacy link', () => {
    renderRoute(<ContactPage />, '/contact');
    expect(screen.getByRole('heading', { name: 'Send us a message' })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('e.g. Ama Mensah')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute(
      'href',
      '/privacy-policy',
    );
  });

  it('fills the subject when a topic is picked', () => {
    renderRoute(<ContactPage />, '/contact');
    const chip = screen.getByRole('button', { name: /Partnership/ });
    fireEvent.click(chip);
    expect(chip).toHaveAttribute('aria-pressed', 'true');
    expect(document.querySelector('[name="subject"]')).toHaveValue('Partnership');
  });

  it('shows plain-language errors and turns the labels red when fields are empty', async () => {
    renderRoute(<ContactPage />, '/contact');
    fireEvent.click(screen.getByRole('button', { name: /Send message/i }));
    expect(await screen.findByText('Please tell us your name')).toBeInTheDocument();
    expect(screen.getByText('Please tell us your email')).toBeInTheDocument();
    expect(screen.getByText('Full name')).toHaveClass('text-red-600');
  });

  it('sends the message to the PHP script and confirms it', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(JSON.stringify({ ok: true, message: 'Sent' })));
    renderRoute(<ContactPage />, '/contact');
    fillValidForm();
    fireEvent.click(screen.getByRole('button', { name: /Send message/i }));

    expect(await screen.findByText(/Message sent/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/contact.php',
      expect.objectContaining({ method: 'POST' }),
    );
    const body = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body)) as Record<string, string>;
    expect(body).toMatchObject({
      name: 'Ama Mensah',
      email: 'ama@example.com',
      subject: 'Partnership',
    });
  });

  it('tells the visitor when sending fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ ok: false, message: 'Please try again later.' }), {
        status: 500,
      }),
    );
    renderRoute(<ContactPage />, '/contact');
    fillValidForm();
    fireEvent.click(screen.getByRole('button', { name: /Send message/i }));

    await waitFor(() =>
      expect(screen.getByRole('alert')).toHaveTextContent('Please try again later.'),
    );
  });
});
