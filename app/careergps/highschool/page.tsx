import CareerChargePromo from "@/components/screens/careerChargePromo";
import HeroSection from "@/components/screens/careergps/highschool/herosection";
import HighSchoolFeatureSection from "@/components/screens/careergps/highschool/highschoolSuccess";
import HighSchoolTools from "@/components/screens/careergps/highschool/highschoolTools";
import React from "react";

export default function page() {
  return (
    <>
      <HeroSection />
      <HighSchoolFeatureSection />
      <HighSchoolTools />
      <CareerChargePromo />
    </>
  );
}
