import CareerChargePromo from "@/components/screens/careerChargePromo";
import AiSection from "@/components/screens/careergps/aisection";
import CareergpsWork from "@/components/screens/careergps/careergpsWork";
import CareerStageSection from "@/components/screens/careergps/careerstageSection";
import Herosection from "@/components/screens/careergps/herosection";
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
