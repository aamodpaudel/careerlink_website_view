import CareerChargePromo from "@/components/screens/careerChargePromo";
import FeaturedGroups from "@/components/screens/featuredGroup";
import AISolutions from "@/components/screens/landing/ai-solutions";
import ImpactSection from "@/components/screens/landing/ImpactSection";
import HeroSectionBanner from "@/components/screens/landing/new-herosection";

export default function Home() {
  return (
    <>
      <HeroSectionBanner />
      <ImpactSection />
      <AISolutions />
      <FeaturedGroups domain_type="community" group_type="circle" />
      <CareerChargePromo />
    </>
  );
}
