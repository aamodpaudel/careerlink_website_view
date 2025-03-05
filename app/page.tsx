import CareerChargePromo from "@/components/screens/careerChargePromo";
import Herosection from "@/components/screens/landing/herosection";
import ImpactSection from "@/components/screens/landing/impactsection";
import OrganizationSection from "@/components/screens/landing/organizationsection";
import { SolutionsSection } from "@/components/screens/landing/solutions-section";
import UniqueValues from "@/components/screens/landing/uniqueSection";

export default function Home() {
  return (
    <>
      <Herosection />
      <ImpactSection />
      <UniqueValues />
      <SolutionsSection />
      <OrganizationSection />
      <CareerChargePromo />
    </>
  );
}
