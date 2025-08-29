import AICircleHelp from "@/components/screens/aicircle/aicirclehelp";
import AICircleWork from "@/components/screens/aicircle/aicircleWorks";
import HeroSection from "@/components/screens/aicircle/herosection";
import RequestCircleBanner from "@/components/screens/aitraining/request-circle-banner";
import { UseCasesSection } from "@/components/screens/aitraining/usecase-selection";
import CareerCirclePromo from "@/components/screens/careerCirclePromo";


export default function CareerCircle() {
  
  return (
    <>
      <HeroSection />
      <AICircleHelp />
      <UseCasesSection />
      <RequestCircleBanner />
      <AICircleWork />
      <CareerCirclePromo />
    </>
  );
}
