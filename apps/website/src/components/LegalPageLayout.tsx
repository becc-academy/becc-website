import type { JSX, ReactNode } from 'react';

import { PageTitle } from '@becc/ui';

interface ILegalPageLayoutProps {
  title: string;
  path: string;
  updated: string;
  children: ReactNode;
}

/** Shared layout for the Privacy Policy and Child Safeguarding pages. */
const LegalPageLayout = ({
  title,
  path,
  updated,
  children,
}: ILegalPageLayoutProps): JSX.Element => (
  <main>
    <PageTitle
      title={title}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: title, href: path },
      ]}
    />
    <section className="py-16" style={{ backgroundColor: 'var(--background-color)' }}>
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-left">
          <div className="mb-10 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm text-amber-900">
            <strong>Draft for review.</strong> This page is a draft and is awaiting review by Becc
            Academy management and a legal adviser before it is final.
          </div>
          <p className="mb-8 text-sm" style={{ color: 'var(--default-color)' }}>
            Last updated: {updated}
          </p>
          <div className="legal-content space-y-8" style={{ color: 'var(--default-color)' }}>
            {children}
          </div>
        </div>
      </div>
    </section>
  </main>
);

export default LegalPageLayout;

export const LegalSection = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}): JSX.Element => (
  <section className="space-y-3 leading-relaxed">
    <h2 className="text-2xl font-bold" style={{ color: 'var(--heading-color)' }}>
      {title}
    </h2>
    {children}
  </section>
);
