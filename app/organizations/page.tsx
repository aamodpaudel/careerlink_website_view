import BusinessGPSHelp from "@/components/screens/forOrganizations/businessgpsHelps";
import ExpertiseSection from "@/components/screens/forOrganizations/expertise";
import Herosection from "@/components/screens/forOrganizations/herosection";
import ImpactSection from "@/components/screens/forOrganizations/impact";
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
