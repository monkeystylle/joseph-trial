'use client';
// Content only. Wrap it in <Section id="estimate"> inside app/page.tsx.
import { useState } from 'react';

const PHONE_DISPLAY = '(555) 010-0123';
const PHONE_HREF = 'tel:+15550100123';

const SERVICE_OPTIONS = [
  'Septic repair',
  'New septic system',
  'Drain field',
  'Aerobic system',
  'Pumps & lift stations',
  'Risers & lids',
  'Not sure yet',
];

// Shared input look: 16px text (stops iOS zoom), 48px tall, zinc-400 border
const fieldClass =
  'w-full min-h-12 rounded-lg border border-stroke-strong bg-background px-3 py-2.5 text-base text-strong placeholder:text-weak/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

export default function EstimateForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); // demo site: no backend, just show the thank-you state
    setSent(true);
  }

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

        <div className="mt-2 rounded-xl border border-stroke-weak bg-background p-5">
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
      <div className="rounded-2xl border border-stroke-weak bg-background p-5 shadow-lg shadow-zinc-900/5 md:p-7">
        {sent ? (
          <div role="status" className="flex flex-col gap-2 py-6 text-center">
            <h3 className="type-h3">Thanks, we got it!</h3>
            <p className="type-body-sm">
              We&apos;ll call you within 2 business hours. Need us sooner? Call{' '}
              <a
                href={PHONE_HREF}
                className="font-semibold text-strong underline underline-offset-4"
              >
                {PHONE_DISPLAY}
              </a>
              .
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <label
                  htmlFor="name"
                  className="type-small font-semibold text-strong"
                >
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  className={fieldClass}
                />
              </div>
              <div className="grid gap-1.5">
                <label
                  htmlFor="phone"
                  className="type-small font-semibold text-strong"
                >
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="grid gap-1.5">
              <label
                htmlFor="service"
                className="type-small font-semibold text-strong"
              >
                Service needed
              </label>
              <select id="service" name="service" className={fieldClass}>
                {SERVICE_OPTIONS.map(o => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>

            <div className="grid gap-1.5">
              <label
                htmlFor="message"
                className="type-small font-semibold text-strong"
              >
                What&apos;s happening?{' '}
                <span className="font-normal text-weak">(optional)</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                className={`${fieldClass} resize-y`}
              />
            </div>

            <button
              type="submit"
              className="type-btn-cta mt-1 inline-flex min-h-13 w-full items-center justify-center rounded-lg bg-brand px-7 text-white transition-colors duration-150 hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand"
            >
              Get My Free Estimate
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
