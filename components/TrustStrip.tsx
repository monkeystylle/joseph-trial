// Each trust point: icon + short title + one line of proof
const POINTS = [
  {
    title: 'Licensed & insured',
    text: 'SC licensed septic contractor, fully insured on every job.',
    icon: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: 'Local and family run',
    text: 'Serving homes and farms across Upstate South Carolina.',
    icon: (
      <>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
  {
    title: 'Fast response',
    text: 'Same-day callbacks and emergency service when it backs up.',
    icon: (
      <>
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2 2M9 2h6" />
      </>
    ),
  },
];

export default function TrustStrip() {
  return (
    <ul className="grid grid-cols-1 gap-5 pt-10 pb-14 md:grid-cols-3 md:gap-8 md:pt-12 md:pb-16">
      {POINTS.map(p => (
        <li key={p.title} className="flex items-start gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-lg border border-stroke-weak bg-background text-strong">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {p.icon}
            </svg>
          </span>
          <div>
            <h2 className="type-h3">{p.title}</h2>
            <p className="type-body-sm mt-0.5">{p.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
