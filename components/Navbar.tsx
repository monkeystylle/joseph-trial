import Image from 'next/image';
import Link from 'next/link';

const PHONE_DISPLAY = '(555) 010-0123';
const PHONE_HREF = 'tel:+15550100123';

export default function Navbar() {
  return (
    // OUTER: full width, sticky, white, hairline bottom border
    <header className="sticky top-0 z-50 flex w-full flex-col items-center border-b border-stroke-weak bg-background px-4 py-3 md:px-8 lg:px-12">
      {/* INNER: same 1280px track as Section */}
      <div className="flex w-full max-w-[1280px] items-center justify-between gap-4">
        {/* Logo -> home */}
        <Link href="/" className="shrink-0">
          <Image
            src="/cs-logo.png"
            alt="CS Septic & Services"
            width={720}
            height={342}
            preload
            className="h-10 w-auto md:h-12"
          />
        </Link>

        {/* Right side: tap-to-call + estimate button */}
        <div className="flex items-center gap-5">
          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 text-strong whitespace-nowrap tabular-nums text-base font-semibold md:text-lg"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            {PHONE_DISPLAY}
          </a>

          {/* Hidden on mobile: the sticky bottom call bar covers it there */}
          <a
            href="#estimate"
            className="type-btn hidden min-h-11 items-center rounded-lg bg-brand px-5 text-white transition-colors duration-150 hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand md:inline-flex"
          >
            Free Estimate
          </a>
        </div>
      </div>
    </header>
  );
}
