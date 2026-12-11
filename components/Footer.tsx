// Global footer: self-contained like Navbar (own outer + inner container).
// Used once in app/layout.tsx, NOT wrapped in <Section>.
import Image from 'next/image';

const PHONE_DISPLAY = '(555) 010-0123';
const PHONE_HREF = 'tel:+15550100123';

const SERVICES = [
  'Septic repair',
  'New septic systems',
  'Drain fields',
  'Aerobic systems',
  'Pumps & lift stations',
  'Risers & lids',
];

const AREAS = ['Greenville', 'Spartanburg', 'Anderson', 'Pickens', 'Oconee'];

// Replace href="#" with the real profile links when you have them
const SOCIALS = [
  {
    name: 'Facebook',
    href: '#',
    path: 'M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z',
  },
  {
    name: 'Instagram',
    href: '#',
    path: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z',
  },
  {
    name: 'X',
    href: '#',
    path: 'M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.48l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41z',
  },
];

// Column heading: eyebrow style, light "text strong" for dark backgrounds
const headClass = 'type-eyebrow mb-4 text-dark-strong';
const linkClass =
  'rounded-sm transition-colors duration-150 hover:text-dark-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

export default function Footer() {
  return (
    // OUTER: full width, dark, same side padding as Section, smaller top/bottom
    <footer className="flex w-full flex-col items-center bg-dark-background px-4 pt-12 pb-28 text-dark-weak md:px-8 md:pt-14 md:pb-8 lg:px-12 lg:pt-16">
      {/* INNER: same 1280px track as Section */}
      <div className="flex w-full max-w-[1280px] flex-col gap-10">
        {/* ---------- 4 columns: 1 mobile, 2 tablet, 4 desktop ---------- */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Image
              src="/cs-logo-dark.png"
              alt="CS Septic & Services"
              width={720}
              height={342}
              className="h-14 w-auto self-start"
            />
            <p className="type-body-sm max-w-[34ch]">
              Septic repair, installs and maintenance for homes and farms across
              Upstate South Carolina.
            </p>
            <p className="type-small font-semibold text-dark-strong">
              SC License #000000 · Licensed &amp; insured
            </p>
          </div>

          {/* Services */}
          <div>
            <h2 className={headClass}>Services</h2>
            <ul className="type-body-sm grid gap-2">
              {SERVICES.map(s => (
                <li key={s}>
                  <a href="#services" className={linkClass}>
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service area */}
          <div>
            <h2 className={headClass}>Service area</h2>
            <ul className="type-body-sm grid gap-2">
              {AREAS.map(a => (
                <li key={a}>{a} County</li>
              ))}
            </ul>
          </div>

          {/* Contact + hours */}
          <div>
            <h2 className={headClass}>Contact</h2>
            <ul className="type-body-sm grid gap-2">
              <li>
                <a
                  href={PHONE_HREF}
                  className={`${linkClass} font-semibold text-dark-strong tabular-nums`}
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>Mon–Fri 7am–6pm · Sat 8am–12pm</li>
              <li>24/7 emergency service</li>
              <li className="pt-1">
                <a
                  href="#estimate"
                  className={`${linkClass} font-semibold text-dark-strong`}
                >
                  Get a Free Estimate →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ---------- Bottom bar: © left | socials + Site by right ---------- */}
        <div className="type-small flex flex-col gap-4 border-t border-dark-stroke-weak pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 CS Septic &amp; Services. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <ul className="flex items-center gap-1">
              {SOCIALS.map(s => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    aria-label={`CS Septic on ${s.name}`}
                    className="grid size-9 place-items-center rounded-full text-dark-weak transition-colors duration-150 hover:bg-dark-fill hover:text-dark-strong focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d={s.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
            <p>
              Site by{' '}
              <span className="font-semibold text-dark-strong">Augernaut</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
