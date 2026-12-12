'use client';
// Global: rendered once in app/layout.tsx (not wrapped in Section).
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const PHONE_DISPLAY = '(555) 010-0123';
const PHONE_HREF = 'tel:+15550100123';

// No inner pages yet: Services and Contact jump to sections, the rest are placeholders
const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services' },
  { label: 'Service Area', href: '#' },
  { label: 'About', href: '#' },
  { label: 'Contact', href: '/#estimate' },
];

// Raised = small, sharp shadow (top of page). Overlay = bigger, softer (after scrolling).
const RAISED = 'shadow-[0_1px_0_rgb(0_0_0/0.05),0_1px_3px_rgb(0_0_0/0.06)]';
const OVERLAY =
  'shadow-[0_1px_0_rgb(0_0_0/0.04),0_4px_12px_-2px_rgb(0_0_0/0.06),0_12px_28px_-8px_rgb(0_0_0/0.12)]';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  // Switch Raised -> Overlay once the page has scrolled a little
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on Escape or a click outside it
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        burgerRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !burgerRef.current?.contains(t))
        setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [menuOpen]);

  return (
    // OUTER: full width, sticky, white. Shadow instead of a bottom border.
    <header
      className={`sticky top-0 z-50 flex w-full flex-col items-center bg-background px-4 py-3 transition-shadow duration-200 ease-out motion-reduce:transition-none md:px-8 lg:px-12 ${scrolled ? OVERLAY : RAISED}`}
    >
      {/* INNER: same 1280px track as Section */}
      <div className="relative flex w-full max-w-[1280px] items-center justify-between gap-6">
        {/* Left: logo + menu right after it */}
        <div className="flex items-center gap-8">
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

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((l, i) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    aria-current={i === 0 ? 'page' : undefined}
                    className="relative inline-flex min-h-11 items-center rounded-lg px-3 text-base font-semibold whitespace-nowrap text-weak transition-colors duration-150 ease-out hover:bg-fill hover:text-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-[current=page]:text-strong aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-3 aria-[current=page]:after:bottom-1.5 aria-[current=page]:after:h-0.5 aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-brand"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Right: phone (ghost button) + estimate (lift) + mobile menu button */}
        <div className="flex items-center gap-2 md:gap-4">
          <a
            href={PHONE_HREF}
            className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-base font-semibold whitespace-nowrap text-strong tabular-nums transition-[background-color,transform] duration-150 ease-out hover:bg-fill focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:scale-[0.97] motion-reduce:transition-none md:pr-3.5 md:text-lg"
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
            className="type-btn hidden min-h-11 items-center rounded-lg bg-brand px-5 text-white shadow-[0_1px_2px_rgb(0_0_0/0.12)] transition-[background-color,transform,box-shadow] duration-150 ease-out hover:-translate-y-px hover:bg-brand-hover hover:shadow-[0_2px_4px_rgb(0_0_0/0.12),0_6px_14px_-4px_rgb(0_0_0/0.25)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand active:translate-y-0 active:scale-[0.97] active:shadow-[0_1px_2px_rgb(0_0_0/0.12)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:inline-flex"
          >
            Free Estimate
          </a>

          {/* Mobile + tablet: menu button */}
          <button
            ref={burgerRef}
            type="button"
            onClick={() => setMenuOpen(o => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center rounded-lg text-strong transition-colors duration-150 ease-out hover:bg-fill focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:hidden"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path
                d={
                  menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'
                }
              />
            </svg>
          </button>
        </div>

        {/* Mobile menu panel: floats with the Overlay shadow */}
        <div
          ref={panelRef}
          id="mobile-menu"
          inert={!menuOpen}
          className={`absolute top-[calc(100%+8px)] right-0 w-[min(320px,calc(100vw-32px))] origin-top-right rounded-2xl bg-background p-2 shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_4px_12px_-2px_rgb(0_0_0/0.08),0_16px_32px_-8px_rgb(0_0_0/0.16)] transition-[opacity,transform] duration-150 ease-out motion-reduce:transition-none lg:hidden ${menuOpen ? 'scale-100 opacity-100' : 'pointer-events-none -translate-y-1 scale-[0.96] opacity-0'}`}
        >
          <ul className="grid">
            {NAV_LINKS.map((l, i) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={i === 0 ? 'page' : undefined}
                  className="flex min-h-12 items-center rounded-lg px-3 text-base font-semibold text-weak hover:bg-fill hover:text-strong focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand aria-[current=page]:bg-fill aria-[current=page]:text-strong"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href="#estimate"
            onClick={() => setMenuOpen(false)}
            className="type-btn mt-2 flex min-h-12 items-center justify-center rounded-lg bg-brand text-white transition-colors duration-150 ease-out hover:bg-brand-hover active:scale-[0.97]"
          >
            Free Estimate
          </a>
        </div>
      </div>
    </header>
  );
}
