import dynamic from 'next/dynamic';

const HeroSection = dynamic(() => import("@/components/HeroSection"), { ssr: true });
const AboutSection = dynamic(() => import("@/components/AboutSection"), { ssr: true });
const StatsSection = dynamic(() => import("@/components/StatsSection"), { ssr: true });
const ServicesSection = dynamic(() => import("@/components/ServicesSection"), { ssr: true });
const TestimonialsSection = dynamic(() => import("@/components/TestimonialsSection"), { ssr: true });
const ContactSection = dynamic(() => import("@/components/ContactSection"), { ssr: true });

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <ServicesSection />
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
}
