'use client';
// Content only. Wrap it in <Section id="estimate"> inside app/page.tsx.
import { useRef, useState } from 'react';

const PHONE_DISPLAY = '(555) 010-0123';
const PHONE_HREF = 'tel:+15550100123';
const MESSAGE_MAX = 500;

const SERVICE_OPTIONS = [
  'Septic repair',
  'New septic system',
  'Drain field',
  'Aerobic system',
  'Pumps & lift stations',
  'Risers & lids',
  'Not sure yet',
];

type Field = 'name' | 'phone' | 'service';
type Values = Record<Field | 'message', string>;

// Constraints: the rules each field must pass, with a message that says how to fix it
function validate(field: Field, v: Values): string {
  if (field === 'name' && v.name.trim().length < 2)
    return 'Enter your name so we know who to ask for.';
  if (field === 'phone' && v.phone.replace(/\D/g, '').length !== 10)
    return 'Enter a 10-digit phone number, like (555) 010-0123.';
  if (field === 'service' && !v.service)
    return 'Pick a service, or choose "Not sure yet".';
  return '';
}

// Types "5550100123" as "(555) 010-0123" while you type
function formatPhone(raw: string) {
  let d = raw.replace(/\D/g, '');
  if (d.length > 10 && d.startsWith('1')) d = d.slice(1);
  d = d.slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

// Calm field: light border, darker on hover, dark border + soft ring on focus, red when invalid
const fieldClass =
  'w-full min-h-12 rounded-lg border border-zinc-300 bg-background px-3 py-2.5 text-base font-normal text-strong placeholder:text-zinc-400 transition-[border-color,box-shadow] duration-150 ease-out outline-none hover:border-zinc-400 focus:border-zinc-900 focus:ring-3 focus:ring-zinc-900/12 aria-invalid:border-red-600 aria-invalid:focus:ring-red-600/15';

const labelClass = 'type-small font-semibold text-strong';

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function ErrorText({ id, text }: { id: string; text: string }) {
  if (!text) return null;
  return (
    <p id={id} className="type-small flex items-start gap-1.5 text-red-600">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
        className="mt-0.5 size-4 shrink-0"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7.5v5.5M12 16.5v.01" />
      </svg>
      {text}
    </p>
  );
}

export default function EstimateForm() {
  const [values, setValues] = useState<Values>({
    name: '',
    phone: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<Field, string>>({
    name: '',
    phone: '',
    service: '',
  });
  const [touched, setTouched] = useState<Record<Field, boolean>>({
    name: false,
    phone: false,
    service: false,
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [lockedHeight, setLockedHeight] = useState<number>();

  const cardRef = useRef<HTMLDivElement>(null);
  const thanksRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);

  function check(field: Field, next: Values) {
    const msg = validate(field, next);
    setErrors(e => ({ ...e, [field]: msg }));
    setTouched(t => ({ ...t, [field]: true }));
  }

  function change(field: keyof Values, raw: string) {
    const value = field === 'phone' ? formatPhone(raw) : raw;
    const next = { ...values, [field]: value };
    setValues(next);
    // Select checks right away; text fields re-check live only once they showed an error
    if (field === 'service' || (field !== 'message' && errors[field as Field]))
      check(field as Field, next);
  }

  // Check a text field when you leave it, but not if you only tabbed through
  function blur(field: Field) {
    if (values[field]) check(field, values);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status !== 'idle') return; // no double sends

    const fields: Field[] = ['name', 'phone', 'service'];
    const found = Object.fromEntries(
      fields.map(f => [f, validate(f, values)]),
    ) as Record<Field, string>;
    setErrors(found);
    setTouched({ name: true, phone: true, service: true });

    const firstBad = fields.find(f => found[f]);
    if (firstBad) {
      const refs = { name: nameRef, phone: phoneRef, service: serviceRef };
      refs[firstBad].current?.focus();
      return;
    }

    // Demo site: no backend yet, so fake a short send
    setStatus('sending');
    setTimeout(() => {
      // Lock the card at its current height so the page doesn't jump
      setLockedHeight(cardRef.current?.offsetHeight);
      setStatus('sent');
      requestAnimationFrame(() => thanksRef.current?.focus());
    }, 1200);
  }

  const isValid = (f: Field) => touched[f] && !errors[f] && !!values[f];
  const sending = status === 'sending';

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      {/* ---------- LEFT: promise + phone ---------- */}
      <div className="flex flex-col gap-4">
        <p className="type-eyebrow text-brand">Free estimate</p>
        <h2 className="type-h2c">Tell us what&apos;s going on</h2>
        <p className="type-h2c-sub max-w-[48ch]">
          Send a few details and we&apos;ll call you back within 2 business
          hours with a straight answer and a price range. No obligation.
        </p>

        <div className="mt-2 rounded-2xl bg-background p-5 shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_1px_3px_rgb(0_0_0/0.06)]">
          <p className="type-small">
            Sewage backing up? Don&apos;t wait, call now:
          </p>
          <a
            href={PHONE_HREF}
            className="type-h2c mt-1 inline-block whitespace-nowrap text-strong tabular-nums"
          >
            {PHONE_DISPLAY}
          </a>
          <p className="type-small mt-1">Mon–Fri 7am–6pm · 24/7 emergencies</p>
        </div>
      </div>

      {/* ---------- RIGHT: form card ---------- */}
      <div
        ref={cardRef}
        style={lockedHeight ? { minHeight: lockedHeight } : undefined}
        className="flex flex-col rounded-3xl bg-background p-5 shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_1px_3px_rgb(0_0_0/0.06),0_12px_24px_-8px_rgb(0_0_0/0.10)] md:p-7"
      >
        {status === 'sent' ? (
          <div
            ref={thanksRef}
            role="status"
            tabIndex={-1}
            className="flex flex-1 flex-col items-center justify-center gap-2 text-center outline-none"
          >
            <span className="mb-2 flex size-12 items-center justify-center rounded-full bg-green-100 text-green-600">
              <CheckIcon className="size-[22px]" />
            </span>
            <h3 className="type-h3">Thanks, we got it!</h3>
            <p className="type-body-sm max-w-[36ch] text-balance">
              We&apos;ll call you within 2 business hours. Need us sooner? Call{' '}
              <a
                href={PHONE_HREF}
                className="font-semibold whitespace-nowrap text-strong underline underline-offset-4"
              >
                {PHONE_DISPLAY}
              </a>
              .
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="grid gap-4">
            <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <label htmlFor="name" className={labelClass}>
                  Full name
                </label>
                <div className="relative">
                  <input
                    ref={nameRef}
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder="Jane Smith"
                    value={values.name}
                    onChange={e => change('name', e.target.value)}
                    onBlur={() => blur('name')}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={`${fieldClass} pr-10`}
                  />
                  {isValid('name') && (
                    <CheckIcon className="pointer-events-none absolute top-1/2 right-3.5 size-[18px] -translate-y-1/2 text-green-600" />
                  )}
                </div>
                <ErrorText id="name-error" text={errors.name} />
              </div>

              <div className="grid gap-1.5">
                <label htmlFor="phone" className={labelClass}>
                  Phone
                </label>
                <div className="relative">
                  <input
                    ref={phoneRef}
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="(555) 000-0000"
                    value={values.phone}
                    onChange={e => change('phone', e.target.value)}
                    onBlur={() => blur('phone')}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    className={`${fieldClass} pr-10 tabular-nums`}
                  />
                  {isValid('phone') && (
                    <CheckIcon className="pointer-events-none absolute top-1/2 right-3.5 size-[18px] -translate-y-1/2 text-green-600" />
                  )}
                </div>
                <ErrorText id="phone-error" text={errors.phone} />
              </div>
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="service" className={labelClass}>
                Service needed
              </label>
              <div className="relative">
                <select
                  ref={serviceRef}
                  id="service"
                  name="service"
                  value={values.service}
                  onChange={e => change('service', e.target.value)}
                  aria-invalid={!!errors.service}
                  aria-describedby={
                    errors.service ? 'service-error' : undefined
                  }
                  className={`${fieldClass} appearance-none pr-11 ${values.service ? '' : 'text-zinc-400'}`}
                >
                  <option value="" disabled hidden>
                    Select a service
                  </option>
                  {SERVICE_OPTIONS.map(o => (
                    <option key={o} value={o} className="text-strong">
                      {o}
                    </option>
                  ))}
                </select>
                {/* Custom chevron (the browser's default arrow is hidden by appearance-none) */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-3.5 size-[18px] -translate-y-1/2 text-zinc-500"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
              <ErrorText id="service-error" text={errors.service} />
            </div>

            <div className="grid gap-1.5">
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor="message" className={labelClass}>
                  What&apos;s happening?{' '}
                  <span className="font-normal text-weak">(optional)</span>
                </label>
                <span
                  aria-live="polite"
                  className="type-small shrink-0 text-zinc-500 tabular-nums"
                >
                  {values.message.length} / {MESSAGE_MAX}
                </span>
              </div>
              <textarea
                id="message"
                name="message"
                rows={3}
                maxLength={MESSAGE_MAX}
                placeholder="e.g. slow drains, smell near the tank, alarm going off"
                value={values.message}
                onChange={e => change('message', e.target.value)}
                className={`${fieldClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              aria-busy={sending}
              className="type-btn-cta mt-1 inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-lg bg-brand px-7 text-white transition-[background-color,transform] duration-150 ease-out hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand active:scale-[0.97] disabled:cursor-wait disabled:bg-zinc-700 disabled:active:scale-100 motion-reduce:transition-none motion-reduce:active:scale-100"
            >
              {sending && (
                <span
                  aria-hidden="true"
                  className="size-[18px] animate-spin rounded-full border-2 border-white/30 border-t-white [animation-duration:700ms]"
                />
              )}
              {sending ? 'Sending…' : 'Get My Free Estimate'}
            </button>
            <p className="type-small text-center">
              We reply within 2 business hours. Your info stays with us.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
