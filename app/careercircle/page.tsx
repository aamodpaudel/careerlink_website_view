import CareerCircleGPSHelp from "@/components/screens/careercircle/careerCircleHelps";
import FeaturedCircles from "@/components/screens/careercircle/featuredCircles";
import Herosection from "@/components/screens/careercircle/herosection";
import CareerCirclePromo from "@/components/screens/careerCirclePromo";

export default function CareerCircle() {
  return (
    <>
      <Herosection />
      <CareerCircleGPSHelp />
      <FeaturedCircles />
      <CareerCirclePromo />
    </>
  );
}
