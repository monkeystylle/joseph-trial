type SectionProps = {
  children: React.ReactNode;
  className?: string; // outer container: background, etc.
  id?: string;
};

export default function Section({
  children,
  className = '',
  id,
}: SectionProps) {
  return (
    // OUTER container: full width, flex column, align center, responsive padding
    <section
      id={id}
      className={`flex w-full flex-col items-center px-4 py-14 md:px-8 md:py-16 lg:px-12 lg:py-24 ${className}`}
    >
      {/* INNER container: flex column, justify center, w-100%, max 1280px */}
      <div className="flex w-full max-w-[1280px] flex-col justify-center">
        {/* "HTML block": your section code goes here, stretches full width, height auto */}
        {children}
      </div>
    </section>
  );
}
