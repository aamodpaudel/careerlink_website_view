import BusinessGPSHelp from "@/components/screens/businessgps/businessgpsHelps";
import ExpertiseSection from "@/components/screens/businessgps/expertise";
import Herosection from "@/components/screens/businessgps/herosection";
import ImpactSection from "@/components/screens/businessgps/impact";
import BusinessPromo from "@/components/screens/businessPromo";
import React from "react";

export default function BusinessGPS() {
  return (
    <>
      <Herosection />
      <ImpactSection />
      <BusinessGPSHelp />
      <ExpertiseSection />
      <BusinessPromo />
    </>
  );
}
