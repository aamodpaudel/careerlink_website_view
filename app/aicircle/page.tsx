import AICircleWork from "@/components/screens/aicircle/aicircleWorks";
import BrowseCategories from "@/components/screens/aicircle/BrowseCategories";
import HeroSection from "@/components/screens/aicircle/herosection";
import CareerCirclePromo from "@/components/screens/careerCirclePromo";
import FeaturedCircles from "@/components/screens/featuredCircles";

export default function CareerCircle() {
  return (
    <>
      <HeroSection />
      <FeaturedCircles domain_type="ai" />
      <BrowseCategories />
      <AICircleWork />
      <CareerCirclePromo />
    </>
  );
}
