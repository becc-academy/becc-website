import type { JSX } from 'react';
import { Link } from 'react-router-dom';

import LegalPageLayout, { LegalSection } from '@/components/LegalPageLayout';
import { usePageMeta } from '@/hooks/usePageMeta';

const SafeguardingPage = (): JSX.Element => {
  usePageMeta({
    title: 'Child Safeguarding Policy',
    description:
      'How Becc Academy keeps children and young people safe in its programmes, events and online sessions.',
    path: '/safeguarding',
  });

  return (
    <LegalPageLayout title="Child Safeguarding Policy" path="/safeguarding" updated="December 2026">
      <LegalSection title="Our commitment">
        <p>
          Becc Academy works with learners from age 6. Every child and young person has the right to
          learn in a safe, respectful and inclusive environment. Keeping them safe is
          everyone&apos;s responsibility: staff, mentors, volunteers and partners.
        </p>
      </LegalSection>

      <LegalSection title="Who this policy covers">
        <p>
          All staff, facilitators, mentors, volunteers and partners who take part in Becc Academy
          programmes, events and online sessions.
        </p>
      </LegalSection>

      <LegalSection title="How we keep learners safe">
        <ul className="list-disc space-y-2 pl-6">
          <li>Staff and mentors who work with children are checked before they start.</li>
          <li>Everyone working with learners agrees to our code of conduct.</li>
          <li>Two adults are present for sessions with children wherever possible.</li>
          <li>
            Online sessions are run on approved platforms and are never one-to-one in private with a
            child.
          </li>
          <li>
            Photos and videos of learners are taken and shared only with a parent or guardian&apos;s
            consent.
          </li>
          <li>Personal contact between adults and learners outside sessions is not allowed.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Raising a concern">
        <p>
          If you are worried about the safety or wellbeing of a child in any of our programmes,
          please tell us straight away. Email{' '}
          <a href="mailto:info@beccacademy.com" className="text-becc-accent underline">
            info@beccacademy.com
          </a>{' '}
          with &quot;Safeguarding&quot; in the subject, or speak to any member of staff. Every
          concern is taken seriously and handled in confidence.
        </p>
        <p>If a child is in immediate danger, contact the Ghana Police Service on 191 or 18555.</p>
      </LegalSection>

      <LegalSection title="How we respond">
        <p>
          Our designated safeguarding lead reviews every concern, takes action to protect the child,
          and refers cases to the Department of Social Welfare or the police when needed.
        </p>
      </LegalSection>

      <LegalSection title="Review">
        <p>
          We review this policy every year. See also our{' '}
          <Link to="/privacy-policy" className="text-becc-accent underline">
            Privacy Policy
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
};

export default SafeguardingPage;
