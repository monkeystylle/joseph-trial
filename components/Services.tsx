// Content only. Wrap it in <Section> inside app/page.tsx.
import Image from 'next/image';

// The 6 services. Photos go in public/services/ with these file names.
const SERVICES = [
  {
    title: 'Septic repair',
    text: 'Leaks, cracked baffles, slow drains and odors traced to the source and fixed for good.',
    image: '/services/septic-repair.jpg',
    alt: 'Technician inspecting an open septic tank',
  },
  {
    title: 'New septic systems',
    text: 'Site evaluation, permits and full installs for new builds and replacement systems.',
    image: '/services/new-systems.jpg',
    alt: 'Excavator setting a new septic tank in the ground',
  },
  {
    title: 'Drain fields',
    text: 'Soggy yard or sewage smell? We repair, rejuvenate or replace failing drain fields.',
    image: '/services/drain-fields.jpg',
    alt: 'Drain field trenches laid with gravel and pipe',
  },
  {
    title: 'Aerobic systems',
    text: 'Maintenance contracts, alarms and repairs for aerobic treatment units of every brand.',
    image: '/services/aerobic.jpg',
    alt: 'Aerobic septic unit with its control panel',
  },
  {
    title: 'Pumps & lift stations',
    text: 'Effluent and grinder pumps installed, repaired and wired, with alarm checks included.',
    image: '/services/pumps-lift-stations.jpg',
    alt: 'Septic pump being lowered into a lift station',
  },
  {
    title: 'Risers & lids',
    text: 'Bring your tank lid to ground level so every future pumping is faster and cheaper.',
    image: '/services/risers-lids.jpg',
    alt: 'Green septic riser lid set level with a lawn',
  },
];

export default function Services() {
  return (
    <div className="flex flex-col gap-10 md:gap-16">
      {/* ---------- Header: eyebrow + h2 left, subtext right ---------- */}
      <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-2 md:gap-14">
        <div className="flex flex-col gap-3.5">
          <p className="type-eyebrow text-brand">Our services</p>
          <h2 className="type-h2 text-balance">
            Everything your septic system needs
          </h2>
        </div>
        <p className="type-h2-sub max-w-[46ch]">
          One local crew for the whole system, from the tank to the drain field.
          Tap a service to get a free estimate.
        </p>
      </div>

      {/* ---------- 6 cards: 1 col mobile, 2 tablet, 3 desktop ---------- */}
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map(s => (
          <li key={s.title} className="flex">
            {/* The whole card is one link */}
            <a
              href="#estimate"
              className="group flex w-full flex-col rounded-[30px] bg-background p-5 pb-7 shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_1px_3px_rgb(0_0_0/0.06),0_4px_10px_-4px_rgb(0_0_0/0.06)] transition-[box-shadow,transform] duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgb(0_0_0/0.09),0_2px_4px_rgb(0_0_0/0.07),0_12px_24px_-8px_rgb(0_0_0/0.14)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
            >
              {/* Photo: radius 10 = card 30 - padding 20, so corners stay even */}
              <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-[10px] bg-fill outline-1 -outline-offset-1 outline-black/10">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover grayscale transition-[filter] duration-300 ease-out group-hover:grayscale-0 group-focus-visible:grayscale-0 motion-reduce:transition-none"
                />
              </div>
              <h3 className="type-h3 mx-1.5 mb-2 text-balance">{s.title}</h3>
              <p className="type-h3-sub mx-1.5 mb-4">{s.text}</p>
              <span className="type-btn mx-1.5 mt-auto inline-flex items-center gap-1.5 text-strong">
                <span className="underline-offset-4 group-hover:underline">
                  Get a free estimate
                </span>
                {/* Arrow nudged down 2px to line up with the lowercase letters */}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="translate-y-0.5"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
