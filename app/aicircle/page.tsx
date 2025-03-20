import AICircleWork from "@/components/screens/aicircle/aicircleWorks";
import AiSection from "@/components/screens/aicircle/aisection";
import BrowseCategories from "@/components/screens/aicircle/BrowseCategories";
import HeroSection from "@/components/screens/aicircle/herosection";
import CareerCirclePromo from "@/components/screens/careerCirclePromo";
import FeaturedCircles from "@/components/screens/featuredCircles";

export default function CareerCircle() {
  return (
    <>
      <HeroSection />
      <AICircleWork />
      <FeaturedCircles domain_type="ai" />
      <BrowseCategories />
      <CareerCirclePromo />
    </>
  );
}
