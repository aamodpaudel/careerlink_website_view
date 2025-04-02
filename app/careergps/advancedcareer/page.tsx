import AdvancedCareerFeatureSection from "@/components/screens/careergps/advancedcareer/advancedcareerFeatures";
import AdvancedCareerTools from "@/components/screens/careergps/advancedcareer/advancedcareerTools";
import HeroSection from "@/components/screens/careergps/advancedcareer/herosection";
import React from "react";

export default function Page() {
  return (
    <>
      <HeroSection />
      <AdvancedCareerFeatureSection />
      <AdvancedCareerTools />
    </>
  );
}
