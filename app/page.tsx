import CareerChargePromo from "@/components/screens/careerChargePromo";
import AISolutions from "@/components/screens/landing/ai-solutions";
import ImpactSection from "@/components/screens/landing/ImpactSection";
import HeroSectionBanner from "@/components/screens/landing/new-herosection";
import PersonaSection from "@/components/screens/landing/persona-section";

export default function Home() {
  return (
    <>
      <HeroSectionBanner />
      <AISolutions />
      <ImpactSection />
      <PersonaSection />
      <CareerChargePromo />
    </>
  );
}
