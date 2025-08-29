import RequestCircleBanner from "@/components/screens/aitraining/request-circle-banner";
import CareerChargePromo from "@/components/screens/careerChargePromo";
import FeaturedGroups from "@/components/screens/featuredGroup";
import AISolutions from "@/components/screens/landing/ai-solutions";
import ImpactSection from "@/components/screens/landing/ImpactSection";
import HeroSectionBanner from "@/components/screens/landing/new-herosection";

export default function Home() {
  return (
    <>
      <HeroSectionBanner />
      <AISolutions />
      <FeaturedGroups domain_type="community" group_type="circle" />
      <RequestCircleBanner />
      <ImpactSection />
      <CareerChargePromo />
    </>
  );
}
