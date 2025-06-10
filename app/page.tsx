import CareerChargePromo from "@/components/screens/careerChargePromo";
import Herosection from "@/components/screens/landing/herosection";
import ImpactSection from "@/components/screens/landing/ImpactSection";
import NewSolutionSection from "@/components/screens/landing/new-solution-section";
import UniqueValues from "@/components/screens/landing/uniqueSection";

export default function Home() {
  return (
    <>
      <Herosection />
      <ImpactSection />
      <NewSolutionSection />
      <UniqueValues />
      <CareerChargePromo />
    </>
  );
}
