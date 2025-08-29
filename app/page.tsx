import CareerChargePromo from "@/components/screens/careerChargePromo";
import AISolutions from "@/components/screens/landing/ai-solutions";
import ImpactSection from "@/components/screens/landing/ImpactSection";
import HeroSectionBanner from "@/components/screens/landing/new-herosection";

export default function Home() {
  return (
    <>
      <HeroSectionBanner />
      <ImpactSection />
      <AISolutions />
      <CareerChargePromo />
    </>
  );
}
