import Section from '@/components/Section';
import Hero from '@/components/Hero';
import TrustStrip from '@/components/TrustStrip';
import Services from '@/components/Services';
import EstimateForm from '@/components/EstimateForm';

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <Section className="bg-background">
        <Hero />
      </Section>

      {/* 2. Trust strip: no top/bottom padding */}
      <Section className="border-y border-stroke-weak bg-fill py-0!">
        <TrustStrip />
      </Section>

      {/* 3. Services */}
      <Section id="services" className="bg-background">
        <Services />
      </Section>

      {/* 4. Estimate form (every "Free Estimate" link jumps here) */}
      <Section id="estimate" className="border-t border-stroke-weak bg-fill">
        <EstimateForm />
      </Section>
    </>
  );
}
