import AICircleHelp from "@/components/screens/aicircle/aicirclehelp";
import AICircleWork from "@/components/screens/aicircle/aicircleWorks";
import BrowseCategories from "@/components/screens/aicircle/BrowseCategories";
import HeroSection from "@/components/screens/aicircle/herosection";
import RequestCircleButton from "@/components/screens/careercircle/request-circle-form";
import CareerCirclePromo from "@/components/screens/careerCirclePromo";
import FeaturedGroups from "@/components/screens/featuredGroup";

export default function CareerCircle() {
  return (
    <>
      <HeroSection />
      <FeaturedGroups domain_type="community" group_type="circle" />
      <RequestCircleButton />
      <BrowseCategories />
      <AICircleHelp />
      <AICircleWork />
      <CareerCirclePromo />
    </>
  );
}
