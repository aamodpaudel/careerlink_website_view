import CareerChargePromo from "@/components/screens/careerChargePromo";
import CareergpsWork from "@/components/screens/careergps/individual/careergpsWork";
import CareerStageSection from "@/components/screens/careergps/individual/careerstageSection";
import Herosection from "@/components/screens/careergps/individual/herosection";
import React from "react";

export default function CareerGPS() {
  return (
    <>
      <Herosection />
      <CareerStageSection />
      <CareergpsWork />
      <CareerChargePromo />
    </>
  );
}
