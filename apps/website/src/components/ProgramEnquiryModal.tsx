import { type FormEvent, type JSX, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, X } from 'lucide-react';
import { toast } from 'sonner';

const CONTACT_ENDPOINT = '/api/contact.php';
const FALLBACK_ERROR =
  'Sorry, your enquiry could not be sent. Please try again, or email info@beccacademy.com.';

interface IProgramEnquiryModalProps {
  /** Programme to pre-select. The modal is closed when this is null. */
  program: string | null;
  programs: string[];
  onClose: () => void;
  /** Called when the person picks another programme in the form */
  onProgramChange?: (program: string) => void;
}

type Status = 'idle' | 'submitting' | 'success' | 'error';

const DRAFT_KEY = 'becc-enquiry-draft';
type Draft = Partial<Record<'name' | 'email' | 'phone' | 'age' | 'message', string>>;

const readDraft = (): Draft => {
  try {
    return JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? '{}') as Draft;
  } catch {
    return {};
  }
};

// After the user edits a field or tries to send, invalid fields turn red (border and label).
const inputClass =
  'w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-base text-black outline-none transition-colors focus:border-becc-accent focus:outline-none focus:ring-0 [&:user-invalid]:border-red-500 [&:user-invalid]:bg-red-50/40';
const labelClass = 'block text-sm font-medium has-[:user-invalid]:text-red-600';

/** Enquiry / application form for one programme. Sends through the site's contact script. */
const ProgramEnquiryModal = ({
  program,
  programs,
  onClose,
  onProgramChange,
}: IProgramEnquiryModalProps): JSX.Element | null => {
  const [selected, setSelected] = useState(program ?? '');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [draft] = useState<Draft>(readDraft);
  const startedAt = useRef(Date.now());
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!program) return;
    setSelected(program);
    setStatus('idle');
    setError('');
    startedAt.current = Date.now();
    firstField.current?.focus();
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [program, onClose]);

  if (!program) return null;

  const onSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const get = (key: string): string => {
      const value = form.get(key);
      return typeof value === 'string' ? value.trim() : '';
    };
    const age = get('age');
    const details = get('message');

    setStatus('submitting');
    setError('');
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: get('name'),
          email: get('email'),
          phone: get('phone'),
          subject: `Programme enquiry: ${selected}`,
          message: [
            `Programme: ${selected}`,
            `Learner age: ${age || 'Not given'}`,
            '',
            details || 'I would like to apply or find out more about this programme.',
          ].join('\n'),
          website: get('website'),
          startedAt: startedAt.current,
        }),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
      } | null;
      if (!response.ok || !result?.ok) throw new Error(result?.message ?? FALLBACK_ERROR);
      sessionStorage.removeItem(DRAFT_KEY);
      setStatus('success');
      toast.success('Enquiry sent. We will get back to you soon.');
    } catch (err) {
      const msg = err instanceof Error && err.message ? err.message : FALLBACK_ERROR;
      setStatus('error');
      setError(msg);
      toast.error(msg);
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-end justify-center p-0 sm:items-center sm:p-4">
      {/* Backdrop: click to close (Escape also closes) */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-title"
        className="relative flex max-h-[92svh] w-full max-w-lg flex-col overflow-hidden rounded-t-[1.75rem] bg-white sm:rounded-[1.75rem]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full text-black/60 transition-colors hover:bg-black/5 hover:text-black focus:outline-none focus-visible:bg-black/5 focus-visible:text-becc-accent"
        >
          <X className="h-5 w-5" />
        </button>
        {/* Scrolls inside the rounded box; scrollbar hidden so it can't spill past the corners */}
        <div className="overflow-y-auto p-6 text-left [scrollbar-width:none] sm:p-8 [&::-webkit-scrollbar]:hidden">
          <div className="mb-5 pr-10">
            <div>
              <h2
                id="enquiry-title"
                className="text-2xl font-bold"
                style={{ color: 'var(--heading-color)' }}
              >
                Apply or enquire
              </h2>
              <p className="mt-1 text-sm" style={{ color: 'var(--default-color)' }}>
                We&apos;ll reply by email within a few working days.
              </p>
            </div>
          </div>

          {status === 'success' ? (
            <div className="py-8 text-center">
              <CheckCircle className="mx-auto mb-4 h-12 w-12 text-green-600" />
              <p className="text-lg font-semibold" style={{ color: 'var(--heading-color)' }}>
                Thank you, your enquiry has been sent.
              </p>
              <p className="mt-2 text-sm" style={{ color: 'var(--default-color)' }}>
                We&apos;ll be in touch about {selected}.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full bg-becc-accent px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
              >
                Close
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => void onSubmit(e)}
              onInvalidCapture={() =>
                toast.error('Please fill in the fields marked in red.', { id: 'enquiry-invalid' })
              }
              onChange={(e) => {
                // Keep what's typed so a page refresh doesn't lose it
                const data = new FormData(e.currentTarget);
                const save: Draft = {};
                for (const key of ['name', 'email', 'phone', 'age', 'message'] as const) {
                  const value = data.get(key);
                  if (typeof value === 'string' && value) save[key] = value;
                }
                sessionStorage.setItem(DRAFT_KEY, JSON.stringify(save));
              }}
              className="space-y-4"
            >
              <label className={labelClass}>
                Programme
                <select
                  name="program"
                  value={selected}
                  onChange={(e) => {
                    setSelected(e.target.value);
                    onProgramChange?.(e.target.value);
                  }}
                  className={`${inputClass} mt-1`}
                >
                  {programs.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </label>
              <label className={labelClass}>
                Your name
                <input
                  ref={firstField}
                  name="name"
                  defaultValue={draft.name}
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  className={`${inputClass} mt-1`}
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className={labelClass}>
                  Email
                  <input
                    name="email"
                    defaultValue={draft.email}
                    type="email"
                    required
                    autoComplete="email"
                    className={`${inputClass} mt-1`}
                  />
                </label>
                <label className={labelClass}>
                  Phone (optional)
                  <input
                    name="phone"
                    defaultValue={draft.phone}
                    type="tel"
                    pattern="[0-9+\-\s()]{6,30}"
                    autoComplete="tel"
                    className={`${inputClass} mt-1`}
                  />
                </label>
              </div>
              <label className={labelClass}>
                Learner&apos;s age (optional)
                <input
                  name="age"
                  defaultValue={draft.age}
                  type="number"
                  min={5}
                  max={99}
                  className={`${inputClass} mt-1`}
                />
              </label>
              <label className={labelClass}>
                Questions or details (optional)
                <textarea
                  name="message"
                  defaultValue={draft.message}
                  rows={3}
                  maxLength={800}
                  className={`${inputClass} mt-1`}
                />
              </label>

              {/* Spam trap: hidden from people, bots fill it in */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="enquiry-website">Leave this field empty</label>
                <input id="enquiry-website" name="website" tabIndex={-1} autoComplete="off" />
              </div>

              <label
                className="flex items-start gap-3 text-sm"
                style={{ color: 'var(--default-color)' }}
              >
                <input
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4 rounded border-black/30 text-becc-accent focus:ring-0 focus:ring-offset-0"
                />
                <span>
                  I agree to the{' '}
                  <Link
                    to="/privacy-policy"
                    className="text-becc-accent underline"
                    onClick={onClose}
                  >
                    Privacy Policy
                  </Link>
                  . If the learner is under 18, I am their parent or guardian.
                </span>
              </label>

              {status === 'error' && (
                <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full rounded-full bg-becc-accent px-6 py-3.5 text-base font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {status === 'submitting' ? 'Sending…' : 'Send enquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgramEnquiryModal;
