import type { JSX } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';

const FAQS: { question: string; answer: JSX.Element }[] = [
  {
    question: 'What ages are your programmes for?',
    answer: (
      <p>
        We teach learners aged 6 to 30. Each programme lists its age range on its card above. The
        Educators Network is for teachers and trainers.
      </p>
    ),
  },
  {
    question: 'How much do programmes cost?',
    answer: (
      <p>
        Fees are being confirmed for the next intake and will be shown on each programme card. Until
        then, use &quot;Apply or enquire&quot; and we&apos;ll send you the current fee.
      </p>
    ),
  },
  {
    question: 'When do classes take place?',
    answer: (
      <p>
        The Innovators Program runs continuously on weekends (Saturday and Sunday). The Summer Code
        Camp runs for 3 weeks during the long vacation. Next intake dates are shown on each card
        once confirmed.
      </p>
    ),
  },
  {
    question: 'Are classes in person or online?',
    answer: (
      <p>
        Becc Academy is based in Accra, and some sessions, such as the Summer Code Camp, have run
        online. Ask us about the format of the programme you&apos;re interested in.
      </p>
    ),
  },
  {
    question: 'Do learners get a certificate?',
    answer: (
      <p>
        Details on certificates are being confirmed. Contact us and we&apos;ll tell you what applies
        to your programme.
      </p>
    ),
  },
  {
    question: 'What does my child need to bring?',
    answer: (
      <p>
        We&apos;ll send a short list of what to bring when you enrol. If you have questions before
        then,{' '}
        <Link to="/contact" className="text-becc-accent underline">
          get in touch
        </Link>
        .
      </p>
    ),
  },
];

/** Frequently asked questions on the Programs page. */
const ProgramsFaq = (): JSX.Element => (
  <section className="py-16 sm:py-20" style={{ backgroundColor: 'var(--surface-color)' }}>
    <div className="container mx-auto px-4">
      <div className="mx-auto max-w-3xl text-left">
        <p className="text-sm font-semibold uppercase tracking-wider text-becc-accent">FAQ</p>
        <h2
          className="mt-2 mb-8 text-3xl font-bold sm:text-4xl"
          style={{ color: 'var(--heading-color)' }}
        >
          Questions parents and learners ask
        </h2>
        <div className="divide-y divide-black/10 border-y border-black/10">
          {FAQS.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary
                className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden"
                style={{ color: 'var(--heading-color)' }}
              >
                {faq.question}
                <Plus className="h-5 w-5 shrink-0 text-becc-accent transition-transform group-open:rotate-45" />
              </summary>
              <div className="mt-3 leading-relaxed" style={{ color: 'var(--default-color)' }}>
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ProgramsFaq;
