import CareerChargePromo from "@/components/screens/careerChargePromo";
import Herosection from "@/components/screens/resources/Herosection";
import React from "react";

import CareerChargePromo from "@/components/screens/careerChargePromo";
import Herosection from "@/components/screens/resources/Herosection";
import React from "react";

export const metadata = {
  title: "Resources - Careerlink AI",
  description: "Access AI resources, guides, and tools to advance your career with Careerlink.",
  keywords: ["Careerlink", "AI", "Jobs", "Career", "AI Training", "AI Careers", "AI Community", "AI Hub", "AI Circle", "TSC", "Resources"],
  alternates: { canonical: "https://careerlink.ai/resources" }
};

export default function Page() {
  return (
    <>
      <Herosection />
      <CareerChargePromo />
    </>
  );
}
