import CareerChargePromo from "@/components/screens/careerChargePromo";
import AiSection from "@/components/screens/careergps/individual/aisection";
import CareergpsWork from "@/components/screens/careergps/individual/careergpsWork";
import CareerStageSection from "@/components/screens/careergps/individual/careerstageSection";
import Herosection from "@/components/screens/careergps/individual/herosection";
import React from "react";

export default function CareerGPS() {
  return (
    <>
      <Herosection />
      <CareerStageSection />
      <AiSection />
      <CareergpsWork />
      <CareerChargePromo />
    </>
  );
}
