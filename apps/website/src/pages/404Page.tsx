import type { JSX } from 'react';
import { Link } from 'react-router-dom';

import { usePageMeta } from '@/hooks/usePageMeta';

const NotFoundPage = (): JSX.Element => {
  usePageMeta({
    title: 'Page Not Found',
    description: 'The page you are looking for could not be found on the Becc Academy website.',
    path: window.location.pathname,
    noIndex: true,
  });

  return (
    <main className="relative flex min-h-screen min-h-dvh items-center justify-center overflow-hidden bg-white px-5 py-10">
      {/* Large faint "404" in the background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-0.12em] flex select-none items-center justify-center text-[38vw] font-black leading-none tracking-[-0.06em] text-black/[0.04] sm:text-[30vw]"
      >
        <span>4</span>
        <span className="relative inline-flex items-center justify-center">
          0
          <span className="absolute h-[0.14em] w-[0.14em] rotate-45 bg-becc-accent/20" />
        </span>
        <span>4</span>
      </div>

      <div className="relative z-10 mx-auto flex max-w-md flex-col items-center text-center">
        <h1
          className="mb-4 text-3xl font-semibold sm:text-4xl"
          style={{ color: 'var(--heading-color)' }}
        >
          404 <span className="font-light text-black/30">|</span> Page Not Found
        </h1>
        <p className="text-sm leading-6 text-black/60 sm:text-base">
          This page isn&apos;t part of the lesson plan.
          <br />
          Let&apos;s get you back to learning with Becc Academy.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex h-11 items-center justify-center rounded-full bg-black px-7 text-sm font-semibold text-white transition-colors hover:bg-becc-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
};

export default NotFoundPage;
