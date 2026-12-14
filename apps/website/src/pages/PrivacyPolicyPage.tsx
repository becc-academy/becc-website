import type { JSX } from 'react';
import { Link } from 'react-router-dom';

import LegalPageLayout, { LegalSection } from '@/components/LegalPageLayout';
import { usePageMeta } from '@/hooks/usePageMeta';

const PrivacyPolicyPage = (): JSX.Element => {
  usePageMeta({
    title: 'Privacy Policy',
    description:
      'How Becc Academy collects, uses and protects personal data, in line with Ghana’s Data Protection Act, 2012 (Act 843).',
    path: '/privacy-policy',
  });

  return (
    <LegalPageLayout title="Privacy Policy" path="/privacy-policy" updated="December 2026">
      <LegalSection title="Who we are">
        <p>
          Becc Academy (&quot;we&quot;, &quot;us&quot;) is a digital skills and creative learning
          academy based in Accra, Ghana. We are responsible for the personal data described in this
          policy. We handle personal data in line with Ghana&apos;s Data Protection Act, 2012 (Act
          843).
        </p>
        <p>
          Questions about this policy can be sent to{' '}
          <a href="mailto:info@beccacademy.com" className="text-becc-accent underline">
            info@beccacademy.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="What we collect">
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Contact and enquiry forms:</strong> your name, email address, phone number (if
            you give it), the subject and your message, and the programme you are asking about.
          </li>
          <li>
            <strong>Programme enrolment:</strong> learner details needed to run a programme, such as
            name, age and contact details of a parent or guardian.
          </li>
          <li>
            <strong>Technical data:</strong> your IP address is used briefly to block spam and
            repeated form submissions. Our web host may keep standard server logs.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="How we use it">
        <ul className="list-disc space-y-2 pl-6">
          <li>To reply to your message or enquiry.</li>
          <li>To enrol learners and run our programmes and events.</li>
          <li>To keep learners safe and meet our legal duties.</li>
          <li>
            To send programme updates, only if you have asked for them. You can stop these at any
            time.
          </li>
        </ul>
        <p>We do not sell personal data, and we do not use it for advertising.</p>
      </LegalSection>

      <LegalSection title="Children and parental consent">
        <p>
          Our programmes welcome learners from age 6. For any learner under 18, we collect personal
          data only with the consent of a parent or guardian, and we ask a parent or guardian to
          fill in enquiry and enrolment forms. If we learn that we hold data about a child without
          that consent, we will delete it.
        </p>
        <p>
          We only take or share photos and videos of learners with a parent or guardian&apos;s
          consent. See our{' '}
          <Link to="/safeguarding" className="text-becc-accent underline">
            Child Safeguarding Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="Sharing your data">
        <p>
          We share personal data only with service providers that help us run the academy, such as
          our web and email host, and only as far as they need it. We may also share data when the
          law requires it, or to protect a child from harm.
        </p>
      </LegalSection>

      <LegalSection title="How long we keep it">
        <p>
          We keep enquiry messages for up to 2 years, and learner records for as long as needed to
          run programmes and meet legal duties. After that we delete them securely.
        </p>
      </LegalSection>

      <LegalSection title="Your rights">
        <p>Under the Data Protection Act, 2012, you can:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>ask for a copy of the personal data we hold about you or your child;</li>
          <li>ask us to correct or delete it;</li>
          <li>object to how we use it, or withdraw your consent;</li>
          <li>complain to the Data Protection Commission of Ghana.</li>
        </ul>
        <p>
          To make a request, email{' '}
          <a href="mailto:info@beccacademy.com" className="text-becc-accent underline">
            info@beccacademy.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Keeping data secure">
        <p>
          Our website uses HTTPS, and access to personal data is limited to staff who need it. No
          system is perfectly secure, but we take reasonable steps to protect your data.
        </p>
      </LegalSection>

      <LegalSection title="Changes to this policy">
        <p>We may update this policy. The date at the top shows when it last changed.</p>
      </LegalSection>
    </LegalPageLayout>
  );
};

export default PrivacyPolicyPage;
