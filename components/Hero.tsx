// Content only. Wrap it in <Section> inside app/page.tsx.
import Image from 'next/image';

const PHONE_DISPLAY = '(555) 010-0123';
const PHONE_HREF = 'tel:+15550100123';

export default function Hero() {
  // 2 columns on desktop (copy | photo), stacked on tablet and mobile
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
      {/* ---------- LEFT: copy ---------- */}
      <div className="flex flex-col gap-6">
        <p className="type-eyebrow text-brand">Upstate South Carolina</p>

        <h1 className="type-hero text-balance">
          Septic repair and installs done right the first time
        </h1>

        <p className="type-hero-sub max-w-[54ch] text-pretty">
          From a backed-up drain field to a brand-new system, our licensed crew
          finds the problem, explains the fix in plain words, and gets your
          property running again.
        </p>

        {/* Buttons: Call (primary) + Estimate (outline) */}
        <div className="flex flex-wrap gap-3">
          <a
            href={PHONE_HREF}
            className="type-btn-cta inline-flex w-full min-h-13 sm:w-auto items-center justify-center rounded-lg bg-brand px-7 text-white shadow-[0_1px_2px_rgb(0_0_0/0.12)] transition-[background-color,transform,box-shadow] duration-150 ease-out hover:-translate-y-px active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none motion-reduce:hover:translate-y-0 hover:bg-brand-hover hover:shadow-[0_2px_4px_rgb(0_0_0/0.12),0_6px_14px_-4px_rgb(0_0_0/0.25)] active:shadow-[0_1px_2px_rgb(0_0_0/0.12)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand"
          >
            Call {PHONE_DISPLAY}
          </a>
          <a
            href="#estimate"
            className="type-btn-cta inline-flex w-full min-h-13 sm:w-auto items-center justify-center rounded-lg border border-stroke-strong bg-background px-7 text-strong shadow-[0_1px_2px_rgb(0_0_0/0.06)] transition-[background-color,transform,box-shadow] duration-150 ease-out hover:-translate-y-px active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none motion-reduce:hover:translate-y-0 hover:bg-fill hover:shadow-[0_2px_4px_rgb(0_0_0/0.06),0_6px_14px_-4px_rgb(0_0_0/0.14)] active:shadow-[0_1px_2px_rgb(0_0_0/0.06)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand"
          >
            Get a Free Estimate
          </a>
        </div>

        {/* Google reviews badge */}
        <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-stroke-weak bg-background py-2 pr-4 pl-2.5 shadow-sm">
          <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
            <path
              fill="#EA4335"
              d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z"
            />
            <path
              fill="#4285F4"
              d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z"
            />
            <path
              fill="#FBBC05"
              d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.2C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.9l7.9-6.2z"
            />
            <path
              fill="#34A853"
              d="M24 48c6.5 0 11.9-2.1 15.8-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.2C6.6 42.6 14.6 48 24 48z"
            />
          </svg>
          <span className="tracking-[1px] text-amber-500" aria-hidden="true">
            ★★★★★
          </span>
          <span className="type-small">
            <span className="sr-only">Rated 5 out of 5. </span>
            <b className="font-semibold text-strong">5.0</b> · 120+ Google
            reviews
          </span>
        </div>
      </div>

      {/* ---------- RIGHT: photo ---------- */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-fill">
        <Image
          src="/hero.jpg"
          alt="CS Septic crew working beside a vacuum truck on a job site"
          fill
          preload
          sizes="(min-width: 1280px) 612px, (min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
