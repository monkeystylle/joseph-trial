// Sticky bottom bar on phones only (hidden from md up).
const PHONE_HREF = 'tel:+15550100123';

export default function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex gap-2.5 border-t border-stroke-weak bg-background px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] md:hidden">
      <a
        href={PHONE_HREF}
        className="type-btn-cta inline-flex min-h-13 flex-1 items-center justify-center rounded-lg bg-brand text-white active:bg-brand-hover"
      >
        Call Now
      </a>
      <a
        href="#estimate"
        className="type-btn-cta inline-flex min-h-13 flex-1 items-center justify-center rounded-lg border border-stroke-strong bg-background text-strong active:bg-fill"
      >
        Free Estimate
      </a>
    </div>
  );
}
