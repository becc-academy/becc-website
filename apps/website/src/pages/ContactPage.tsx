import type { JSX } from 'react';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from 'lucide-react';
import { toast } from 'sonner';
import * as yup from 'yup';

import { SmartImage } from '@becc/ui';

import { whatsappLink } from '@/data/siteConfig';
import { usePageMeta } from '@/hooks/usePageMeta';

// Validation schema
const contactSchema = yup.object().shape({
  name: yup
    .string()
    .required('Please tell us your name')
    .min(2, 'Please write your full name')
    .max(100, 'That name is too long'),
  email: yup
    .string()
    .required('Please tell us your email')
    .email('That email does not look right. Please check it'),
  phone: yup
    .string()
    .default('')
    .matches(/^[0-9+\-\s()]{6,30}$/, {
      message: 'That phone number does not look right. Please check it',
      excludeEmptyString: true,
    }),
  subject: yup
    .string()
    .required('Please pick a topic or tell us what it is about')
    .min(5, 'Please tell us a little more about the topic')
    .max(200, 'Please keep the topic shorter'),
  message: yup
    .string()
    .required('Please write your message')
    .min(10, 'Please tell us a little more in your message')
    .max(1000, 'Please keep your message under 1000 characters'),
});

type ContactFormData = yup.InferType<typeof contactSchema>;

interface IContactResponse {
  ok: boolean;
  message: string;
}

const SOCIAL_LINKS = [
  { icon: Twitter, href: 'https://x.com/BECCAcademy', label: 'X' },
  { icon: Facebook, href: 'https://www.facebook.com/beccacademy', label: 'Facebook' },
  { icon: Instagram, href: 'https://www.instagram.com/beccacademy/', label: 'Instagram' },
  { icon: Linkedin, href: 'https://www.linkedin.com/company/beccacademy/', label: 'LinkedIn' },
];

const CONTACT_DETAILS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'info@beccacademy.com',
    href: 'mailto:info@beccacademy.com',
  },
  { icon: Phone, label: 'Call', value: '+233 (0)20 123 3215', href: 'tel:+233201233215' },
  { icon: MapPin, label: 'Visit', value: 'Accra, Ghana' },
  { icon: Clock, label: 'Open', value: 'Monday to Friday, 9am to 6pm' },
];

const TOPICS = ['Enrolling a learner', 'Corporate training', 'Partnership', 'Something else'];

const inputBase =
  'w-full rounded-xl border px-4 py-3 text-base text-black outline-none transition-colors placeholder:text-black/35 focus:bg-white focus:outline-none focus:ring-0';
const fieldClass = (hasError: boolean): string =>
  `${inputBase} ${
    hasError
      ? 'border-red-500 bg-red-50/40 focus:border-red-500'
      : 'border-transparent bg-[#f5f2f1] focus:border-becc-accent'
  }`;

const StepNumber = ({ n }: { n: number }): JSX.Element => (
  <span
    className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white"
    style={{ backgroundColor: 'var(--heading-color)' }}
  >
    {n}
  </span>
);

const Field = ({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: JSX.Element;
}): JSX.Element => (
  <label className="block">
    <span
      className={`mb-1.5 flex justify-between text-sm font-medium ${error ? 'text-red-600' : 'text-black/75'}`}
    >
      {label}
      {hint && <span className="font-normal text-black/40">{hint}</span>}
    </span>
    {children}
    {error && <span className="mt-1.5 block text-sm text-red-600">{error}</span>}
  </label>
);

const CONTACT_ENDPOINT = '/api/contact.php';
const FALLBACK_ERROR =
  'Sorry, your message could not be sent. Please try again or email us at info@beccacademy.com.';

const ContactPage = (): JSX.Element => {
  usePageMeta({
    title: 'Contact Us',
    description:
      'Get in touch with Becc Academy for enrolment, partnerships or general questions. Find our location, phone number and email.',
    path: '/contact',
  });

  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle',
  );
  const [errorMessage, setErrorMessage] = useState<string>('');

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: yupResolver(contactSchema),
    mode: 'onBlur',
  });

  const subjectValue = watch('subject');
  const messageValue = watch('message');

  // Spam protection: a hidden field bots tend to fill in, and the time the form was opened
  const honeypotRef = useRef<HTMLInputElement>(null);
  const startedAtRef = useRef<number>(Date.now());

  const onSubmit = async (data: ContactFormData): Promise<void> => {
    setSubmitStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          website: honeypotRef.current?.value ?? '',
          startedAt: startedAtRef.current,
        }),
      });

      const result = (await response.json().catch(() => null)) as IContactResponse | null;

      if (!response.ok || !result?.ok) {
        throw new Error(result?.message ?? FALLBACK_ERROR);
      }

      setSubmitStatus('success');
      toast.success('Message sent. We will get back to you soon.');
      reset();
      startedAtRef.current = Date.now();

      setTimeout(() => {
        setSubmitStatus('idle');
      }, 6000);
    } catch (error) {
      const msg = error instanceof Error && error.message ? error.message : FALLBACK_ERROR;
      setSubmitStatus('error');
      setErrorMessage(msg);
      toast.error(msg);
    }
  };

  return (
    <main style={{ backgroundColor: 'var(--background-color)' }}>
      {/* Intro panel */}
      {/* Header + this panel fill one screen on laptops and desktops */}
      <section className="px-4 pb-6 pt-6">
        <div className="container mx-auto flex">
          <div
            className="grid w-full overflow-hidden rounded-[2rem] lg:min-h-[calc(100svh-var(--header-height)-3rem)] lg:grid-cols-[1.2fr_1fr]"
            style={{ backgroundColor: 'var(--heading-color)' }}
          >
            <div className="flex flex-col justify-center px-7 py-10 text-left sm:px-12 sm:py-12">
              <h1 className="text-4xl font-bold leading-tight !text-white sm:text-5xl">
                Let&apos;s talk about your next step.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80">
                Enrolling a child, upskilling a team or planning a partnership? Send us a message
                and a real person from Becc Academy will get back to you.
              </p>

              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {CONTACT_DETAILS.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-wide text-white/55">
                        {label}
                      </span>
                      {href ? (
                        <a
                          href={href}
                          className="break-words font-medium text-white hover:underline"
                        >
                          {value}
                        </a>
                      ) : (
                        <span className="font-medium text-white">{value}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Chat on WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </a>
                {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Becc Academy on ${label}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-[color:var(--heading-color)]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="relative min-h-[260px] overflow-hidden lg:min-h-full">
              <SmartImage
                priority
                src="/assets/img/gallery/coding-caravan.webp"
                alt="Becc Academy facilitators helping learners at laptops during The Coding Caravan"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-24 lg:hidden"
                style={{
                  background: 'linear-gradient(to bottom, var(--heading-color), transparent)',
                }}
              />
              <div
                className="pointer-events-none absolute inset-y-0 left-0 hidden w-40 lg:block"
                style={{
                  background: 'linear-gradient(to right, var(--heading-color), transparent)',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Form and map */}
      <section className="px-4 py-12 sm:py-16">
        <div className="container mx-auto grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          {/* Form */}
          <div className="rounded-[2rem] border border-black/5 bg-white text-left">
            <div className="border-b border-black/5 px-6 pb-6 pt-8 sm:px-10 sm:pt-10">
              <h2 className="!mt-0 text-3xl font-bold" style={{ color: 'var(--heading-color)' }}>
                Send us a message
              </h2>
              <p className="mt-2 text-base" style={{ color: 'var(--default-color)' }}>
                We usually reply within one to two working days.
              </p>
            </div>

            {submitStatus === 'success' ? (
              <div className="px-6 py-14 text-center sm:px-10" role="status">
                <span
                  className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: 'var(--heading-color)' }}
                >
                  <CheckCircle className="h-8 w-8" />
                </span>
                <p className="text-2xl font-bold" style={{ color: 'var(--heading-color)' }}>
                  Message sent. Thank you!
                </p>
                <p className="mx-auto mt-2 max-w-sm" style={{ color: 'var(--default-color)' }}>
                  A member of the Becc Academy team will reply to your email soon.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitStatus('idle')}
                  className="mt-8 rounded-full border border-black/15 px-6 py-3 text-sm font-semibold transition-colors hover:border-becc-accent hover:text-becc-accent"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) =>
                  void handleSubmit(onSubmit, () =>
                    toast.error('Please fill in the fields marked in red.', {
                      id: 'contact-invalid',
                    }),
                  )(e)
                }
                className="space-y-8 px-6 py-8 sm:px-10"
                noValidate
              >
                {/* Step 1 */}
                <fieldset className="space-y-4">
                  <legend className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-black/60">
                    <StepNumber n={1} />
                    What&apos;s it about?
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((topic) => {
                      const active = subjectValue === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setValue('subject', topic, { shouldValidate: true })}
                          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                            active
                              ? 'border-transparent text-white'
                              : 'border-black/10 bg-white text-black/70 hover:border-black/25'
                          }`}
                          style={active ? { backgroundColor: 'var(--heading-color)' } : undefined}
                        >
                          {active && <Check className="h-4 w-4" />}
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                  <Field label="Subject" error={errors.subject?.message}>
                    <input
                      {...register('subject')}
                      placeholder="Pick a topic above or type your own"
                      className={fieldClass(!!errors.subject)}
                    />
                  </Field>
                </fieldset>

                {/* Step 2 */}
                <fieldset className="space-y-4">
                  <legend className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-black/60">
                    <StepNumber n={2} />
                    Your details
                  </legend>
                  <Field label="Full name" error={errors.name?.message}>
                    <input
                      {...register('name')}
                      autoComplete="name"
                      placeholder="e.g. Ama Mensah"
                      className={fieldClass(!!errors.name)}
                    />
                  </Field>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Email" error={errors.email?.message}>
                      <input
                        {...register('email')}
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        className={fieldClass(!!errors.email)}
                      />
                    </Field>
                    <Field label="Phone (optional)" error={errors.phone?.message}>
                      <input
                        {...register('phone')}
                        type="tel"
                        autoComplete="tel"
                        placeholder="+233 ..."
                        className={fieldClass(!!errors.phone)}
                      />
                    </Field>
                  </div>
                </fieldset>

                {/* Step 3 */}
                <fieldset>
                  <legend className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-black/60">
                    <StepNumber n={3} />
                    Your message
                  </legend>
                  <Field
                    label="Message"
                    error={errors.message?.message}
                    hint={`${(messageValue ?? '').length}/1000`}
                  >
                    <textarea
                      {...register('message')}
                      rows={5}
                      maxLength={1000}
                      placeholder="Tell us a little about what you need"
                      className={`${fieldClass(!!errors.message)} resize-none`}
                    />
                  </Field>
                </fieldset>

                {/* Hidden from people; bots that fill it in are ignored */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Leave this field empty</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    ref={honeypotRef}
                  />
                </div>

                {submitStatus === 'error' && (
                  <p
                    className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    role="alert"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    {errorMessage}
                  </p>
                )}

                <div className="flex flex-col-reverse gap-4 border-t border-black/5 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm" style={{ color: 'var(--default-color)' }}>
                    We only use your details to reply to you.{' '}
                    <Link to="/privacy-policy" className="text-becc-accent underline">
                      Privacy Policy
                    </Link>
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting || submitStatus === 'submitting'}
                    className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-becc-accent px-8 text-base font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitStatus === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send message
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Map */}
          <div className="flex flex-col gap-4 text-left">
            <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-[2rem] border border-black/5">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127066.72272930245!2d-0.26213332336422485!3d5.591373811872939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9084b2b7a773%3A0xbed14ed8650e2dd3!2sAccra!5e0!3m2!1sen!2sgh!4v1761308009901!5m2!1sen!2sgh"
                title="Becc Academy location in Accra, Ghana"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="rounded-[2rem] border border-black/5 bg-white p-6">
              <p className="font-semibold" style={{ color: 'var(--heading-color)' }}>
                Visiting us?
              </p>
              <p className="mt-1 text-sm" style={{ color: 'var(--default-color)' }}>
                We&apos;re in Accra. Message us before you come so someone is there to welcome you.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
