import CareerChargePromo from "@/components/screens/careerChargePromo";
import ImpactSection from "@/components/screens/landing/ImpactSection";
import HeroSectionBanner from "@/components/screens/landing/new-herosection";
import NewSolutionSection from "@/components/screens/landing/new-solution-section";
import PersonaSection from "@/components/screens/landing/persona-section";
import UniqueValues from "@/components/screens/landing/uniqueSection";

export default function Home() {
  return (
    <>
      <HeroSectionBanner />
      <ImpactSection />
      <NewSolutionSection />
      <PersonaSection />
      <UniqueValues />
      <CareerChargePromo />
    </>
  );
}
