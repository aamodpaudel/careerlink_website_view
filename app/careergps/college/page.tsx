import CareerChargePromo from "@/components/screens/careerChargePromo";
import CollegeFeatureSection from "@/components/screens/careergps/college/collegeFeatures";
import CollegeTools from "@/components/screens/careergps/college/collegetools";
import HeroSection from "@/components/screens/careergps/college/herosection";
import React from "react";

export default function Page() {
  return (
    <>
      <HeroSection />
      <CollegeFeatureSection />
      <CollegeTools />
      <CareerChargePromo />
    </>
  );
}
