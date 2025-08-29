import CareerChargePromo from "@/components/screens/careerChargePromo";
import ImpactSection from "@/components/screens/landing/ImpactSection";
import HeroSectionBanner from "@/components/screens/landing/new-herosection";
import PersonaSection from "@/components/screens/landing/persona-section";

export default function Home() {
  return (
    <>
      <HeroSectionBanner />
      <ImpactSection />
      <PersonaSection />
      <CareerChargePromo />
    </>
  );
}
