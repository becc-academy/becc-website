import type { JSX } from 'react';
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';

import { BeccFooter, Header, ScrollToTop } from '@becc/ui';

import WhatsAppButton from '@/components/WhatsAppButton';

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Programs', href: '/programs' },
  { label: 'Events', href: '/events' },
  { label: 'Contact', href: '/contact' },
];

const WebsiteLayout = (): JSX.Element => {
  const { pathname, hash } = useLocation();

  // Scroll to the section named in the URL (e.g. /services#youth), otherwise to the top
  useEffect(() => {
    if (hash) {
      const frame = requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash]);

  const navLinks = navigation.map((link) => ({
    ...link,
    active: link.href === '/' ? pathname === '/' : pathname.startsWith(link.href),
  }));

  return (
    <>
      <Header
        logo={{ src: '/assets/img/logo.png', alt: 'Becc Academy' }}
        siteName="Becc Academy"
        navLinks={navLinks}
      />
      <Outlet />
      <BeccFooter />
      <ScrollToTop />
      <WhatsAppButton />
      <Toaster position="top-right" richColors closeButton />
    </>
  );
};

export default WebsiteLayout;
